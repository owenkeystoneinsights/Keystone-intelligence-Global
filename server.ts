import express, { Request, Response } from 'express';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

type OAuthProvider = 'google' | 'apple' | 'microsoft' | 'entra-verified-id';

interface AuthenticatedUser {
  sub: string;
  email: string;
  name: string;
  provider: OAuthProvider;
}

interface PendingOAuthState {
  provider: OAuthProvider;
  redirectUri: string;
  createdAt: number;
}

interface PendingVerifiedIdSession {
  state: string;
  callbackApiKey: string;
  status: 'pending' | 'scanned' | 'verified' | 'error';
  user?: AuthenticatedUser;
  error?: string;
  createdAt: number;
  expiresAt: number;
}

interface AppointmentRecord {
  id: string;
  name: string;
  email: string;
  provider: OAuthProvider;
  date: string;
  time: string;
  consultationType: string;
  status: 'confirmed';
  timestamp: string;
  destinationEmail: string;
}

const VALID_PROVIDERS: ReadonlySet<string> = new Set(['google', 'apple', 'microsoft', 'entra-verified-id']);
const VALID_OAUTH_FLOW_PROVIDERS: ReadonlySet<string> = new Set(['google', 'apple', 'microsoft']);
const ALLOWED_TIME_SLOTS = new Set([
  '09:30 AM',
  '11:00 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
]);
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Ephemeral in-memory HMAC signing key fallback when OAUTH_SESSION_SECRET is not set
const SESSION_SECRET = process.env.OAUTH_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours
const STATE_TTL_MS = 1000 * 60 * 10; // 10 minutes

const pendingStates = new Map<string, PendingOAuthState>();
const pendingVerifiedIdSessions = new Map<string, PendingVerifiedIdSession>();
const appointmentsStore: AppointmentRecord[] = [];

const DEFAULT_ENTRA_AUTHORITY =
  'did:web:verifiedid.entra.microsoft.com:467acc8f-1561-4618-b4c1-42687f023793:5562b232-5b86-6dde-7941-d74cb75af468';
const DEFAULT_ENTRA_TENANT_ID = '467acc8f-1561-4618-b4c1-42687f023793';

function getEntraVerifiedIdConfig() {
  const authority = (process.env.ENTRA_VERIFIED_ID_AUTHORITY || DEFAULT_ENTRA_AUTHORITY).trim();
  const tenantId = (process.env.ENTRA_TENANT_ID || DEFAULT_ENTRA_TENANT_ID).trim();
  const clientId = (process.env.ENTRA_CLIENT_ID || process.env.MICROSOFT_OAUTH_CLIENT_ID || '').trim();
  const clientSecret = (process.env.ENTRA_CLIENT_SECRET || process.env.MICROSOFT_OAUTH_CLIENT_SECRET || '').trim();
  const acceptedIssuer = (process.env.ENTRA_VERIFIED_ID_ISSUER_DID || authority).trim();
  const credentialType = (process.env.ENTRA_VERIFIED_ID_CREDENTIAL_TYPE || 'VerifiedCredentialExpert').trim();
  const configuredApiKey = (process.env.ENTRA_CALLBACK_API_KEY || '').trim();
  return {
    authority,
    tenantId,
    clientId,
    clientSecret,
    acceptedIssuer,
    credentialType,
    configuredApiKey,
    callbackUrl: `${getAppBaseUrl()}/api/verified-id/callback`,
    envVars: ['ENTRA_CLIENT_ID', 'ENTRA_CLIENT_SECRET'],
  };
}

function safeTimingEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function pruneExpiredStates() {
  const now = Date.now();
  for (const [key, value] of pendingStates.entries()) {
    if (now - value.createdAt > STATE_TTL_MS) {
      pendingStates.delete(key);
    }
  }
  for (const [key, value] of pendingVerifiedIdSessions.entries()) {
    if (now > value.expiresAt) {
      pendingVerifiedIdSessions.delete(key);
    }
  }
}

function getAppBaseUrl(): string {
  const raw = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (raw && /^https?:\/\//i.test(raw)) {
    return raw;
  }
  return 'http://localhost:3000';
}

function getCallbackUrl(provider: OAuthProvider): string {
  return `${getAppBaseUrl()}/auth/${provider}/callback`;
}

