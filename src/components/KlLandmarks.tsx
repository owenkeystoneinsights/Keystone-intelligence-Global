import React, { useState } from 'react';
import { ExternalLink, Building2, MapPin, CheckCircle2, Maximize2, X, Info } from 'lucide-react';

interface KlLandmarksProps {
  lang?: string;
}

interface LandmarkData {
  id: number;
  name: string;
  nativeName: string;
  heightOrEra: string;
  sourceName: string;
  sourceUrl: string;
  summary: {
    EN: string;
    CN: string;
    MY: string;
    JP: string;
    JA?: string;
    MS?: string;
  };
  details: {
    EN: string;
    CN: string;
    MY: string;
    JP: string;
    JA?: string;
    MS?: string;
  };
}

const LANDMARKS: LandmarkData[] = [
  {
    id: 1,
    name: 'Merdeka 118',
    nativeName: 'Menara Merdeka 118',
    heightOrEra: '678.9m • 2nd Tallest in World',
    sourceName: 'merdeka118.com — Official Merdeka 118',
    sourceUrl: 'https://www.merdeka118.com',
    summary: {
      EN: "678.9m — world's 2nd tallest building. Glass & steel spire overlooking Stadium Merdeka where Malaya's independence was declared.",
      CN: "高达 678.9 米 — 全球第二高建筑。多面玻璃尖塔俯瞰默迪卡体育场——马来亚宣告独立的历史圣地。",
      MY: "678.9m — bangunan kedua tertinggi di dunia. Menara kaca dan keluli menghadap Stadium Merdeka — lokasi pengisytiharan kemerdekaan.",
      JP: "高さ678.9m — 世界第2位の超高層ビル。独立が宣言された歴史的なムルデカ・スタジアムを見下ろします。",
    },
    details: {
      EN: "Designed by Fender Katsalidis. The multifaceted triangular glass facade reflects Malaysia's traditional songket textiles while its spire mimics Tunku Abdul Rahman's historic hand-raise gesture during the 1957 independence declaration.",
      CN: "由 Fender Katsalidis 操刀设计。由多面三角形玻璃组成的外立面灵感汲取自马来西亚传统松吉织锦（Songket），挺拔的尖塔定格了东姑阿都拉曼在 1957 年独立庆典上高举右臂的永恒姿态。",
      MY: "Puncak seni bina Merdeka 118 rekaan Fender Katsalidis. Fasad kaca segitiga mengimbas corak songket tradisional Malaysia, manakala puncak menara melambangkan gerak tangan bersejarah Tunku Abdul Rahman semasa melaungkan 'Merdeka!'.",
      JP: "フェンダー・カツァリディス設計による世界第2位の超高層タワー。マレーシアの伝統織物ソンケットに着想を得た幾何学ガラスファサードと、独立宣言時の首相の挙手姿を象徴した尖塔が特徴です。",
    },
  },
  {
    id: 2,
    name: 'Carcosa Seri Negara',
    nativeName: 'Carcosa Seri Negara (Taman Tasik Perdana)',
    heightOrEra: 'Est. 1897 & 1913 • Heritage',
    sourceName: 'serinegara.com.my — Official Seri Negara',
    sourceUrl: 'https://serinegara.com.my',
    summary: {
      EN: 'Two colonial mansions (1897 & 1913) set within Lake Gardens. Birthplace of Merdeka negotiations and national heritage site.',
      CN: '坐落于湖滨公园山丘的殖民时期双官邸（1897与1913年）。默迪卡独立宪法起草与协商的诞生地。',
      MY: 'Dua kediaman agam era kolonial (1897 & 1913) di Taman Tasik Perdana. Tempat lahir rundingan kemerdekaan Persekutuan Tanah Melayu.',
      JP: 'レーク・ガーデンに佇む英国植民地時代の邸宅群（1897年＆1913年）。独立交渉の舞台となった歴史的遺産。',
    },
    details: {
      EN: 'Set amidst 39 acres of lush greenery on the hills overlooking Perdana Botanical Gardens, Carcosa (1897) and Seri Negara (1913) served as residences for British Resident-Generals and hosted the pivotal Drafting Committee meetings for the 1957 Constitution.',
      CN: '掩映于佩达纳植物园39英亩山丘之间。Carcosa（1897年）与Seri Negara（1913年）曾为英国驻扎官邸，更是 1957 年马来亚独立宪法起草委员会举行关键秘密会议的历史发源地。',
      MY: 'Terletak di atas bukit seluas 39 ekar di Taman Botani Perdana. Carcosa (1897) dan Seri Negara (1913) pernah menjadi kediaman rasmi Residen Jeneral British dan lokasi mesyuarat penggubalan Perlembagaan 1957.',
      JP: '植物園の丘陵39エーカーの豊かな緑に囲まれた歴史的洋館。1897年と1913年に建設され、1957年のマラヤ連邦憲法起草委員会が秘密会議を開いたマレーシア建国の礎の地です。',
    },
  },
  {
    id: 3,
    name: 'Petronas Twin Towers',
    nativeName: 'Menara Berkembar Petronas (KLCC)',
    heightOrEra: '451.9m • 88 Storeys • Iconic',
    sourceName: 'malaysia.travel — Tourism Malaysia',
    sourceUrl: 'https://www.malaysia.travel',
    summary: {
      EN: "88-storey Islamic-geometry twin towers. World's tallest from 1998–2004 and Malaysia's most recognisable modern global icon.",
      CN: "融入伊斯兰八角星几何美学的 88 层双子塔。1998–2004 年全球最高建筑，马来西亚享誉全球的现代标志。",
      MY: "Menara kembar 88 tingkat inspirasi geometri Islam. Tertinggi di dunia 1998–2004 dan simbol moden Malaysia paling dikenali.",
      JP: "イスラム幾何学に着想を得た88階建てツインタワー。1998〜2004年世界最高峰。マレーシアの世界的シンボル。",
    },
    details: {
      EN: "Engineered by Cesar Pelli, the towers' floor plan is inspired by the Rub el Hizb (eight-pointed star in Islamic art), featuring 33,000 stainless steel and 55,000 glass panels with a double-decker Skybridge at levels 41 & 42.",
      CN: "由建筑大师西萨·佩里设计，平面以伊斯兰艺术中的八角星（Rub el Hizb）为蓝本。外立面镶嵌 33,000 块不锈钢面板与 55,000 块玻璃幕墙，第 41 与 42 层的双层天桥将两座巨塔凌空相连。",
      MY: "Direka oleh Cesar Pelli berteraskan motif Rub el Hizb (bintang lapan penjuru Islam). Dilengkapi 33,000 panel keluli tahan karat dan jejantas udara dua tingkat (Skybridge) di tingkat 41 dan 42.",
      JP: "建築家シーザー・ペリが手がけた88階建てツインタワー。イスラム伝統の8角形星形を模した床構造と、41階・42階に架かるスカイブリッジが特徴です。",
    },
  },
];

