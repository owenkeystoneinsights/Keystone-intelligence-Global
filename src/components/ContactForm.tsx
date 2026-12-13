import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  CheckCircle2,
  Copy,
  Check,
  LogOut,
  ShieldCheck,
  AlertCircle,
  Download,
  QrCode,
  Smartphone,
  X,
  MessageSquare,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';

type OAuthProvider = 'apple' | 'google' | 'microsoft' | 'entra-verified-id';

interface AuthenticatedUser {
  sub: string;
  email: string;
  name: string;
  provider: OAuthProvider;
}

interface BookedAppointment {
  id: string;
  name: string;
  email: string;
  provider: OAuthProvider | 'direct';
  date: string;
  time: string;
  note?: string;
  destination: string;
  timestamp: string;
}

interface VerifiedIdChallenge {
  state: string;
  url: string;
  status: 'pending' | 'scanned';
}

interface ContactFormProps {
  lang: string;
}

const TIME_SLOTS = ['09:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '05:00 PM'] as const;
type TimeSlot = (typeof TIME_SLOTS)[number];

const COPY: Record<
  string,
  {
    eyebrow: string;
    subtitle: string;
    nlPlaceholder: string;
    quickPhrases: string[];
    namePlaceholder: string;
    emailPlaceholder: string;
    chooseDate: string;
    chooseTime: string;
    confirmBtn: string;
    booking: string;
    orSignIn: string;
    entraVerifiedId: string;
    apple: string;
    google: string;
    microsoft: string;
    signedInVia: string;
    signOut: string;
    confirmedTitle: string;
    refLabel: string;
    addGoogleCal: string;
    downloadIcs: string;
    bookAnother: string;
    popupBlocked: string;
    emailNeeded: string;
    scanPrompt: string;
    scannedPrompt: string;
    openAuthenticator: string;
    cancel: string;
  }
> = {
  EN: {
    eyebrow: 'Book a Meeting',
    subtitle: 'Type when you’d like to meet in plain English, or pick a day and time below.',
    nlPlaceholder: 'e.g. Tomorrow at 2pm — Sarah Tan, sarah@company.com',
    quickPhrases: ['Tomorrow morning', 'Tomorrow at 2pm', 'Next Monday 11am'],
    namePlaceholder: 'Your name',
    emailPlaceholder: 'Your email *',
    chooseDate: 'Day',
    chooseTime: 'Time (Malaysia time)',
    confirmBtn: 'Confirm Meeting',
    booking: 'Confirming...',
    orSignIn: 'Or sign in to auto-fill',
    entraVerifiedId: 'Entra Verified ID',
    apple: 'Apple',
    google: 'Google',
    microsoft: 'Microsoft',
    signedInVia: 'Signed in with',
    signOut: 'Sign out',
    confirmedTitle: 'You’re all set',
    refLabel: 'Ref',
    addGoogleCal: 'Add to Google Calendar',
    downloadIcs: 'Apple / Outlook (.ics)',
    bookAnother: 'Change time',
    popupBlocked: 'Your browser blocked the sign-in window. Please allow popups and try again.',
    emailNeeded: 'Please enter your email address so we can send your confirmation.',
    scanPrompt: 'Scan this code with Microsoft Authenticator to verify your details.',
    scannedPrompt: 'Code scanned — please approve in Microsoft Authenticator...',
    openAuthenticator: 'Open Microsoft Authenticator',
    cancel: 'Cancel',
  },
  CN: {
    eyebrow: '预约会面',
    subtitle: '直接用自然语言说明您想会面的时间，或在下方点击日期与时段。',
    nlPlaceholder: '例如：明天下午2点，陈女士 sarah@company.com',
    quickPhrases: ['明天上午', '明天下午2点', '下周一上午11点'],
    namePlaceholder: '您的姓名',
    emailPlaceholder: '您的邮箱 *',
    chooseDate: '日期',
    chooseTime: '时间（马来西亚时间）',
    confirmBtn: '确认预约',
    booking: '正在确认...',
    orSignIn: '或快捷登录自动填写',
    entraVerifiedId: 'Entra Verified ID',
    apple: 'Apple',
    google: 'Google',
    microsoft: 'Microsoft',
    signedInVia: '已登录',
    signOut: '退出',
    confirmedTitle: '预约已确认',
    refLabel: '编号',
    addGoogleCal: '添加到 Google 日历',
    downloadIcs: 'Apple / Outlook (.ics)',
    bookAnother: '更改时间',
    popupBlocked: '浏览器拦截了登录窗口，请允许弹窗后重试。',
    emailNeeded: '请填写您的邮箱，方便我们发送预约确认。',
    scanPrompt: '请使用 Microsoft Authenticator 扫描二维码完成验证。',
    scannedPrompt: '已扫描，请在 Microsoft Authenticator 中确认...',
    openAuthenticator: '打开 Authenticator',
    cancel: '取消',
  },
  MY: {
    eyebrow: 'Tempah Pertemuan',
    subtitle: 'Taip bila anda ingin bertemu dalam bahasa biasa, atau pilih hari dan masa di bawah.',
    nlPlaceholder: 'cth. Esok jam 2 petang — Aisyah, aisyah@syarikat.com',
    quickPhrases: ['Esok pagi', 'Esok 2 petang', 'Isnin depan 11 pagi'],
    namePlaceholder: 'Nama anda',
    emailPlaceholder: 'E-mel anda *',
    chooseDate: 'Hari',
    chooseTime: 'Masa (Waktu Malaysia)',
    confirmBtn: 'Sahkan Pertemuan',
    booking: 'Mengesahkan...',
    orSignIn: 'Atau log masuk untuk isi automatik',
    entraVerifiedId: 'Entra Verified ID',
    apple: 'Apple',
    google: 'Google',
    microsoft: 'Microsoft',
    signedInVia: 'Log masuk dengan',
    signOut: 'Log keluar',
    confirmedTitle: 'Pertemuan Disahkan',
    refLabel: 'Rujukan',
    addGoogleCal: 'Tambah ke Google Calendar',
    downloadIcs: 'Apple / Outlook (.ics)',
    bookAnother: 'Tukar masa',
    popupBlocked: 'Tetingkap log masuk disekat pelayar. Sila benarkan pop-up dan cuba lagi.',
    emailNeeded: 'Sila masukkan e-mel anda supaya kami dapat menghantar pengesahan.',
    scanPrompt: 'Imbas kod ini dengan Microsoft Authenticator untuk pengesahan.',
    scannedPrompt: 'Kod diimbas — sila luluskan dalam Microsoft Authenticator...',
    openAuthenticator: 'Buka Microsoft Authenticator',
    cancel: 'Batal',
  },
  JP: {
    eyebrow: '面談のご予約',
    subtitle: 'ご希望の日時を普段の言葉で入力するか、下から日程と時間をお選びください。',
    nlPlaceholder: '例：明日の午後2時、田中 tanaka@company.jp',
    quickPhrases: ['明日の午前', '明日の午後2時', '来週月曜11時'],
    namePlaceholder: 'お名前',
    emailPlaceholder: 'メールアドレス *',
    chooseDate: '日程',
    chooseTime: '時間（マレーシア時間）',
    confirmBtn: '予約を確定する',
    booking: '確定中...',
    orSignIn: 'またはログインして自動入力',
    entraVerifiedId: 'Entra Verified ID',
    apple: 'Apple',
    google: 'Google',
    microsoft: 'Microsoft',
    signedInVia: 'ログイン済み',
    signOut: 'サインアウト',
    confirmedTitle: 'ご予約が確定しました',
    refLabel: '参照ID',
    addGoogleCal: 'Googleカレンダーに追加',
    downloadIcs: 'Apple / Outlook (.ics)',
    bookAnother: '時間を変更',
    popupBlocked: 'ポップアップがブロックされました。許可してもう一度お試しください。',
    emailNeeded: '確認メールをお送りするため、メールアドレスをご入力ください。',
    scanPrompt: 'Microsoft Authenticator でQRコードをスキャンしてください。',
    scannedPrompt: 'スキャン完了 — Authenticator アプリで承認してください...',
    openAuthenticator: 'Authenticator を開く',
    cancel: 'キャンセル',
  },
};

function getNextBusinessDays(count: number): Array<{ iso: string; day: string; num: string }> {
  const days: Array<{ iso: string; day: string; num: string }> = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const dow = d.getDay();
    if (dow === 0 || dow === 6) continue;
    const iso = d.toISOString().split('T')[0];
    const day = d.toLocaleDateString('en-US', { weekday: 'short' });
    const num = d.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
    days.push({ iso, day, num });
  }
  return days;
}

