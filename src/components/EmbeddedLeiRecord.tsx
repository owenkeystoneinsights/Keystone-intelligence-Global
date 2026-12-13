import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';

export interface LeiHtmlRecordData {
  entityName: string;
  legalForm: string;
  jurisdiction: string;
  status: string;
  issuer: string;
  validityWindow: string;
  registrationAuthority: string;
  addresses: { label: string; value: string }[];
  memberships?: string[];
  registryLinks: { label: string; url: string }[];
  includeLiveMapAnchor?: boolean;
}

interface EmbeddedLeiRecordProps {
  record: LeiHtmlRecordData;
  lang: string;
}

const LABELS: Record<
  string,
  {
    toggleClosed: string;
    toggleOpen: string;
    heading: string;
    legalForm: string;
    jurisdiction: string;
    issuer: string;
    validity: string;
    authority: string;
    memberships: string;
    verifyOnline: string;
    liveMap: string;
  }
> = {
  EN: {
    toggleClosed: 'View Official Company Record',
    toggleOpen: 'Hide Company Record',
    heading: 'Official Company Verification',
    legalForm: 'Company Type',
    jurisdiction: 'Registered In',
    issuer: 'Verified By',
    validity: 'Valid Period',
    authority: 'Registry',
    memberships: 'Memberships',
    verifyOnline: 'Verify Online',
    liveMap: 'View on Map',
  },
  CN: {
    toggleClosed: '查看官方公司认证信息',
    toggleOpen: '收起公司认证信息',
    heading: '官方公司核验详情',
    legalForm: '公司类型',
    jurisdiction: '注册地区',
    issuer: '认证机构',
    validity: '有效期',
    authority: '主管注册机构',
    memberships: '行业联盟成员',
    verifyOnline: '在线查验',
    liveMap: '查看地图',
  },
  MY: {
    toggleClosed: 'Lihat Rekod Rasmi Syarikat',
    toggleOpen: 'Tutup Rekod Syarikat',
    heading: 'Pengesahan Rasmi Syarikat',
    legalForm: 'Jenis Syarikat',
    jurisdiction: 'Berdaftar Di',
    issuer: 'Disahkan Oleh',
    validity: 'Tempoh Sah',
    authority: 'Pendaftar',
    memberships: 'Keahlian',
    verifyOnline: 'Semak Dalam Talian',
    liveMap: 'Lihat Peta',
  },
  JP: {
    toggleClosed: '公式法人情報を表示',
    toggleOpen: '法人情報を閉じる',
    heading: '公式法人確認情報',
    legalForm: '法人形態',
    jurisdiction: '登録地域',
    issuer: '認証機関',
    validity: '有効期間',
    authority: '登録機関',
    memberships: '加盟団体',
    verifyOnline: 'オンラインで確認',
    liveMap: '地図を見る',
  },
};

export const EmbeddedLeiRecord: React.FC<EmbeddedLeiRecordProps> = ({ record, lang }) => {
  const [expanded, setExpanded] = useState(false);
  const t = LABELS[lang] || LABELS.EN;

  return (
    <div className="mt-4 pt-3.5 border-t border-[var(--border-muted)]/60">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] hover:border-[var(--accent-taupe)] transition-colors text-left cursor-pointer group"
      >
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
          <span className="text-[11px] font-mono font-semibold text-[var(--ink-primary)] truncate">
            {expanded ? t.toggleOpen : t.toggleClosed}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline text-[10px] font-mono text-[var(--ink-secondary)]">
            {record.status}
          </span>
          {expanded ? (
            <ChevronUp size={14} className="text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]" />
          ) : (
            <ChevronDown size={14} className="text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="mt-2.5 rounded-xl border border-[var(--border-muted)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4 text-xs shadow-2xs">
          {/* Lightweight HTML Dossier Header */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[var(--border-muted)]/70">
            <div>
              <div className="text-[9.5px] font-mono uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-semibold">
                {t.heading}
              </div>
              <div className="font-serif text-base font-semibold text-[var(--ink-primary)] mt-0.5">
                {record.entityName}
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-[var(--ink-primary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
              <span>{record.status}</span>
            </span>
          </div>

          {/* Structured Key-Value Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
            <div>
              <dt className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                {t.legalForm}
              </dt>
              <dd className="text-[12px] font-medium text-[var(--ink-primary)] mt-0.5">
                {record.legalForm}
              </dd>
            </div>
            <div>
              <dt className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                {t.jurisdiction}
              </dt>
              <dd className="text-[12px] font-medium text-[var(--ink-primary)] mt-0.5">
                {record.jurisdiction}
              </dd>
            </div>
            <div>
              <dt className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                {t.issuer}
              </dt>
              <dd className="text-[12px] font-medium text-[var(--ink-primary)] mt-0.5">
                {record.issuer}
              </dd>
            </div>
            <div>
              <dt className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                {t.validity}
              </dt>
              <dd className="text-[12px] font-mono tabular-nums text-[var(--ink-primary)] mt-0.5">
                {record.validityWindow}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                {t.authority}
              </dt>
              <dd className="text-[12px] text-[var(--ink-primary)] mt-0.5">
                {record.registrationAuthority}
              </dd>
            </div>
          </dl>

          {/* LEI Registered Addresses */}
          {record.addresses.length > 0 && (
            <div className="pt-3 border-t border-[var(--border-muted)]/60 space-y-1.5 text-[11.5px] text-[var(--ink-secondary)]">
              {record.addresses.map((addr) => (
                <div key={addr.label} className="leading-snug">
                  <span className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-primary)] font-semibold mr-1.5">
                    {addr.label}:
                  </span>
                  <span>{addr.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Memberships */}
          {record.memberships && record.memberships.length > 0 && (
            <div className="pt-3 border-t border-[var(--border-muted)]/60 text-[11px] text-[var(--ink-secondary)] flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-[9.5px] font-mono uppercase tracking-wider text-[var(--ink-primary)] font-semibold">
                {t.memberships}:
              </span>
              {record.memberships.map((m, idx) => (
                <React.Fragment key={m}>
                  {idx > 0 && <span aria-hidden="true" className="opacity-40">·</span>}
                  <span>{m}</span>
                </React.Fragment>
              ))}
            </div>
          )}

          {/* Live Official External Verification Links */}
          <div className="pt-3 border-t border-[var(--border-muted)]/60 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono">
            <span className="text-[9.5px] uppercase tracking-wider text-[var(--ink-secondary)]">
              {t.verifyOnline}:
            </span>
            {record.registryLinks.map((link, lIdx) => (
              <React.Fragment key={link.url}>
                {lIdx > 0 && <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  <ExternalLink size={10} className="opacity-65 shrink-0" />
                </a>
              </React.Fragment>
            ))}

            {record.includeLiveMapAnchor && (
              <>
                <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-[var(--accent-taupe)] hover:text-[var(--ink-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  <MapPin size={10} className="shrink-0" />
                  <span>{t.liveMap}</span>
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