export const KlLandmarks: React.FC<KlLandmarksProps> = ({ lang = 'EN' }) => {
  const normalizedLang = lang === 'MS' ? 'MY' : (lang === 'JA' ? 'JP' : lang);
  const currentLang = (normalizedLang as 'EN' | 'CN' | 'MY' | 'JP') || 'EN';
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkData | null>(null);

  const getSectionTitle = () => {
    switch (currentLang) {
      case 'CN':
        return '3 大吉隆坡标志性地标 (建筑剪影与精炼概览)';
      case 'MY':
        return '3 Ikon Utama Kuala Lumpur (Siluet Seni Bina & Ringkasan)';
      case 'JP':
        return 'クアラルンプール3大象徴的ランドマーク (建築シルエット＆概要)';
      default:
        return '3 KL Icons (Architectural Silhouettes & Overview)';
    }
  };

  const getCreditsTitle = () => {
    switch (currentLang) {
      case 'CN':
        return '官方地标来源与文献 (Verified Sources)';
      case 'MY':
        return 'Sumber Rasmi & Rujukan Mercu Tanda (Verified Sources)';
      case 'JP':
        return '公式ランドマーク情報源＆リファレンス (Verified Sources)';
      default:
        return 'Verified Landmark Sources';
    }
  };

  return (
    <div className="space-y-6">
      {/* 3 KL ICONS MINIMIZED SILHOUETTE CARDS */}
      <div className="bg-[var(--bg-surface)] p-5 sm:p-6 lg:p-7 rounded-xl border border-[var(--border-muted)] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-3.5 border-b border-[var(--border-muted)]">
          <div>
            <h3 className="text-xs sm:text-sm font-bold tracking-wide text-[var(--ink-primary)] uppercase flex items-center gap-2">
              <Building2 size={16} className="text-[var(--accent-taupe)] shrink-0" />
              {getSectionTitle()}
            </h3>
            <p className="text-[11px] text-[var(--ink-secondary)] mt-0.5">
              {currentLang === 'CN'
                ? '以极简建筑剪影直观呈现定义吉隆坡历史、主权与当代天际线的核心建筑。'
                : currentLang === 'MY'
                ? 'Siluet seni bina minimalis yang mendefinisikan warisan sejarah, kedaulatan, dan garis langit moden Kuala Lumpur.'
                : 'Architectural silhouettes defining the heritage, sovereignty, and skyline of Kuala Lumpur.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-semibold bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-[var(--ink-secondary)] self-start sm:self-center font-mono">
            <CheckCircle2 size={12} className="text-[var(--accent-gold)]" /> Official Sources
          </span>
        </div>

        {/* 3-Column Minimized Silhouette Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {LANDMARKS.map((landmark) => {
            const summaryText =
              landmark.summary[currentLang] ||
              (landmark.summary as Record<string, string>)[lang] ||
              landmark.summary.EN;

            return (
              <div
                key={landmark.id}
                className="group flex flex-col rounded-lg border border-[var(--border-muted)] bg-[var(--bg-surface)] hover:border-[var(--ink-secondary)] hover:shadow-xs transition-all duration-200 overflow-hidden"
              >
                {/* MINIMIZED ARCHITECTURAL SILHOUETTE BANNER */}
                <div
                  className="relative h-28 bg-[#0F172A] overflow-hidden select-none cursor-pointer flex items-end justify-center"
                  onClick={() => setSelectedLandmark(landmark)}
                  title="Click to view details"
                >
                  {/* Subtle Background Grid */}
                  <div
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* SILHOUETTE 1: MERDEKA 118 */}
                  {landmark.id === 1 && (
                    <svg viewBox="0 0 300 110" className="w-full h-full object-contain">
                      {/* Distant Groundline */}
                      <line x1="0" y1="108" x2="300" y2="108" stroke="#334155" strokeWidth="1" />
                      {/* Secondary city skyline silhouettes */}
                      <rect x="20" y="85" width="22" height="25" fill="#1e293b" />
                      <rect x="46" y="70" width="18" height="40" fill="#1e293b" />
                      <rect x="235" y="78" width="24" height="32" fill="#1e293b" />
                      <rect x="264" y="86" width="20" height="24" fill="#1e293b" />

                      {/* Main Merdeka 118 Spire Silhouette */}
                      <g transform="translate(150, 0)">
                        {/* Spire Rod */}
                        <line x1="0" y1="6" x2="0" y2="46" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="0" cy="5" r="2" fill="#ef4444" />
                        {/* Diamond / Faceted Spire Tip */}
                        <polygon points="0,46 -8,58 0,66 8,58" fill="#cbd5e1" />
                        {/* Main Faceted Tower Body */}
                        <polygon points="0,66 -16,80 -18,108 18,108 16,80" fill="#f8fafc" />
                        {/* Shaded Facets */}
                        <polygon points="0,66 -16,80 0,94 0,108 -18,108" fill="#94a3b8" />
                        <polygon points="0,66 16,80 0,94 0,108 18,108" fill="#cbd5e1" />
                      </g>
                    </svg>
                  )}

                  {/* SILHOUETTE 2: CARCOSA SERI NEGARA */}
                  {landmark.id === 2 && (
                    <svg viewBox="0 0 300 110" className="w-full h-full object-contain">
                      {/* Groundline & Hill Silhouette */}
                      <line x1="0" y1="108" x2="300" y2="108" stroke="#334155" strokeWidth="1" />
                      {/* Botanical Hill Trees Silhouette */}
                      <path d="M 10,108 Q 35,75 60,108 Q 95,80 130,108 Q 210,80 250,108 Q 275,85 295,108 Z" fill="#1e293b" />

                      {/* Colonial Mansion Silhouette */}
                      <g transform="translate(150, 48)">
                        {/* Mansion Base Facade */}
                        <rect x="-48" y="32" width="96" height="28" fill="#f8fafc" rx="1" />
                        {/* Columns / Verandah Lines */}
                        <line x1="-36" y1="36" x2="-36" y2="60" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="-18" y1="36" x2="-18" y2="60" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="0" y1="36" x2="0" y2="60" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="18" y1="36" x2="18" y2="60" stroke="#64748b" strokeWidth="1.5" />
                        <line x1="36" y1="36" x2="36" y2="60" stroke="#64748b" strokeWidth="1.5" />

                        {/* Terracotta Gable Roofs */}
                        <polygon points="0,8 32,32 -32,32" fill="#fb923c" />
                        <polygon points="-48,20 -28,20 -32,32 -52,32" fill="#ea580c" />
                        <polygon points="48,20 28,20 32,32 52,32" fill="#ea580c" />
                        <polygon points="0,20 14,32 -14,32" fill="#fdba74" />
                      </g>
                    </svg>
                  )}

                  {/* SILHOUETTE 3: PETRONAS TWIN TOWERS */}
                  {landmark.id === 3 && (
                    <svg viewBox="0 0 300 110" className="w-full h-full object-contain">
                      {/* Groundline */}
                      <line x1="0" y1="108" x2="300" y2="108" stroke="#334155" strokeWidth="1" />
                      {/* Surrounding Low Skyline */}
                      <rect x="25" y="88" width="30" height="20" fill="#1e293b" />
                      <rect x="60" y="76" width="22" height="32" fill="#1e293b" />
                      <rect x="218" y="76" width="22" height="32" fill="#1e293b" />
                      <rect x="245" y="88" width="30" height="20" fill="#1e293b" />

                      {/* Twin Towers Silhouette */}
                      <g transform="translate(150, 0)">
                        {/* Tower 1 (Left) */}
                        <line x1="-16" y1="8" x2="-16" y2="28" stroke="#f8fafc" strokeWidth="1.5" />
                        <circle cx="-16" cy="7" r="1.5" fill="#38bdf8" />
                        <polygon points="-16,28 -24,45 -22,108 -10,108 -8,45" fill="#f8fafc" />
                        <polygon points="-16,28 -24,45 -16,55 -16,108 -22,108" fill="#94a3b8" />

                        {/* Tower 2 (Right) */}
                        <line x1="16" y1="8" x2="16" y2="28" stroke="#f8fafc" strokeWidth="1.5" />
                        <circle cx="16" cy="7" r="1.5" fill="#38bdf8" />
                        <polygon points="16,28 8,45 10,108 22,108 24,45" fill="#f8fafc" />
                        <polygon points="16,28 16,55 16,108 22,108 24,45" fill="#cbd5e1" />

                        {/* Skybridge */}
                        <rect x="-8" y="66" width="16" height="4" fill="#ffffff" stroke="#0f172a" strokeWidth="0.5" />
                      </g>
                    </svg>
                  )}

                  {/* Top Badge: Landmark Name & Height */}
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-xs text-white text-[9px] font-mono tracking-wider flex items-center gap-1">
                    <span className="text-amber-400 font-bold">#0{landmark.id}</span>
                    <span className="text-gray-300">• {landmark.name}</span>
                  </div>

                  {/* Quick Expand Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLandmark(landmark);
                    }}
                    className="absolute top-2 right-2 p-1 rounded bg-black/60 hover:bg-black/90 text-gray-300 hover:text-white transition-colors"
                    title="View Landmark Overview"
                  >
                    <Maximize2 size={11} />
                  </button>

                  {/* Bottom Dimension Indicator */}
                  <div className="absolute bottom-1 right-2 text-[9px] font-mono text-gray-400">
                    {landmark.heightOrEra}
                  </div>
                </div>

                {/* MINIMIZED CONTENT BODY */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between bg-[var(--bg-surface)]">
                  <div>
                    <div className="flex items-baseline justify-between gap-1 mb-1">
                      <h4 className="text-xs font-bold text-[var(--ink-primary)]">{landmark.name}</h4>
                      <span className="text-[9px] text-[var(--ink-secondary)] font-mono">{landmark.nativeName.split(' ')[0]}</span>
                    </div>

                    <p className="text-[11px] text-[var(--ink-secondary)] leading-relaxed mb-3">
                      {summaryText}
                    </p>
                  </div>

                  {/* Attribution Source Link */}
                  <div className="pt-2 border-t border-[var(--border-muted)] mt-auto flex items-center justify-between text-[10px]">
                    <a
                      href={landmark.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] font-medium flex items-center justify-between w-full group/link transition-colors"
                      title={landmark.sourceName}
                    >
                      <span className="truncate pr-1">
                        <strong className="text-[var(--accent-taupe)]">Source:</strong> {landmark.sourceName.split(' — ')[0]}
                      </span>
                      <ExternalLink size={10} className="text-[var(--ink-secondary)] group-hover/link:text-[var(--ink-primary)] shrink-0 transition-colors" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* VERIFIED SOURCES LIST */}
      <div className="bg-[var(--bg-surface)] p-4 sm:p-5 rounded-xl border border-[var(--border-muted)] shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-[var(--border-muted)]">
          <h3 className="text-xs font-bold text-[var(--ink-primary)] flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[var(--accent-gold)] shrink-0" />
            {getCreditsTitle()}
          </h3>
          <span className="text-[9px] text-[var(--accent-taupe)] font-mono uppercase">
            Official Portals
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
          {LANDMARKS.map((item) => (
            <a
              key={item.id}
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-canvas)] hover:bg-white border border-[var(--border-muted)] transition-colors text-[var(--ink-secondary)] group"
            >
              <div className="flex items-center gap-1.5 truncate">
                <MapPin size={12} className="text-[var(--accent-taupe)] shrink-0" />
                <span className="font-semibold text-[var(--ink-primary)] truncate">{item.name}</span>
              </div>
              <ExternalLink size={11} className="text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] shrink-0 ml-1" />
            </a>
          ))}
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selectedLandmark && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedLandmark(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full max-h-[calc(100dvh-24px)] overflow-y-auto shadow-xl border border-gray-200 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 px-4 py-3 bg-[#0F172A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 rounded text-[9px] font-mono font-bold">
                  #0{selectedLandmark.id}
                </span>
                <h4 className="text-xs font-bold truncate">{selectedLandmark.name}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLandmark(null)}
                className="p-1 rounded text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
                <Info size={14} className="text-gray-600 shrink-0" />
                <span>{selectedLandmark.nativeName} ({selectedLandmark.heightOrEra})</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {selectedLandmark.details[currentLang] ||
                  (selectedLandmark.details as Record<string, string>)[lang] ||
                  selectedLandmark.details.EN}
              </p>
              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500">
                <span className="truncate max-w-[280px]"><strong>Source:</strong> {selectedLandmark.sourceName}</span>
                <a
                  href={selectedLandmark.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-gray-900 hover:underline shrink-0"
                >
                  Official Portal <ExternalLink size={10} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