function getUpcomingWeekdayIso(targetDow: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  const current = d.getDay();
  let diff = (targetDow - current + 7) % 7;
  if (diff === 0) diff = 7;
  d.setDate(d.getDate() + diff);
  return d.toISOString().split('T')[0];
}

function parseNaturalAppointment(input: string): {
  date?: string;
  time?: TimeSlot;
  email?: string;
  name?: string;
} {
  const text = input.trim();
  if (!text) return {};
  const lower = text.toLowerCase();
  const result: { date?: string; time?: TimeSlot; email?: string; name?: string } = {};

  // 1. Extract email address if present
  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (emailMatch) {
    result.email = emailMatch[0];
  }

  // 2. Parse date (explicit YYYY-MM-DD, today/tomorrow, weekdays in EN/CN/MY/JP)
  const isoMatch = text.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
  if (isoMatch) {
    result.date = isoMatch[1];
  } else if (/\btoday\b|今天|hari ini|今日/i.test(text)) {
    const d = new Date();
    result.date = d.toISOString().split('T')[0];
  } else if (/\btomorrow\b|\btmr\b|明天|esok|明日/i.test(text)) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    result.date = d.toISOString().split('T')[0];
  } else if (/\bmon(day)?\b|周一|星期一|isnin|月曜/i.test(text)) {
    result.date = getUpcomingWeekdayIso(1);
  } else if (/\btue(sday)?\b|周二|星期二|selasa|火曜/i.test(text)) {
    result.date = getUpcomingWeekdayIso(2);
  } else if (/\bwed(nesday)?\b|周三|星期三|rabu|水曜/i.test(text)) {
    result.date = getUpcomingWeekdayIso(3);
  } else if (/\bthu(rsday)?\b|周四|星期四|khamis|木曜/i.test(text)) {
    result.date = getUpcomingWeekdayIso(4);
  } else if (/\bfri(day)?\b|周五|星期五|jumaat|金曜/i.test(text)) {
    result.date = getUpcomingWeekdayIso(5);
  }

  // 3. Parse time slot (exact hour or morning/afternoon cues)
  if (/9:?30|9\.30|9\s*am|上午\s*9|9\s*pagi|9時/i.test(lower)) {
    result.time = '09:30 AM';
  } else if (/11(:?00)?(\s*am)?|上午\s*11|11\s*pagi|11時/i.test(lower)) {
    result.time = '11:00 AM';
  } else if (/2(:?00)?\s*pm|14:?00|下午\s*2|2\s*petang|午後\s*2|14時/i.test(lower)) {
    result.time = '02:00 PM';
  } else if (/3:?30|3\.30|15:?30|3\s*pm|下午\s*3|3\s*petang|午後\s*3/i.test(lower)) {
    result.time = '03:30 PM';
  } else if (/5(:?00)?\s*pm|17:?00|下午\s*5|5\s*petang|午後\s*5|17時/i.test(lower)) {
    result.time = '05:00 PM';
  } else if (/morning|上午|早上|pagi|午前/i.test(lower)) {
    result.time = '09:30 AM';
  } else if (/afternoon|下午|petang|午後/i.test(lower)) {
    result.time = '02:00 PM';
  } else if (/evening|late|傍晚|夕方/i.test(lower)) {
    result.time = '05:00 PM';
  }

  // 4. Extract name when written after a separator ("— Sarah Tan, sarah@...") or "my name is ..." / "I'm ..."
  const explicitName = text.match(/(?:my name is|i'm|i am|this is|from|—|-)\s+([A-Za-z][A-Za-z\s.'-]{1,40})/i);
  if (explicitName) {
    const cleaned = explicitName[1].replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '').trim().replace(/[,.-]+$/, '').trim();
    if (cleaned && cleaned.length >= 2) {
      result.name = cleaned;
    }
  }

  return result;
}

