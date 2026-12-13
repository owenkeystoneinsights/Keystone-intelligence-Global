import React, { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, ArrowUpDown, Building2, Sparkles, Trophy, ExternalLink, Ruler } from 'lucide-react';

interface Building {
  rank: number;
  name: string;
  nativeName?: string;
  city: string;
  country: string;
  heightM: number;
  heightFt: number;
  floors: number;
  year: number;
  isHq?: boolean;
}

const BUILDINGS: Building[] = [
  { rank: 1, name: 'Burj Khalifa', city: 'Dubai', country: 'UAE', heightM: 828, heightFt: 2717, floors: 163, year: 2010 },
  { rank: 2, name: 'Merdeka 118', city: 'Kuala Lumpur', country: 'Malaysia', heightM: 678.9, heightFt: 2227, floors: 118, year: 2023, isHq: true },
  { rank: 3, name: 'Shanghai Tower', city: 'Shanghai', country: 'China', heightM: 632, heightFt: 2073, floors: 128, year: 2015 },
  { rank: 4, name: 'Makkah Royal Clock Tower', city: 'Mecca', country: 'Saudi Arabia', heightM: 601, heightFt: 1972, floors: 120, year: 2012 },
  { rank: 5, name: 'Ping An Finance Center', city: 'Shenzhen', country: 'China', heightM: 599.1, heightFt: 1965, floors: 115, year: 2017 }
];

const MAX_H = 828;

interface TallestBuildingsWidgetProps {
  lang?: string;
}

