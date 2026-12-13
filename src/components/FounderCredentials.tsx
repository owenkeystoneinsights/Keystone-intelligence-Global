import React, { useState } from 'react';
import { Award, ExternalLink, FileText, X, Eye } from 'lucide-react';

interface FounderCredentialsProps {
  lang: string;
}

interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  assetUrl: string;
  assetType: 'pdf' | 'image';
  externalUrl?: string;
}

const FOUNDER_CREDENTIALS: CredentialItem[] = [
  {
    id: 'aicb-acb',
    title: 'Associate Chartered Banker (ACB)',
    issuer: 'Asian Institute of Chartered Bankers (AICB)',
    date: 'Credly Verified Badge',
    assetUrl: '/assets/aistudio/associate-chartered-banker-aicb_1abe6028.pdf',
    assetType: 'pdf',
    externalUrl: 'https://www.credly.com/badges/ad3cc9f6-ead4-452d-a2cd-c0365c19f972/public_url',
  },
  {
    id: 'lf-openapi',
    title: 'OpenAPI Fundamentals',
    issuer: 'The Linux Foundation',
    date: 'Nov 2026',
    assetUrl: '/assets/aistudio/owen-lim-1ab64967-73d4-4741-93fd-a4fc6a2279f2-certificate_3fc17b03.pdf',
    assetType: 'pdf',
  },
  {
    id: 'qsecdef-quantum',
    title: 'Introduction to Quantum Technologies',
    issuer: 'Quantum Security and Defence Ltd (QSECDEF)',
    date: 'Nov 2026',
    assetUrl: '/assets/certifier-credential.png',
    assetType: 'image',
    externalUrl: 'https://cdn.certifier.io/68f44b56-6435-4865-996e-9a97f9d4f835/credentials/01m83x0s5r2a0knf7qavtdpe82/designs/01kx6a14026qp4bg34c0b7k5hb/8JOiGAko-i.png',
  },
];

const SECTION_COPY: Record<
  string,
  { eyebrow: string; title: string; preview: string; openFile: string; close: string }
> = {
  EN: {
    eyebrow: 'VERIFIED QUALIFICATIONS & CERTIFICATIONS',
    title: 'Professional Qualifications',
    preview: 'Preview',
    openFile: 'Verify',
    close: 'Close',
  },
  CN: {
    eyebrow: '创始人专业资质与官方认证',
    title: '专业资格与证书',
    preview: '预览证书',
    openFile: '核验',
    close: '关闭',
  },
  MY: {
    eyebrow: 'KELAYAKAN & SIJIL PROFESIONAL DISAHKAN',
    title: 'Kelayakan Profesional',
    preview: 'Pratonton',
    openFile: 'Semak',
    close: 'Tutup',
  },
  JP: {
    eyebrow: '公式認定資格・修了証書',
    title: 'プロフェッショナル資格',
    preview: 'プレビュー',
    openFile: '照会',
    close: '閉じる',
  },
};

export const FounderCredentials: React.FC<FounderCredentialsProps> = ({ lang }) => {
  const [activePreview, setActivePreview] = useState<CredentialItem | null>(null);
  const copy = SECTION_COPY[lang] || SECTION_COPY.EN;

  return (
    <div className="mt-10 pt-8 border-t border-[var(--border-muted)]">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-semibold block">
            {copy.eyebrow}
          </span>
          <h3 className="text-lg font-serif font-medium text-[var(--ink-primary)] mt-0.5">
            {copy.title}
          </h3>
        </div>
        <Award size={18} className="text-[var(--accent-gold)] shrink-0" />
      </div>

      {/* Hairline-divided editorial credentials list (credential IDs removed from frontend) */}
      <div className="divide-y divide-[var(--border-muted)]/70 border-y border-[var(--border-muted)]/70">
        {FOUNDER_CREDENTIALS.map((cred) => (
          <div key={cred.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1 min-w-0 flex-1">
              <div className="text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                {cred.title}
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--ink-secondary)]">
                <span>{cred.issuer}</span>
                <span aria-hidden="true" className="opacity-40">·</span>
                <span className="font-mono text-[11px]">{cred.date}</span>
              </div>

              {cred.assetType === 'image' && (
                <button
                  type="button"
                  onClick={() => setActivePreview(cred)}
                  className="mt-2.5 block w-full max-w-[220px] rounded-lg overflow-hidden border border-[var(--border-muted)] hover:border-[var(--accent-taupe)] transition-colors cursor-pointer bg-white group text-left"
                  title={`${copy.preview}: ${cred.title}`}
                >
                  <img
                    src={cred.assetUrl}
                    alt={`${cred.title} — ${cred.issuer}`}
                    className="w-full h-auto object-cover group-hover:opacity-95 transition-opacity"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono shrink-0 pt-0.5">
              <button
                type="button"
                onClick={() => setActivePreview(cred)}
                className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye size={11} className="shrink-0" />
                <span>{copy.preview}</span>
              </button>
              <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>
              <a
                href={cred.externalUrl || cred.assetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-taupe)] hover:text-[var(--ink-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {cred.externalUrl ? (
                  <>
                    <ExternalLink size={11} className="shrink-0" />
                    <span>{cred.id === 'aicb-acb' ? 'Credly' : copy.openFile}</span>
                  </>
                ) : (
                  <>
                    <FileText size={11} className="shrink-0" />
                    <span>{copy.openFile}</span>
                  </>
                )}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTWEIGHT CERTIFICATE PREVIEW MODAL */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePreview.title}
        >
          <div
            className="bg-[var(--bg-surface)] border border-[var(--border-muted)] rounded-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[var(--border-muted)] flex items-center justify-between gap-3 bg-[var(--bg-canvas)]">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                  {activePreview.title}
                </div>
                <div className="text-[11px] font-mono text-[var(--ink-secondary)] truncate">
                  {activePreview.issuer} · {activePreview.date}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={activePreview.externalUrl || activePreview.assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent-taupe)] hover:text-[var(--ink-primary)] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <span>{copy.openFile}</span>
                  <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] rounded-md transition-colors cursor-pointer"
                  aria-label={copy.close}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 bg-slate-950/5 flex items-center justify-center">
              {activePreview.assetType === 'image' ? (
                <img
                  src={activePreview.assetUrl}
                  alt={activePreview.title}
                  className="max-w-full max-h-[70vh] object-contain rounded border border-[var(--border-muted)] bg-white"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <iframe
                  title={activePreview.title}
                  src={activePreview.assetUrl}
                  className="w-full h-[68vh] rounded border border-[var(--border-muted)] bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