function getProviderConfig(provider: Exclude<OAuthProvider, 'entra-verified-id'>) {
  switch (provider) {
    case 'google':
      return {
        clientId: (process.env.GOOGLE_OAUTH_CLIENT_ID || '').trim(),
        clientSecret: (process.env.GOOGLE_OAUTH_CLIENT_SECRET || '').trim(),
        envVars: ['GOOGLE_OAUTH_CLIENT_ID', 'GOOGLE_OAUTH_CLIENT_SECRET'],
      };
    case 'apple':
      return {
        clientId: (process.env.APPLE_OAUTH_CLIENT_ID || '').trim(),
        clientSecret: (process.env.APPLE_OAUTH_CLIENT_SECRET || '').trim(),
        envVars: ['APPLE_OAUTH_CLIENT_ID', 'APPLE_OAUTH_CLIENT_SECRET'],
      };
    case 'microsoft':
      return {
        clientId: (process.env.MICROSOFT_OAUTH_CLIENT_ID || '').trim(),
        clientSecret: (process.env.MICROSOFT_OAUTH_CLIENT_SECRET || '').trim(),
        envVars: ['MICROSOFT_OAUTH_CLIENT_ID', 'MICROSOFT_OAUTH_CLIENT_SECRET'],
      };
  }
}

function signSessionToken(user: AuthenticatedUser): string {
  const payload = {
    ...user,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): AuthenticatedUser | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.exp !== 'number' || Date.now() > parsed.exp) {
      return null;
    }
    if (
      typeof parsed.sub !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.name !== 'string' ||
      !VALID_PROVIDERS.has(parsed.provider)
    ) {
      return null;
    }
    return {
      sub: parsed.sub,
      email: parsed.email,
      name: parsed.name,
      provider: parsed.provider as OAuthProvider,
    };
  } catch {
    return null;
  }
}

function extractBearerUser(req: Request): AuthenticatedUser | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return verifySessionToken(token);
}