function slotToUtcRange(dateIso: string, slot: string): { start: string; end: string } {
  const hourMap: Record<string, number> = {
    '09:30 AM': 9.5,
    '11:00 AM': 11,
    '02:00 PM': 14,
    '03:30 PM': 15.5,
    '05:00 PM': 17,
  };
  const mytHours = hourMap[slot] ?? 11;
  const [y, m, d] = dateIso.split('-').map(Number);
  const utcStart = new Date(Date.UTC(y, m - 1, d, Math.floor(mytHours) - 8, (mytHours % 1) * 60, 0));
  const utcEnd = new Date(utcStart.getTime() + 60 * 60 * 1000);
  const fmt = (dt: Date) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  return { start: fmt(utcStart), end: fmt(utcEnd) };
}

function isSafeVerifiedIdDeepLink(url: string): boolean {
  return /^openid-vc:\/\//i.test(url) || /^https:\/\//i.test(url);
}

function AppleLogo() {
  return (
    <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.29A7.19 7.19 0 0 1 4.91 12c0-.79.14-1.56.38-2.29v-3.1H1.29a12 12 0 0 0 0 10.78l4-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

function MicrosoftLogo() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#F25022" d="M1 1h10.5v10.5H1z" />
      <path fill="#7FBA00" d="M12.5 1H23v10.5H12.5z" />
      <path fill="#00A4EF" d="M1 12.5h10.5V23H1z" />
      <path fill="#FFB900" d="M12.5 12.5H23V23H12.5z" />
    </svg>
  );
}