export const TallestBuildingsWidget: React.FC<TallestBuildingsWidgetProps> = ({ lang = 'EN' }) => {
  const [sortKey, setSortKey] = useState<keyof Building>('heightM');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [unit, setUnit] = useState<'m' | 'ft'>('m');

  const normalizedLang = lang === 'MS' ? 'MY' : (lang === 'JA' ? 'JP' : lang);
  const currentLang = (normalizedLang as 'EN' | 'CN' | 'MY' | 'JP') || 'EN';

  const t = useMemo(() => {
    const dict = {
      EN: {
        badge: 'CTBUH · SkyscraperCenter Data',
        title: "World's 5 Tallest Buildings",
        subtitle: 'Interactive ranking of completed supertall skyscrapers as of 2026. Click any column header to sort.',
        tallestBadge: 'World #1 Height',
        merdekaBadge: 'Keystone Global HQ (#2)',
        hqTag: 'Keystone HQ',
        columns: {
          rank: 'Rank',
          name: 'Building',
          city: 'City',
          country: 'Country',
          heightM: 'Height (m)',
          heightFt: 'Height (ft)',
          floors: 'Floors',
          year: 'Year'
        },
        source: "Source: CTBUH / SkyscraperCenter.com — Council on Tall Buildings and Urban Habitat.",
        unitToggle: 'Unit',
        meters: 'Meters',
        feet: 'Feet'
      },
      CN: {
        badge: 'CTBUH · 世界高层建筑数据',
        title: '全球五大最高摩天大楼',
        subtitle: '2026 年已建成交付的全球超级摩天大楼交互式排名。点击任意列标题即可排序。',
        tallestBadge: '全球最高纪录',
        merdekaBadge: '基石全球执行总部 (第2位)',
        hqTag: '基石总部',
        columns: {
          rank: '排名',
          name: '建筑名称',
          city: '城市',
          country: '国家/地区',
          heightM: '高度 (米)',
          heightFt: '高度 (英尺)',
          floors: '楼层数',
          year: '建成年代'
        },
        source: '数据来源：CTBUH / SkyscraperCenter.com — 世界高层建筑与都市人居学会官方权威认证。',
        unitToggle: '单位',
        meters: '米 (m)',
        feet: '英尺 (ft)'
      },
      MY: {
        badge: 'Data Rasmi CTBUH · SkyscraperCenter',
        title: '5 Bangunan Tertinggi di Dunia',
        subtitle: 'Kedudukan interaktif pencakar langit mega siap bina setakat 2026. Klik mana-mana tajuk lajur untuk menyusun.',
        tallestBadge: 'Ketinggian Tertinggi Dunia',
        merdekaBadge: 'Ibu Pejabat Global Keystone (#2)',
        hqTag: 'Ibu Pejabat Keystone',
        columns: {
          rank: 'Kedudukan',
          name: 'Bangunan',
          city: 'Bandar',
          country: 'Negara',
          heightM: 'Tinggi (m)',
          heightFt: 'Tinggi (kaki)',
          floors: 'Tingkat',
          year: 'Tahun'
        },
        source: 'Sumber: CTBUH / SkyscraperCenter.com — Majlis Bangunan Tinggi dan Habitat Bandar.',
        unitToggle: 'Unit',
        meters: 'Meter',
        feet: 'Kaki'
      },
      JP: {
        badge: 'CTBUH · 超高層ビル公式データ',
        title: '世界最高峰のビル TOP 5',
        subtitle: '2026年現在の完成済み超高層ビルのインタラクティブランキング。列ヘッダーをクリックして並び替え可能。',
        tallestBadge: '世界最高峰',
        merdekaBadge: 'キーストン世界執行本社（世界第2位）',
        hqTag: 'キーストン本社',
        columns: {
          rank: '順位',
          name: '建物名',
          city: '都市',
          country: '国',
          heightM: '高さ (m)',
          heightFt: '高さ (ft)',
          floors: '階数',
          year: '竣工年'
        },
        source: '情報提供：CTBUH / SkyscraperCenter.com — 世界高層建築都市居住協議会。',
        unitToggle: '単位',
        meters: 'メートル',
        feet: 'フィート'
      }
    };
    return dict[currentLang] || dict.EN;
  }, [currentLang]);

  const columns: { key: keyof Building; label: string; align: 'left' | 'right' }[] = [
    { key: 'rank', label: t.columns.rank, align: 'left' },
    { key: 'name', label: t.columns.name, align: 'left' },
    { key: 'city', label: t.columns.city, align: 'left' },
    { key: 'country', label: t.columns.country, align: 'left' },
    { key: 'heightM', label: t.columns.heightM, align: 'right' },
    { key: 'heightFt', label: t.columns.heightFt, align: 'right' },
    { key: 'floors', label: t.columns.floors, align: 'right' },
    { key: 'year', label: t.columns.year, align: 'right' }
  ];

  const sorted = useMemo(() => {
    const arr = [...BUILDINGS];
    arr.sort((a, b) => {
      let av = a[sortKey];
      let bv = b[sortKey];
      if (typeof av === 'string' && typeof bv === 'string') {
        av = av.toLowerCase();
        bv = bv.toLowerCase();
      }
      if (av! < bv!) return sortDir === 'asc' ? -1 : 1;
      if (av! > bv!) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [sortKey, sortDir]);

  const handleSort = (key: keyof Building) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir(key === 'name' || key === 'city' || key === 'country' ? 'asc' : 'desc');
    }
  };

  const fmtH = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: n % 1 !== 0 ? 1 : 0, maximumFractionDigits: 1 });

  return (
    <div className="w-full bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-muted)] shadow-xs overflow-hidden">
      {/* HEADER SECTION */}
      <div className="p-6 sm:p-8 bg-[var(--bg-surface)] border-b border-[var(--border-muted)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[var(--accent-taupe)] font-mono tracking-widest uppercase mb-1.5 bg-[var(--bg-canvas)] px-2.5 py-1 rounded border border-[var(--border-muted)]">
              <Building2 size={12} className="text-[var(--accent-taupe)]" />
              {t.badge}
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-[var(--ink-primary)] tracking-tight">
              {t.title}
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] mt-1 max-w-xl font-sans">
              {t.subtitle}
            </p>
          </div>

          {/* UNIT SELECTOR TOGGLE */}
          <div className="flex items-center gap-2 self-start md:self-center">
            <span className="text-[10px] uppercase font-bold text-[var(--accent-taupe)] font-mono tracking-wider flex items-center gap-1">
              <Ruler size={12} /> {t.unitToggle}:
            </span>
            <div className="flex bg-[var(--bg-canvas)] p-0.5 rounded-lg border border-[var(--border-muted)]">
              <button
                type="button"
                onClick={() => setUnit('m')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                  unit === 'm' ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xs font-bold' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.meters}
              </button>
              <button
                type="button"
                onClick={() => setUnit('ft')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                  unit === 'ft' ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xs font-bold' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.feet}
              </button>
            </div>
          </div>
        </div>

        {/* HIGHLIGHT METRIC CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
          <div className="bg-[#1E293B] rounded-xl p-4 text-white shadow-xs border border-slate-700/60 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono font-semibold tracking-wider uppercase opacity-90 mb-1 flex items-center gap-1">
                <Trophy size={11} className="text-[var(--accent-gold)]" />
                {t.tallestBadge} (Burj Khalifa)
              </div>
              <div className="text-2xl sm:text-3xl font-light font-mono tracking-tight text-slate-100">
                {unit === 'm' ? '828' : '2,717'}
                <span className="text-sm font-normal opacity-85 ml-1">{unit === 'm' ? 'm' : 'ft'}</span>
              </div>
            </div>
            <div className="text-right text-[11px] opacity-80 font-mono">
              <div>163 Floors</div>
              <div>Dubai, UAE</div>
            </div>
          </div>

          <div className="bg-[#0F172A] rounded-xl p-4 text-white shadow-xs border border-[var(--accent-gold)]/40 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono font-semibold tracking-wider uppercase text-[var(--accent-gold)] mb-1 flex items-center gap-1">
                <Sparkles size={11} className="text-[var(--accent-gold)]" />
                {t.merdekaBadge}
              </div>
              <div className="text-2xl sm:text-3xl font-light font-mono tracking-tight text-[var(--accent-gold)]">
                {unit === 'm' ? '678.9' : '2,227'}
                <span className="text-sm font-normal text-gray-300 ml-1">{unit === 'm' ? 'm' : 'ft'}</span>
              </div>
            </div>
            <div className="text-right text-[11px] text-gray-300 font-mono">
              <div className="text-[var(--accent-gold)] font-bold">118 Floors</div>
              <div>Kuala Lumpur, MY</div>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP TABLE VIEW */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-muted)] bg-[var(--bg-canvas)]">
              {columns.map((col) => {
                const isActive = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className={`py-3.5 px-4 font-mono text-[11px] font-semibold tracking-wider uppercase cursor-pointer select-none transition-colors ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    } ${
                      isActive ? 'text-[var(--ink-primary)] bg-[var(--bg-surface)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-black/5'
                    }`}
                  >
                    <span className={`inline-flex items-center gap-1.5 ${col.align === 'right' ? 'justify-end' : 'justify-start'}`}>
                      {col.label}
                      {isActive ? (
                        sortDir === 'asc' ? <ArrowUp size={12} className="text-[var(--ink-primary)]" /> : <ArrowDown size={12} className="text-[var(--ink-primary)]" />
                      ) : (
                        <ArrowUpDown size={11} className="opacity-30" />
                      )}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-muted)] text-sm text-[var(--ink-primary)]">
            {sorted.map((b) => {
              const isMerdeka = b.name === 'Merdeka 118';
              const barW = (b.heightM / MAX_H) * 100;
              return (
                <tr
                  key={b.rank}
                  className={`transition-colors ${
                    isMerdeka ? 'bg-[var(--accent-gold)]/10 hover:bg-[var(--accent-gold)]/15' : 'hover:bg-black/[0.02]'
                  }`}
                >
                  <td className="py-3.5 px-4 font-mono font-bold text-[var(--ink-secondary)]">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-mono font-bold ${
                      b.rank === 1 ? 'bg-amber-100 text-amber-900' : (b.rank === 2 ? 'bg-[var(--accent-gold)]/20 text-[var(--accent-taupe)]' : 'bg-gray-100 text-gray-700')
                    }`}>
                      {b.rank}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${isMerdeka ? 'text-[var(--ink-primary)] font-bold' : 'text-[var(--ink-primary)]'}`}>{b.name}</span>
                        {isMerdeka && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[var(--accent-gold)] text-black shadow-2xs">
                            {t.hqTag}
                          </span>
                        )}
                      </div>
                      <div className="h-1.5 bg-[var(--border-muted)]/50 rounded-full overflow-hidden w-36 max-w-full">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isMerdeka ? 'bg-[var(--accent-gold)]' : 'bg-slate-700'
                          }`}
                          style={{ width: `${barW}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[var(--ink-secondary)] font-sans">{b.city}</td>
                  <td className="py-3.5 px-4 text-xs text-[var(--ink-secondary)] font-sans">{b.country}</td>
                  <td className={`py-3.5 px-4 text-right font-mono font-bold text-sm tabular-nums ${
                    sortKey === 'heightM' ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-primary)]'
                  }`}>
                    {fmtH(b.heightM)}m
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                    {b.heightFt.toLocaleString('en-US')}ft
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                    {b.floors}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs text-[var(--accent-taupe)] tabular-nums">
                    {b.year}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARD VIEW */}
      <div className="block md:hidden divide-y divide-[var(--border-muted)]">
        {sorted.map((b) => {
          const isMerdeka = b.name === 'Merdeka 118';
          const barW = (b.heightM / MAX_H) * 100;
          return (
            <div
              key={b.rank}
              className={`p-4 ${isMerdeka ? 'bg-[var(--accent-gold)]/10' : 'bg-[var(--bg-surface)]'}`}
            >
              <div className="flex justify-between items-start mb-2.5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-mono font-bold ${
                      b.rank === 1 ? 'bg-amber-100 text-amber-900' : (b.rank === 2 ? 'bg-[var(--accent-gold)]/20 text-[var(--accent-taupe)]' : 'bg-gray-100 text-gray-700')
                    }`}>
                      #{b.rank}
                    </span>
                    <span className="font-bold text-sm text-[var(--ink-primary)]">{b.name}</span>
                    {isMerdeka && (
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-[var(--accent-gold)] text-black">
                        {t.hqTag}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[var(--ink-secondary)]">
                    {b.city}, {b.country}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-base font-extrabold font-mono text-[var(--ink-primary)]">
                    {unit === 'm' ? `${fmtH(b.heightM)}m` : `${b.heightFt.toLocaleString('en-US')}ft`}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--ink-secondary)]">
                    {unit === 'm' ? `${b.heightFt.toLocaleString('en-US')}ft` : `${fmtH(b.heightM)}m`}
                  </div>
                </div>
              </div>

              {/* BAR */}
              <div className="h-1.5 bg-[var(--border-muted)]/50 rounded-full overflow-hidden mb-2.5">
                <div
                  className={`h-full rounded-full ${isMerdeka ? 'bg-[var(--accent-gold)]' : 'bg-slate-700'}`}
                  style={{ width: `${barW}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-[var(--ink-secondary)] font-mono pt-1">
                <span>{b.floors} floors</span>
                <span>Completed {b.year}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* FOOTER CITATION */}
      <div className="p-4 bg-[var(--bg-canvas)] border-t border-[var(--border-muted)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-secondary)] font-sans">
        <p className="leading-relaxed">
          {t.source}
        </p>
        <a
          href="https://www.skyscrapercenter.com/buildings"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] transition-colors"
        >
          <span>CTBUH Database</span>
          <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
};
