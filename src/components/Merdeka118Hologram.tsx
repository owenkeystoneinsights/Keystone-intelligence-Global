import React, { useState } from 'react';

interface Merdeka118HologramProps {
  className?: string;
}

export const Merdeka118Hologram: React.FC<Merdeka118HologramProps> = ({ className = '' }) => {
  const [viewMode, setViewMode] = useState<'holo' | 'wireframe'>('holo');
  const isWireframe = viewMode === 'wireframe';

  return (
    <div
      className={`relative w-full aspect-[3/4] overflow-hidden bg-[#050914] flex items-center justify-center select-none ${className}`}
    >
      {/* Subtle architectural holographic grid backdrop */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 62%, rgba(56, 189, 248, 0.22) 0%, rgba(197, 168, 89, 0.08) 38%, rgba(5, 9, 20, 0.96) 76%)'
        }}
      />

      {/* Fine scanline overlay */}
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(56, 189, 248, 0.35) 0px, rgba(56, 189, 248, 0.35) 1px, transparent 1px, transparent 4px)'
        }}
      />

      {/* Compositor-only vertical hologram scan sweep */}
      <div
        className="absolute inset-x-0 top-0 h-24 pointer-events-none holo-scan-beam"
        style={{
          background:
            'linear-gradient(180deg, rgba(56, 189, 248, 0) 0%, rgba(56, 189, 248, 0.16) 50%, rgba(197, 168, 89, 0.22) 52%, rgba(56, 189, 248, 0) 100%)'
        }}
      />

      {/* VECTORIZED FUTURISTIC MERDEKA 118 HOLOGRAM SVG */}
      <svg
        viewBox="0 0 420 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="Vectorized futuristic hologram of Merdeka 118, Keystone Global Headquarters"
      >
        <defs>
          {/* Holographic facet fills */}
          <linearGradient id="holoLeftFacet" x1="150" y1="160" x2="210" y2="490" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#0EA5E9" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="holoCenterFacet" x1="210" y1="120" x2="210" y2="495" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.38" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="72%" stopColor="#C5A859" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.08" />
          </linearGradient>

          <linearGradient id="holoRightFacet" x1="255" y1="175" x2="210" y2="490" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C5A859" stopOpacity="0.30" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0369A1" stopOpacity="0.05" />
          </linearGradient>

          {/* Upward holographic projection cone */}
          <linearGradient id="emitterBeam" x1="210" y1="518" x2="210" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="40%" stopColor="#C5A859" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          {/* Spire luminous gradient */}
          <linearGradient id="spireStroke" x1="210" y1="32" x2="210" y2="178" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="45%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* Glow filter for vector edges & beacon */}
          <filter id="holoGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="softBeamGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* BACKGROUND ARCHITECTURAL PERSPECTIVE GRID */}
        <g stroke="#38BDF8" strokeOpacity="0.09" strokeWidth="0.75">
          {[96, 152, 208, 264, 320, 376, 432, 488].map((y) => (
            <line key={y} x1="24" y1={y} x2="396" y2={y} />
          ))}
          {[70, 140, 210, 280, 350].map((x) => (
            <line key={x} x1={x} y1="48" x2={x} y2="520" strokeDasharray="2 6" />
          ))}
        </g>

        {/* RIGHT-EDGE ALTITUDE SCALE */}
        <g className="font-mono tabular-nums" fill="#94A3B8" fontSize="8.5" textAnchor="end">
          <line x1="378" y1="44" x2="378" y2="492" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="0.75" />
          {[
            { y: 44, label: '678.9m' },
            { y: 174, label: '518.0m' },
            { y: 298, label: '340.0m' },
            { y: 406, label: '145.0m' },
            { y: 492, label: '0.0m' }
          ].map((tick) => (
            <g key={tick.label}>
              <line x1="372" y1={tick.y} x2="381" y2={tick.y} stroke="#C5A859" strokeOpacity="0.65" strokeWidth="0.9" />
              <text x="368" y={tick.y + 3} fill={tick.y === 44 ? '#FDE68A' : '#94A3B8'}>
                {tick.label}
              </text>
            </g>
          ))}
        </g>

        {/* VOLUMETRIC PROJECTION CONE FROM EMITTER */}
        <polygon
          points="106,506 164,195 256,195 314,506"
          fill="url(#emitterBeam)"
          opacity={isWireframe ? 0.2 : 0.85}
        />

        {/* HOLOGRAPHIC PROJECTION EMITTER PLATFORM (BASE) */}
        <g>
          <ellipse cx="210" cy="502" rx="146" ry="26" stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />
          <ellipse cx="210" cy="502" rx="112" ry="19" stroke="#C5A859" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="210" cy="502" rx="76" ry="12.5" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.2" filter="url(#holoGlow)" />
          <ellipse cx="210" cy="502" rx="44" ry="7" fill="#38BDF8" fillOpacity="0.14" stroke="#E0F2FE" strokeOpacity="0.55" strokeWidth="0.8" />
          {/* Radial emitter spokes */}
          <line x1="64" y1="502" x2="356" y2="502" stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="0.75" />
          <line x1="126" y1="484" x2="294" y2="520" stroke="#C5A859" strokeOpacity="0.22" strokeWidth="0.75" />
          <line x1="294" y1="484" x2="126" y2="520" stroke="#C5A859" strokeOpacity="0.22" strokeWidth="0.75" />
        </g>

        {/* MERDEKA 118 PODIUM BASE */}
        <g>
          <polygon
            points="132,494 150,466 270,466 288,494 210,506"
            fill={isWireframe ? 'none' : 'url(#holoLeftFacet)'}
            stroke="#38BDF8"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <polyline
            points="150,466 210,478 270,466"
            stroke="#C5A859"
            strokeOpacity="0.75"
            strokeWidth="0.9"
          />
        </g>

        {/* MERDEKA 118 MAIN FACETED TOWER VOLUMES */}
        <g>
          {/* Left sculpted facet wing */}
          <polygon
            points="156,472 164,344 176,226 196,176 208,162 208,494"
            fill={isWireframe ? 'none' : 'url(#holoLeftFacet)'}
            stroke="#38BDF8"
            strokeOpacity="0.82"
            strokeWidth="1.15"
          />

          {/* Central luminous crystalline spine */}
          <polygon
            points="196,176 210,146 226,172 246,246 254,358 242,482 208,494 174,478 184,346"
            fill={isWireframe ? 'none' : 'url(#holoCenterFacet)'}
            stroke="#7DD3FC"
            strokeOpacity="0.9"
            strokeWidth="1.2"
          />

          {/* Right asymmetric stepped shoulder / cantilever facet */}
          <polygon
            points="210,146 236,184 260,248 264,364 268,472 208,494 226,356 222,228"
            fill={isWireframe ? 'none' : 'url(#holoRightFacet)'}
            stroke="#C5A859"
            strokeOpacity="0.85"
            strokeWidth="1.15"
          />

          {/* Upper angled crown prism (signature Fender Katsalidis asymmetric crest) */}
          <polygon
            points="196,176 210,146 226,172 210,206"
            fill={isWireframe ? 'none' : '#38BDF8'}
            fillOpacity={isWireframe ? 0 : 0.24}
            stroke="#E0F2FE"
            strokeWidth="1.1"
            filter="url(#holoGlow)"
          />
          <polygon
            points="210,146 236,184 222,216 210,206"
            fill={isWireframe ? 'none' : '#C5A859'}
            fillOpacity={isWireframe ? 0 : 0.22}
            stroke="#FDE68A"
            strokeOpacity="0.85"
            strokeWidth="1"
          />
        </g>

        {/* SONGKET-INSPIRED TRIANGULAR DIAMOND FACET LATTICE */}
        <g stroke="#7DD3FC" strokeOpacity="0.58" strokeWidth="0.72">
          {/* Tier 1 (Upper Crown) */}
          <polyline points="176,226 210,206 246,246" />
          <polyline points="176,226 210,256 260,248" />
          <line x1="196" y1="176" x2="222" y2="228" />
          <line x1="226" y1="172" x2="188" y2="238" />

          {/* Tier 2 (Upper Mid) */}
          <polyline points="170,286 210,256 260,296" />
          <polyline points="170,286 210,316 260,296" />
          <line x1="176" y1="226" x2="210" y2="316" strokeOpacity="0.4" />
          <line x1="260" y1="248" x2="210" y2="316" strokeOpacity="0.4" />

          {/* Tier 3 (Mid Tower) */}
          <polyline points="164,344 210,316 264,354" />
          <polyline points="164,344 210,376 264,354" />
          <line x1="184" y1="346" x2="226" y2="356" stroke="#C5A859" strokeOpacity="0.65" />

          {/* Tier 4 (Lower Mid — Level 21 & 22 HQ Zone) */}
          <polyline points="160,406 210,376 266,412" />
          <polyline points="160,406 210,438 266,412" />
          <line x1="160" y1="406" x2="266" y2="412" stroke="#FDE68A" strokeOpacity="0.72" strokeWidth="0.95" />

          {/* Tier 5 (Lower Base) */}
          <polyline points="156,472 210,438 268,472" />
          <line x1="210" y1="146" x2="208" y2="494" stroke="#E0F2FE" strokeOpacity="0.6" strokeWidth="0.9" />
        </g>

        {/* INTERNAL STRUCTURAL HORIZONTAL FLOOR RINGS */}
        <g stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="0.6">
          {[212, 238, 268, 300, 330, 362, 392, 424, 454].map((y, idx) => {
            const halfW = 24 + idx * 3.6;
            return <line key={y} x1={210 - halfW} y1={y} x2={210 + halfW} y2={y} />;
          })}
        </g>

        {/* KEYSTONE GLOBAL HQ LEVEL 21–22 HIGHLIGHTED BAND & CALLOUT */}
        <g>
          <polygon
            points="160,406 210,418 266,412 266,422 210,428 160,416"
            fill="#C5A859"
            fillOpacity="0.28"
            stroke="#FDE68A"
            strokeWidth="0.9"
            filter="url(#holoGlow)"
          />
          {/* Vector leader line to left */}
          <polyline
            points="160,411 124,411 108,395 40,395"
            stroke="#FDE68A"
            strokeOpacity="0.88"
            strokeWidth="0.9"
          />
          <circle cx="160" cy="411" r="2.8" fill="#FDE68A" filter="url(#holoGlow)" />
          <text x="40" y="388" fill="#FDE68A" fontSize="8.5" className="font-mono font-semibold" letterSpacing="0.08em">
            L21–22 · GLOBAL HQ
          </text>
          <text x="40" y="407" fill="#94A3B8" fontSize="7.5" className="font-mono tabular-nums">
            3.1413°N 101.6974°E
          </text>
        </g>

        {/* SIGNATURE 160M SOARING SPIRE */}
        <g filter="url(#holoGlow)">
          {/* Outer holographic spire halo */}
          <line x1="210" y1="36" x2="210" y2="148" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="4" />
          {/* Tapered vector spire */}
          <polygon points="208,148 210,36 212,148" fill="url(#spireStroke)" />
          {/* Spire telemetry collars */}
          <line x1="204" y1="126" x2="216" y2="126" stroke="#FDE68A" strokeWidth="1" />
          <line x1="206" y1="98" x2="214" y2="98" stroke="#7DD3FC" strokeWidth="0.9" />
          <line x1="207.5" y1="70" x2="212.5" y2="70" stroke="#7DD3FC" strokeWidth="0.8" />
        </g>

        {/* PULSING APEX BEACON */}
        <g className="holo-beacon" style={{ transformOrigin: '210px 36px' }}>
          <circle cx="210" cy="36" r="11" fill="#38BDF8" fillOpacity="0.16" filter="url(#softBeamGlow)" />
          <circle cx="210" cy="36" r="5" fill="#FDE68A" fillOpacity="0.35" />
          <circle cx="210" cy="36" r="2.2" fill="#FFFFFF" />
        </g>

        {/* LUMINOUS ARCHITECTURAL VERTEX NODES */}
        <g fill="#E0F2FE" filter="url(#holoGlow)">
          {[
            [210, 146],
            [196, 176],
            [226, 172],
            [236, 184],
            [176, 226],
            [260, 248],
            [164, 344],
            [264, 354],
            [210, 316],
            [210, 438]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 0 ? 2.4 : 1.7} fill={idx % 3 === 0 ? '#FDE68A' : '#E0F2FE'} />
          ))}
        </g>

        {/* BOTTOM-LEFT ARCHITECTURAL SPEC OVERLAY */}
        <g className="font-mono tabular-nums">
          <text x="26" y="534" fill="#7DD3FC" fontSize="8.5" letterSpacing="0.14em">
            MERDEKA 118 · 118 STOREYS
          </text>
          <text x="26" y="546" fill="#94A3B8" fontSize="7.5" letterSpacing="0.08em">
            VECTOR HOLOGRAM · KUALA LUMPUR
          </text>
        </g>
      </svg>

      {/* TOP-LEFT QUIET TITLE INDICATOR */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 text-[10px] font-mono tracking-wider text-sky-200/90">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>Merdeka 118 · Global HQ</span>
      </div>

      {/* TOP-RIGHT INTERACTIVE HOLOGRAM MODE SWITCH */}
      <div className="absolute top-2.5 right-2.5 z-20 flex items-center bg-[#070D1D]/85 backdrop-blur-xs border border-sky-400/25 rounded-md p-0.5 text-[10px] font-mono">
        <button
          type="button"
          onClick={() => setViewMode('holo')}
          className={`px-2 py-0.5 rounded-xs transition-colors cursor-pointer ${
            !isWireframe ? 'bg-sky-400/20 text-sky-100' : 'text-slate-400 hover:text-sky-200'
          }`}
        >
          Holo
        </button>
        <button
          type="button"
          onClick={() => setViewMode('wireframe')}
          className={`px-2 py-0.5 rounded-xs transition-colors cursor-pointer ${
            isWireframe ? 'bg-amber-400/20 text-amber-200' : 'text-slate-400 hover:text-amber-200'
          }`}
        >
          Mesh
        </button>
      </div>
    </div>
  );
};