export default function ContactForm({ lang }: ContactFormProps) {
  const l = COPY[lang] || COPY.EN;
  const upcomingDays = useMemo(() => getNextBusinessDays(5), []);

  // Auth token kept strictly in React memory (never persisted to localStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const [configuredProviders, setConfiguredProviders] = useState<OAuthProvider[]>([]);
  const [loadingProvider, setLoadingProvider] = useState<OAuthProvider | null>(null);
  const [verifiedIdChallenge, setVerifiedIdChallenge] = useState<VerifiedIdChallenge | null>(null);

  const [naturalText, setNaturalText] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDays[0]?.iso || new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<TimeSlot>('11:00 AM');
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState<BookedAppointment | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Discover which sign-in providers are configured on the server so visitors only see live options
  useEffect(() => {
    let active = true;
    fetch('/api/oauth/providers')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data?.providers) return;
        const list: OAuthProvider[] = [];
        (['entra-verified-id', 'apple', 'google', 'microsoft'] as OAuthProvider[]).forEach((p) => {
          if (data.providers[p]?.configured) list.push(p);
        });
        setConfiguredProviders(list);
      })
      .catch(() => {
        // silent fallback: natural-language booking works directly
      });
    return () => {
      active = false;
    };
  }, []);

  // Listen for OAuth 2.0 popup result
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const origin = event.origin || '';
      const isTrusted =
        origin === window.location.origin ||
        origin.endsWith('.run.app') ||
        origin.includes('localhost') ||
        origin.endsWith('keystoneinsights.org');
      if (!isTrusted) return;

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data?.token && event.data?.user) {
        setAuthToken(String(event.data.token));
        setUser(event.data.user as AuthenticatedUser);
        setLoadingProvider(null);
        setErrorMsg(null);
      } else if (event.data?.type === 'OAUTH_AUTH_ERROR') {
        setLoadingProvider(null);
        setErrorMsg('Sign-in was cancelled. You can still book directly below.');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Poll Entra Verified ID status while QR challenge is active
  useEffect(() => {
    if (!verifiedIdChallenge) return;
    let cancelled = false;
    const pollState = verifiedIdChallenge.state;

    const timer = window.setInterval(async () => {
      try {
        const res = await fetch(`/api/verified-id/status?state=${encodeURIComponent(pollState)}`);
        if (cancelled) return;
        if (!res.ok) {
          setVerifiedIdChallenge(null);
          setErrorMsg('Verification timed out. Please try again.');
          return;
        }
        const data = await res.json();
        if (cancelled) return;

        if (data.status === 'scanned') {
          setVerifiedIdChallenge((prev) => (prev ? { ...prev, status: 'scanned' } : null));
        } else if (data.status === 'verified' && data.token && data.user) {
          setAuthToken(String(data.token));
          setUser(data.user as AuthenticatedUser);
          setVerifiedIdChallenge(null);
          setErrorMsg(null);
        } else if (data.status === 'error') {
          setVerifiedIdChallenge(null);
          setErrorMsg('Verification could not be completed. Please try again.');
        }
      } catch {
        // retry on next interval
      }
    }, 2500);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [verifiedIdChallenge?.state]);

  const handleNaturalInput = (value: string) => {
    setNaturalText(value);
    setErrorMsg(null);
    const parsed = parseNaturalAppointment(value);
    if (parsed.date) setSelectedDate(parsed.date);
    if (parsed.time) setSelectedTime(parsed.time);
    if (parsed.email && !user) setGuestEmail(parsed.email);
    if (parsed.name && !user) setGuestName(parsed.name);
  };

  const handleOAuthSignIn = async (provider: Exclude<OAuthProvider, 'entra-verified-id'>) => {
    setErrorMsg(null);
    setVerifiedIdChallenge(null);
    setLoadingProvider(provider);

    try {
      const res = await fetch(`/api/oauth/${provider}/url`);
      const data = await res.json();
      if (!res.ok || !data.url) {
        setLoadingProvider(null);
        setErrorMsg('That sign-in option is unavailable right now. You can book directly below.');
        return;
      }
      const popup = window.open(data.url, `keystone_oauth_${provider}`, 'width=520,height=660,noopener=false');
      if (!popup) {
        setLoadingProvider(null);
        setErrorMsg(l.popupBlocked);
      }
    } catch {
      setLoadingProvider(null);
      setErrorMsg('Unable to start sign-in. You can book directly below.');
    }
  };

  const handleEntraVerifiedId = async () => {
    setErrorMsg(null);
    setLoadingProvider('entra-verified-id');
    try {
      const res = await fetch('/api/verified-id/presentation-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      setLoadingProvider(null);
      if (!res.ok || !data.url || !data.state) {
        setErrorMsg('Verified ID is unavailable right now. You can book directly below.');
        return;
      }
      setVerifiedIdChallenge({
        state: String(data.state),
        url: String(data.url),
        status: 'pending',
      });
    } catch {
      setLoadingProvider(null);
      setErrorMsg('Unable to reach Verified ID right now. You can book directly below.');
    }
  };

  const handleConfirmBooking = async (e?: React.FormEvent, overrideTime?: TimeSlot) => {
    if (e) e.preventDefault();
    setErrorMsg(null);

    const timeToBook = overrideTime || selectedTime;
    const effectiveEmail = user ? user.email : guestEmail.trim();
    const effectiveName = user ? user.name : guestName.trim();

    if (!user && (!effectiveEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(effectiveEmail))) {
      setErrorMsg(l.emailNeeded);
      return;
    }

    setSubmitting(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }

      const res = await fetch('/api/send-appointment', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: effectiveName,
          email: effectiveEmail,
          date: selectedDate,
          time: timeToBook,
          note: naturalText.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Could not confirm your meeting. Please check your details.');
        setSubmitting(false);
        return;
      }

      setBooked(data.appointment as BookedAppointment);
      setSubmitting(false);
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#C5A859', '#8C7851', '#1A1A18', '#FAF9F5'],
      });
    } catch {
      setErrorMsg('Something went wrong while booking. Please try again.');
      setSubmitting(false);
    }
  };

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const getGoogleCalendarUrl = (apt: BookedAppointment) => {
    const { start, end } = slotToUtcRange(apt.date, apt.time);
    const title = encodeURIComponent(`Meeting with Keystone Intelligence (${apt.name})`);
    const details = encodeURIComponent(
      `Reference: ${apt.id}\nGuest: ${apt.name} (${apt.email})${apt.note ? `\nNote: ${apt.note}` : ''}`
    );
    const location = encodeURIComponent('Level 21 & 22, Presint Merdeka 118, Kuala Lumpur');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
  };

  const handleDownloadIcs = (apt: BookedAppointment) => {
    const { start, end } = slotToUtcRange(apt.date, apt.time);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Keystone Intelligence Global//Meeting//EN',
      'BEGIN:VEVENT',
      `UID:${apt.id}@keystoneinsights.org`,
      `DTSTAMP:${start}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:Meeting with Keystone Intelligence (${apt.name})`,
      `DESCRIPTION:Reference ${apt.id} | Guest: ${apt.email}`,
      'LOCATION:Level 21 & 22, Presint Merdeka 118, Kuala Lumpur',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Keystone-${apt.id}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const formattedSelectedDate = useMemo(() => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    if (!y || !m || !d) return selectedDate;
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  }, [selectedDate]);

  return (
    <div className="w-full space-y-3">
      {/* HEADER */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-muted)]">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--accent-taupe)] font-mono font-semibold">
            <Calendar size={12} className="text-[var(--accent-gold)] shrink-0" />
            <span>{l.eyebrow}</span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">{l.subtitle}</p>
        </div>
        {user && (
          <button
            type="button"
            onClick={() => {
              setAuthToken(null);
              setUser(null);
              setBooked(null);
            }}
            className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
          >
            <LogOut size={10} />
            <span>{l.signOut}</span>
          </button>
        )}
      </div>

      {/* CONFIRMED STATE */}
      {booked ? (
        <div className="p-3.5 bg-[var(--bg-canvas)] rounded-lg border border-[var(--border-muted)] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--ink-primary)] truncate">{l.confirmedTitle}</div>
                <div className="text-[11px] text-[var(--ink-secondary)] tabular-nums">
                  {booked.date} at {booked.time} · {booked.email}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(booked.id, 'ref')}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-muted)] text-[10px] font-mono text-[var(--ink-primary)] hover:border-[var(--ink-primary)] cursor-pointer shrink-0"
              title="Copy Reference"
            >
              <span>{l.refLabel}: {booked.id}</span>
              {copiedId === 'ref' ? <Check size={10} className="text-emerald-600" /> : <Copy size={10} className="opacity-60" />}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={getGoogleCalendarUrl(booked)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-[10.5px] font-medium rounded-xs hover:opacity-90 transition-opacity"
            >
              <Calendar size={11} />
              <span>{l.addGoogleCal}</span>
            </a>
            <button
              type="button"
              onClick={() => handleDownloadIcs(booked)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[var(--bg-surface)] border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-[var(--ink-primary)] text-[10.5px] font-medium rounded-xs cursor-pointer transition-colors"
            >
              <Download size={11} />
              <span>{l.downloadIcs}</span>
            </button>
            <button
              type="button"
              onClick={() => setBooked(null)}
              className="px-2.5 py-1.5 text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] underline cursor-pointer"
            >
              {l.bookAnother}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleConfirmBooking} className="space-y-3">
          {/* NATURAL LANGUAGE INPUT */}
          <div className="space-y-1.5">
            <div className="relative">
              <MessageSquare
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--accent-taupe)] pointer-events-none"
              />
              <input
                type="text"
                value={naturalText}
                onChange={(e) => handleNaturalInput(e.target.value)}
                placeholder={l.nlPlaceholder}
                className="w-full pl-8 pr-3 py-2 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-muted)] focus:border-[var(--ink-primary)] outline-none text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/65 transition-colors"
              />
            </div>

            {/* QUICK NATURAL PHRASES */}
            <div className="flex flex-wrap gap-1.5">
              {l.quickPhrases.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() => handleNaturalInput(phrase)}
                  className="px-2 py-0.5 text-[10.5px] rounded-xs bg-[var(--bg-canvas)] border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  “{phrase}”
                </button>
              ))}
            </div>
          </div>

          {/* DATE PICKER STRIP */}
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-secondary)] mb-1">
              {l.chooseDate}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {upcomingDays.map((d) => {
                const active = selectedDate === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDate(d.iso)}
                    className={`px-2.5 py-1 rounded-xs border text-[10.5px] font-mono transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)] font-semibold'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-muted)] hover:border-[var(--ink-primary)]'
                    }`}
                  >
                    {d.day} {d.num}
                  </button>
                );
              })}
              <input
                type="date"
                aria-label={l.chooseDate}
                min={new Date().toISOString().split('T')[0]}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-2 py-1 rounded-xs border border-[var(--border-muted)] bg-[var(--bg-canvas)] text-[10.5px] font-mono text-[var(--ink-primary)] focus:border-[var(--ink-primary)] outline-none"
              />
            </div>
          </div>

          {/* TIME SLOTS */}
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-secondary)] mb-1">
              {l.chooseTime}
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {TIME_SLOTS.map((slot) => {
                const active = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedTime(slot);
                      if (user) {
                        handleConfirmBooking(undefined, slot);
                      }
                    }}
                    className={`px-2 py-1.5 rounded-xs border text-[10.5px] font-mono transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)] font-semibold'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-muted)] hover:border-[var(--ink-primary)]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SIGNED-IN IDENTITY OR COMPACT NAME & EMAIL */}
          {user ? (
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-[11px]">
              <div className="flex items-center gap-1.5 min-w-0">
                <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                <span className="font-semibold text-[var(--ink-primary)] truncate">{user.name}</span>
                <span className="text-[var(--ink-secondary)] truncate hidden sm:inline">({user.email})</span>
              </div>
              <span className="text-[10px] text-[var(--accent-taupe)] shrink-0">
                {l.signedInVia} {user.provider === 'entra-verified-id' ? 'Entra ID' : user.provider}
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                autoComplete="name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={l.namePlaceholder}
                className="w-full px-3 py-1.5 rounded-xs bg-[var(--bg-canvas)] border border-[var(--border-muted)] focus:border-[var(--ink-primary)] outline-none text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60"
              />
              <input
                type="email"
                autoComplete="email"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder={l.emailPlaceholder}
                className="w-full px-3 py-1.5 rounded-xs bg-[var(--bg-canvas)] border border-[var(--border-muted)] focus:border-[var(--ink-primary)] outline-none text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60"
              />
            </div>
          )}

          {/* CONFIRM BUTTON WITH NATURAL SUMMARY */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-4 py-2.5 rounded-xs bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold transition-opacity cursor-pointer disabled:opacity-60"
          >
            {submitting
              ? l.booking
              : `${l.confirmBtn} · ${formattedSelectedDate}, ${selectedTime}`}
          </button>

          {/* OPTIONAL SIGN-IN PROVIDERS (ONLY SHOWN WHEN CONFIGURED ON SERVER) */}
          {!user && configuredProviders.length > 0 && (
            <div className="pt-2 border-t border-[var(--border-muted)]/60 space-y-2">
              <div className="text-[10px] text-[var(--ink-secondary)] text-center">{l.orSignIn}</div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {configuredProviders.includes('entra-verified-id') && (
                  <button
                    type="button"
                    disabled={loadingProvider !== null}
                    onClick={handleEntraVerifiedId}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs bg-[var(--bg-canvas)] border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-[11px] font-medium text-[var(--ink-primary)] cursor-pointer"
                  >
                    <QrCode size={12} className="text-[var(--accent-gold)]" />
                    <span>{l.entraVerifiedId}</span>
                  </button>
                )}
                {configuredProviders.includes('apple') && (
                  <button
                    type="button"
                    disabled={loadingProvider !== null}
                    onClick={() => handleOAuthSignIn('apple')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs bg-[#111111] text-white text-[11px] font-medium cursor-pointer"
                  >
                    <AppleLogo />
                    <span>{l.apple}</span>
                  </button>
                )}
                {configuredProviders.includes('google') && (
                  <button
                    type="button"
                    disabled={loadingProvider !== null}
                    onClick={() => handleOAuthSignIn('google')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs bg-white border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-[11px] font-medium text-[var(--ink-primary)] cursor-pointer"
                  >
                    <GoogleLogo />
                    <span>{l.google}</span>
                  </button>
                )}
                {configuredProviders.includes('microsoft') && (
                  <button
                    type="button"
                    disabled={loadingProvider !== null}
                    onClick={() => handleOAuthSignIn('microsoft')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs bg-[var(--bg-canvas)] border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-[11px] font-medium text-[var(--ink-primary)] cursor-pointer"
                  >
                    <MicrosoftLogo />
                    <span>{l.microsoft}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ACTIVE ENTRA VERIFIED ID QR CHALLENGE */}
          {verifiedIdChallenge && (
            <div className="p-3 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] flex flex-col sm:flex-row items-center gap-3.5">
              <div className="p-1.5 bg-white rounded-md border border-[var(--border-muted)] shrink-0">
                <QRCodeSVG
                  value={verifiedIdChallenge.url}
                  size={120}
                  level="M"
                  bgColor="#FFFFFF"
                  fgColor="#1A1A18"
                  marginSize={1}
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1.5 text-center sm:text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold text-[var(--ink-primary)]">
                    Microsoft Entra Verified ID
                  </span>
                  <button
                    type="button"
                    onClick={() => setVerifiedIdChallenge(null)}
                    className="p-0.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                    aria-label={l.cancel}
                  >
                    <X size={13} />
                  </button>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-snug">
                  {verifiedIdChallenge.status === 'scanned' ? l.scannedPrompt : l.scanPrompt}
                </p>
                {isSafeVerifiedIdDeepLink(verifiedIdChallenge.url) && (
                  <a
                    href={verifiedIdChallenge.url}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-[10.5px] font-medium hover:opacity-90 transition-opacity"
                  >
                    <Smartphone size={11} />
                    <span>{l.openAuthenticator}</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </form>
      )}

      {errorMsg && (
        <div className="flex items-start gap-2 p-2.5 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-800">
          <AlertCircle size={14} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