function decodeJwtPayload(jwt: string): Record<string, any> | null {
  try {
    const parts = jwt.split('.');
    if (parts.length < 2) return null;
    return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function serializeForInlineScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function renderPopupResultHtml(payload: Record<string, unknown>, title: string, message: string): string {
  const safeJson = serializeForInlineScript(payload);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; background: #faf9f5; color: #1a1a18; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 24px; text-align: center; }
      .box { max-width: 360px; background: #fff; border: 1px solid #e2dfd7; border-radius: 12px; padding: 24px; }
      p { font-size: 13px; color: #5c5b55; margin: 8px 0 0; }
    </style>
  </head>
  <body>
    <div class="box">
      <strong>${title}</strong>
      <p>${message}</p>
    </div>
    <script>
      (function () {
        var payload = ${safeJson};
        if (window.opener) {
          window.opener.postMessage(payload, '*');
          setTimeout(function () { window.close(); }, 250);
        }
      })();
    </script>
  </body>
</html>`;
}

async function exchangeProviderCode(
  provider: Exclude<OAuthProvider, 'entra-verified-id'>,
  code: string,
  redirectUri: string,
  appleUserField?: string
): Promise<AuthenticatedUser> {
  const cfg = getProviderConfig(provider);
  if (!cfg.clientId || !cfg.clientSecret) {
    throw new Error(`OAuth credentials for ${provider} are not configured.`);
  }

  if (provider === 'google') {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    if (!tokenRes.ok) {
      throw new Error('Google token exchange failed.');
    }
    const tokenData: any = await tokenRes.json();
    const userRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    if (!userRes.ok) {
      throw new Error('Failed to fetch Google user profile.');
    }
    const profile: any = await userRes.json();
    if (!profile.email) {
      throw new Error('Google account did not provide an email address.');
    }
    return {
      sub: String(profile.sub || profile.email),
      email: String(profile.email),
      name: String(profile.name || profile.email.split('@')[0]),
      provider: 'google',
    };
  }

  if (provider === 'microsoft') {
    const tokenRes = await fetch('https://login.microsoftonline.com/common/oauth2/v2.0/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
        scope: 'openid email profile User.Read',
      }),
    });
    if (!tokenRes.ok) {
      throw new Error('Microsoft token exchange failed.');
    }
    const tokenData: any = await tokenRes.json();
    const idClaims = tokenData.id_token ? decodeJwtPayload(tokenData.id_token) : null;
    let email = idClaims?.email || idClaims?.preferred_username || '';
    let name = idClaims?.name || '';
    let sub = idClaims?.sub || '';

    if (tokenData.access_token && (!email || !name)) {
      const userRes = await fetch('https://graph.microsoft.com/oidc/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      });
      if (userRes.ok) {
        const profile: any = await userRes.json();
        email = email || profile.email || profile.preferred_username || '';
        name = name || profile.name || '';
        sub = sub || profile.sub || '';
      }
    }

    if (!email) {
      throw new Error('Microsoft account did not provide an email address.');
    }
    return {
      sub: String(sub || email),
      email: String(email),
      name: String(name || email.split('@')[0]),
      provider: 'microsoft',
    };
  }

  // Apple Sign In (OAuth 2.0)
  const tokenRes = await fetch('https://appleid.apple.com/auth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  });
  if (!tokenRes.ok) {
    throw new Error('Apple token exchange failed.');
  }
  const tokenData: any = await tokenRes.json();
  const idClaims = tokenData.id_token ? decodeJwtPayload(tokenData.id_token) : null;
  let parsedName = '';
  if (appleUserField) {
    try {
      const u = JSON.parse(appleUserField);
      const first = u?.name?.firstName || '';
      const last = u?.name?.lastName || '';
      parsedName = `${first} ${last}`.trim();
    } catch {
      // ignore malformed optional Apple user payload
    }
  }
  const email = String(idClaims?.email || '');
  if (!email) {
    throw new Error('Apple account did not provide an email address.');
  }
  return {
    sub: String(idClaims?.sub || email),
    email,
    name: parsedName || email.split('@')[0],
    provider: 'apple',
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Keystone Intelligence Backend',
      timestamp: new Date().toISOString(),
    });
  });

  // OAuth 2.0 & Entra Verified ID provider availability & callback endpoints
  app.get('/api/oauth/providers', (_req, res) => {
    const providers: Array<Exclude<OAuthProvider, 'entra-verified-id'>> = ['apple', 'google', 'microsoft'];
    const summary: Record<string, { configured: boolean; callbackUrl: string }> = {};
    for (const p of providers) {
      const cfg = getProviderConfig(p);
      summary[p] = {
        configured: Boolean(cfg.clientId && cfg.clientSecret),
        callbackUrl: getCallbackUrl(p),
      };
    }
    const entraCfg = getEntraVerifiedIdConfig();
    summary['entra-verified-id'] = {
      configured: Boolean(entraCfg.clientId && entraCfg.clientSecret),
      callbackUrl: entraCfg.callbackUrl,
    };

    res.json({ providers: summary });
  });

  // Return OAuth 2.0 provider authorization URL for popup flow
  app.get('/api/oauth/:provider/url', (req, res) => {
    const rawProvider = String(req.params.provider || '').toLowerCase();
    if (!VALID_OAUTH_FLOW_PROVIDERS.has(rawProvider)) {
      return res.status(400).json({ error: 'Unsupported OAuth provider.' });
    }
    const provider = rawProvider as Exclude<OAuthProvider, 'entra-verified-id'>;
    const cfg = getProviderConfig(provider);
    const redirectUri = getCallbackUrl(provider);

    if (!cfg.clientId || !cfg.clientSecret) {
      return res.status(503).json({
        configured: false,
        provider,
        callbackUrl: redirectUri,
        envVars: cfg.envVars,
        error: `${provider.toUpperCase()} OAuth 2.0 credentials are not configured yet.`,
      });
    }

    pruneExpiredStates();
    const state = crypto.randomBytes(24).toString('base64url');
    pendingStates.set(state, {
      provider,
      redirectUri,
      createdAt: Date.now(),
    });

    let authUrl = '';
    if (provider === 'google') {
      const params = new URLSearchParams({
        client_id: cfg.clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'openid email profile',
        state,
        prompt: 'select_account',
      });
      authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    } else if (provider === 'microsoft') {
      const params = new URLSearchParams({
        client_id: cfg.clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'openid email profile User.Read',
        state,
        prompt: 'select_account',
      });
      authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${params.toString()}`;
    } else {
      const params = new URLSearchParams({
        client_id: cfg.clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        response_mode: 'form_post',
        scope: 'name email',
        state,
      });
      authUrl = `https://appleid.apple.com/auth/authorize?${params.toString()}`;
    }

    return res.json({ configured: true, url: authUrl, callbackUrl: redirectUri });
  });

  // OAuth 2.0 callback handler (handles GET for Google/Microsoft and POST for Apple form_post, plus trailing slashes)
  const handleOAuthCallback = async (req: Request, res: Response) => {
    const rawProvider = String(req.params.provider || '').toLowerCase();
    if (!VALID_OAUTH_FLOW_PROVIDERS.has(rawProvider)) {
      return res
        .status(400)
        .send(renderPopupResultHtml({ type: 'OAUTH_AUTH_ERROR', error: 'Invalid provider.' }, 'Sign-In Error', 'Unsupported OAuth provider.'));
    }
    const provider = rawProvider as Exclude<OAuthProvider, 'entra-verified-id'>;

    const code = String((req.method === 'POST' ? req.body?.code : req.query?.code) || '');
    const state = String((req.method === 'POST' ? req.body?.state : req.query?.state) || '');
    const oauthError = String((req.method === 'POST' ? req.body?.error : req.query?.error) || '');
    const appleUserField = req.method === 'POST' && typeof req.body?.user === 'string' ? req.body.user : undefined;

    if (oauthError) {
      return res
        .status(400)
        .send(renderPopupResultHtml({ type: 'OAUTH_AUTH_ERROR', error: oauthError }, 'Sign-In Cancelled', 'Authentication was not completed.'));
    }

    pruneExpiredStates();
    const pending = state ? pendingStates.get(state) : undefined;
    if (!pending || pending.provider !== provider || !code) {
      return res
        .status(400)
        .send(renderPopupResultHtml({ type: 'OAUTH_AUTH_ERROR', error: 'Invalid or expired OAuth state.' }, 'Session Expired', 'Please close this window and try signing in again.'));
    }
    pendingStates.delete(state);

    try {
      const user = await exchangeProviderCode(provider, code, pending.redirectUri, appleUserField);
      const token = signSessionToken(user);

      return res
        .status(200)
        .send(
          renderPopupResultHtml(
            { type: 'OAUTH_AUTH_SUCCESS', token, user },
            'Signed In',
            'You are authenticated. Returning to Keystone Intelligence...'
          )
        );
    } catch (err: any) {
      console.error(`[OAuth ${provider} error]:`, err?.message || err);
      return res
        .status(502)
        .send(
          renderPopupResultHtml(
            { type: 'OAUTH_AUTH_ERROR', error: 'Authentication could not be completed.' },
            'Sign-In Failed',
            'Unable to complete OAuth 2.0 sign-in. Please close this window and retry.'
          )
        );
    }
  };

  app.get(['/auth/:provider/callback', '/auth/:provider/callback/'], handleOAuthCallback);
  app.post(['/auth/:provider/callback', '/auth/:provider/callback/'], handleOAuthCallback);

  // Microsoft Entra Verified ID — Create Presentation Request
  app.post('/api/verified-id/presentation-request', async (_req, res) => {
    const cfg = getEntraVerifiedIdConfig();
    if (!cfg.clientId || !cfg.clientSecret) {
      return res.status(503).json({
        configured: false,
        provider: 'entra-verified-id',
        callbackUrl: cfg.callbackUrl,
        envVars: cfg.envVars,
        error: 'Microsoft Entra Verified ID app credentials are not configured yet.',
      });
    }

    try {
      // 1. Acquire Microsoft Entra Verified ID Request Service access token
      const tokenRes = await fetch(
        `https://login.microsoftonline.com/${encodeURIComponent(cfg.tenantId)}/oauth2/v2.0/token`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            grant_type: 'client_credentials',
            client_id: cfg.clientId,
            client_secret: cfg.clientSecret,
            scope: '3db474b9-6a0c-4840-96ac-1fceb342124f/.default',
          }),
        }
      );

      if (!tokenRes.ok) {
        console.error('[Entra Verified ID token error]: HTTP', tokenRes.status);
        return res.status(502).json({
          configured: true,
          error: 'Could not obtain Entra access token. Verify Entra app client ID, secret, and VerifiableCredential.Create.PresentRequest permission.',
        });
      }

      const tokenJson: any = await tokenRes.json();
      const accessToken = String(tokenJson?.access_token || '');
      if (!accessToken) {
        return res.status(502).json({ configured: true, error: 'Empty access token from Microsoft Entra.' });
      }

      // 2. Generate single-use state and per-request callback API key
      pruneExpiredStates();
      const state = crypto.randomBytes(24).toString('base64url');
      const callbackApiKey = cfg.configuredApiKey || crypto.randomBytes(24).toString('base64url');

      const presentationPayload = {
        includeQRCode: false,
        authority: cfg.authority,
        callback: {
          url: cfg.callbackUrl,
          state,
          headers: {
            'api-key': callbackApiKey,
          },
        },
        registration: {
          clientName: 'Keystone Intelligence Global',
        },
        requestedCredentials: [
          {
            type: cfg.credentialType,
            purpose: 'Verify identity to schedule a Keystone Intelligence consultation',
            acceptedIssuers: [cfg.acceptedIssuer],
          },
        ],
      };

      const reqRes = await fetch(
        'https://verifiedid.did.msidentity.com/v1.0/verifiableCredentials/createPresentationRequest',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(presentationPayload),
        }
      );

      if (!reqRes.ok) {
        console.error('[Entra Verified ID request error]: HTTP', reqRes.status);
        return res.status(502).json({
          configured: true,
          error: 'Microsoft Entra Verified ID rejected the presentation request. Check credential type and issuer configuration.',
        });
      }

      const reqJson: any = await reqRes.json();
      const url = typeof reqJson?.url === 'string' ? reqJson.url : '';
      const expirySec = typeof reqJson?.expiry === 'number' ? reqJson.expiry : Math.floor((Date.now() + STATE_TTL_MS) / 1000);

      if (!url) {
        return res.status(502).json({ configured: true, error: 'Missing verification URL from Microsoft Entra Verified ID.' });
      }

      pendingVerifiedIdSessions.set(state, {
        state,
        callbackApiKey,
        status: 'pending',
        createdAt: Date.now(),
        expiresAt: Math.min(expirySec * 1000, Date.now() + STATE_TTL_MS),
      });

      return res.status(200).json({
        configured: true,
        state,
        url,
        expiry: expirySec,
      });
    } catch (err: any) {
      console.error('[Entra Verified ID error]:', err?.message || err);
      return res.status(502).json({
        configured: true,
        error: 'Unable to contact Microsoft Entra Verified ID service.',
      });
    }
  });

  // Microsoft Entra Verified ID — Webhook Callback
  const handleVerifiedIdCallback = (req: Request, res: Response) => {
    pruneExpiredStates();
    const state = typeof req.body?.state === 'string' ? req.body.state.trim() : '';
    const session = state ? pendingVerifiedIdSessions.get(state) : undefined;
    if (!session) {
      return res.status(400).json({ error: 'Unknown or expired verification state.' });
    }

    const incomingApiKey = String(req.headers['api-key'] || '');
    if (!incomingApiKey || !safeTimingEqual(incomingApiKey, session.callbackApiKey)) {
      return res.status(401).json({ error: 'Invalid callback api-key.' });
    }

    const requestStatus = String(req.body?.requestStatus || '');
    if (requestStatus === 'request_retrieved') {
      session.status = 'scanned';
      return res.status(200).json({ ok: true });
    }

    if (requestStatus === 'presentation_verified') {
      const creds = Array.isArray(req.body?.verifiedCredentialsData) ? req.body.verifiedCredentialsData : [];
      const firstCred = creds[0] || {};
      const claims = firstCred.claims && typeof firstCred.claims === 'object' ? firstCred.claims : {};

      const fullName =
        String(
          claims.displayName ||
            claims.name ||
            [claims.firstName || claims.givenName || '', claims.lastName || claims.surname || ''].filter(Boolean).join(' ') ||
            'Verified Member'
        ).trim();
      const email = String(
        claims.email || claims.mail || claims.userPrincipalName || claims.upn || `${String(req.body?.subject || state).slice(0, 12)}@verifiedid.keystoneinsights.org`
      ).trim();
      const sub = String(req.body?.subject || firstCred.issuer || state);

      session.status = 'verified';
      session.user = {
        sub,
        name: fullName,
        email,
        provider: 'entra-verified-id',
      };
      return res.status(200).json({ ok: true });
    }

    if (requestStatus === 'presentation_error') {
      session.status = 'error';
      session.error = String(req.body?.error?.message || 'Credential verification failed.');
      return res.status(200).json({ ok: true });
    }

    return res.status(200).json({ ok: true });
  };

  app.post(['/api/verified-id/callback', '/api/verified-id/callback/'], handleVerifiedIdCallback);

  // Microsoft Entra Verified ID — Client Status Poll (one-time token issuance on verified)
  app.get('/api/verified-id/status', (req, res) => {
    pruneExpiredStates();
    const state = typeof req.query?.state === 'string' ? req.query.state.trim() : '';
    const session = state ? pendingVerifiedIdSessions.get(state) : undefined;
    if (!session) {
      return res.status(404).json({ status: 'expired' });
    }

    if (session.status === 'verified' && session.user) {
      const token = signSessionToken(session.user);
      const verifiedUser = session.user;
      pendingVerifiedIdSessions.delete(state);
      return res.status(200).json({
        status: 'verified',
        token,
        user: verifiedUser,
      });
    }

    if (session.status === 'error') {
      const errMsg = session.error || 'Verification failed.';
      pendingVerifiedIdSessions.delete(state);
      return res.status(200).json({ status: 'error', error: errMsg });
    }

    return res.status(200).json({ status: session.status });
  });

  // Verify active OAuth 2.0 Bearer session
  app.get('/api/oauth/me', (req, res) => {
    const user = extractBearerUser(req);
    if (!user) {
      return res.status(401).json({ authenticated: false });
    }
    return res.json({ authenticated: true, user });
  });

  // GET authenticated user's own booked appointments only
  app.get('/api/appointments', (req, res) => {
    const user = extractBearerUser(req);
    if (!user) {
      return res.status(401).json({ success: false, error: 'Sign in via OAuth 2.0 to view your appointments.' });
    }
    const userAppointments = appointmentsStore.filter((item) => item.email === user.email);
    return res.json({
      success: true,
      total: userAppointments.length,
      appointments: userAppointments,
    });
  });

  // POST: Record appointment via verified OAuth/Entra session OR validated natural-language booking
  app.post('/api/send-appointment', (req, res) => {
    const verifiedUser = extractBearerUser(req);

    const date = typeof req.body?.date === 'string' ? req.body.date.trim() : '';
    const time = typeof req.body?.time === 'string' ? req.body.time.trim() : '';
    const note = typeof req.body?.note === 'string' ? req.body.note.trim().slice(0, 400) : '';

    if (!DATE_PATTERN.test(date) || !ALLOWED_TIME_SLOTS.has(time)) {
      return res.status(400).json({
        success: false,
        error: 'Please choose a valid appointment date and time.',
      });
    }

    let finalName = '';
    let finalEmail = '';
    let finalProvider: OAuthProvider | 'direct' = 'direct';

    if (verifiedUser) {
      finalName = verifiedUser.name;
      finalEmail = verifiedUser.email;
      finalProvider = verifiedUser.provider;
    } else {
      const rawName = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 120) : '';
      const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().slice(0, 160) : '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!rawEmail || !emailPattern.test(rawEmail)) {
        return res.status(400).json({
          success: false,
          error: 'Please include your email address so we can send your confirmation.',
        });
      }
      finalEmail = rawEmail;
      finalName = rawName || rawEmail.split('@')[0];
    }

    const appointmentId = `KS-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const primaryEmail = 'owenlim@keystoneinsights.org';
    const submissionTime = new Date().toISOString();

    const record: AppointmentRecord = {
      id: appointmentId,
      name: finalName,
      email: finalEmail,
      provider: finalProvider === 'direct' ? 'microsoft' : finalProvider,
      date,
      time,
      consultationType: note || 'Consultation',
      status: 'confirmed',
      timestamp: submissionTime,
      destinationEmail: primaryEmail,
    };

    appointmentsStore.unshift(record);

    return res.status(200).json({
      success: true,
      appointment: {
        id: appointmentId,
        name: finalName,
        email: finalEmail,
        provider: finalProvider,
        date,
        time,
        note,
        destination: primaryEmail,
        timestamp: submissionTime,
      },
    });
  });

  // Vite Middleware for development and static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Keystone Intelligence server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
