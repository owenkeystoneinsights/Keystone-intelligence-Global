import React from 'react';

interface KeystoneLogoProps {
  className?: string;
  variant?: 'full' | 'compact' | 'icon-only';
  height?: number | string;
}

export const KeystoneLogo: React.FC<KeystoneLogoProps> = ({
  className = '',
  variant = 'compact',
  height = 44,
}) => {
  // Official Vectorized "OK" Monogram & Badminton Shuttlecock Emblem
  const renderEmblem = (size: number | string = 44) => {
    const widthStyle = typeof size === 'number' ? (size * 615) / 415 : 'auto';

    return (
      <svg
        viewBox="210 155 615 415"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
        style={{ height: size, width: widthStyle }}
        aria-label="Keystone Insights Official Emblem"
      >
        {/* OK monogram */}
        <path
          d="M 526.82 324.70 A 145 145 0 1 1 470.30 268.18"
          fill="none"
          stroke="#111E3A"
          strokeWidth="34"
          strokeLinecap="butt"
        />

        {/* K */}
        <path
          d="M 795 260 L 610 395 L 795 545"
          fill="none"
          stroke="#111E3A"
          strokeWidth="44"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          strokeMiterlimit="10"
        />

        {/* Shuttlecock */}
        <g id="shuttlecock">
          {/* feathers */}
          <g fill="#111E3A" stroke="#111E3A" strokeWidth="2" strokeLinejoin="round">
            {/* feather 1 (topmost) */}
            <path d="M 540 275 C 565 240, 590 200, 610 165 L 620 170 C 600 210, 575 250, 552 282 Z" />
            {/* feather 2 */}
            <path d="M 552 283 C 580 255, 610 220, 638 190 L 646 200 C 620 232, 590 265, 562 290 Z" />
            {/* feather 3 */}
            <path d="M 560 292 C 590 270, 625 245, 658 225 L 662 238 C 632 260, 598 282, 568 300 Z" />
            {/* feather 4 */}
            <path d="M 566 302 C 595 290, 630 275, 662 265 L 662 278 C 632 290, 598 303, 572 312 Z" />
          </g>

          {/* feather stems */}
          <g stroke="white" strokeWidth="1.5" opacity="0.9">
            <line x1="542" y1="278" x2="612" y2="172" />
            <line x1="553" y1="285" x2="640" y2="197" />
            <line x1="561" y1="294" x2="658" y2="232" />
            <line x1="567" y1="304" x2="660" y2="272" />
          </g>

          {/* cork */}
          <g transform="translate(522 290) rotate(-45)">
            <rect x="-22" y="-28" width="44" height="56" rx="18" fill="#111E3A" />
            <rect x="-22" y="-28" width="44" height="14" rx="7" fill="#2F7ED2" />
          </g>
        </g>
      </svg>
    );
  };

  if (variant === 'icon-only') {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        {renderEmblem(height)}
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <svg
          viewBox="0 0 1080 1080"
          className="w-full h-auto max-w-[280px]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* OK monogram */}
          <path
            d="M 526.82 324.70 A 145 145 0 1 1 470.30 268.18"
            fill="none"
            stroke="#111E3A"
            strokeWidth="34"
            strokeLinecap="butt"
          />
          {/* K */}
          <path
            d="M 795 260 L 610 395 L 795 545"
            fill="none"
            stroke="#111E3A"
            strokeWidth="44"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            strokeMiterlimit="10"
          />

          {/* Shuttlecock */}
          <g>
            {/* feathers */}
            <g fill="#111E3A" stroke="#111E3A" strokeWidth="2" strokeLinejoin="round">
              <path d="M 540 275 C 565 240, 590 200, 610 165 L 620 170 C 600 210, 575 250, 552 282 Z" />
              <path d="M 552 283 C 580 255, 610 220, 638 190 L 646 200 C 620 232, 590 265, 562 290 Z" />
              <path d="M 560 292 C 590 270, 625 245, 658 225 L 662 238 C 632 260, 598 282, 568 300 Z" />
              <path d="M 566 302 C 595 290, 630 275, 662 265 L 662 278 C 632 290, 598 303, 572 312 Z" />
            </g>
            {/* feather stems */}
            <g stroke="white" strokeWidth="1.5" opacity="0.9">
              <line x1="542" y1="278" x2="612" y2="172" />
              <line x1="553" y1="285" x2="640" y2="197" />
              <line x1="561" y1="294" x2="658" y2="232" />
              <line x1="567" y1="304" x2="660" y2="272" />
            </g>
            {/* cork */}
            <g transform="translate(522 290) rotate(-45)">
              <rect x="-22" y="-28" width="44" height="56" rx="18" fill="#111E3A" />
              <rect x="-22" y="-28" width="44" height="14" rx="7" fill="#2F7ED2" />
            </g>
          </g>

          {/* KEYSTONE */}
          <text
            x="540"
            y="710"
            textAnchor="middle"
            fontFamily="Inter, Helvetica, Arial, sans-serif"
            fontWeight="500"
            fontSize="118"
            letterSpacing="22"
            fill="#111E3A"
          >
            KEYSTONE
          </text>

          {/* lines + INSIGHTS.ORG */}
          <line x1="105" y1="785" x2="280" y2="785" stroke="#2F7ED2" strokeWidth="2.5" />
          <line x1="800" y1="785" x2="975" y2="785" stroke="#2F7ED2" strokeWidth="2.5" />
          <text
            x="540"
            y="802"
            textAnchor="middle"
            fontFamily="Inter, Helvetica, Arial, sans-serif"
            fontWeight="500"
            fontSize="54"
            letterSpacing="14"
            fill="#2F7ED2"
          >
            INSIGHTS.ORG
          </text>

          {/* tagline */}
          <text
            x="540"
            y="880"
            textAnchor="middle"
            fontFamily="Inter, Helvetica, Arial, sans-serif"
            fontWeight="400"
            fontSize="30"
            letterSpacing="5.5"
            fill="#111E3A"
          >
            INSIGHTS
            <tspan fill="#2F7ED2" dx="12" dy="0">
              •
            </tspan>
            <tspan dx="12" dy="0" fill="#111E3A">
              INTELLIGENCE
            </tspan>
            <tspan fill="#2F7ED2" dx="12" dy="0">
              •
            </tspan>
            <tspan dx="12" dy="0" fill="#111E3A">
              IMPACT
            </tspan>
          </text>
        </svg>
      </div>
    );
  }

  // Default: Compact lockup (top-left navbar)
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {renderEmblem(typeof height === 'number' ? height : 40)}

      <div className="flex flex-col leading-none">
        <span className="font-serif text-sm sm:text-base lg:text-[17px] font-semibold tracking-tight text-[#111E3A] leading-tight whitespace-nowrap">
          Keystone Intelligence Global
        </span>
        <span className="font-mono tabular-nums text-[9px] sm:text-[9.5px] text-[var(--ink-secondary)] tracking-wide mt-0.5 whitespace-nowrap">
          202603209774 (PG0591671-U)
        </span>
        <div
          className="grid grid-cols-3 gap-x-2.5 sm:gap-x-3 mt-1 pt-1 border-t border-[var(--border-muted)]/70"
          aria-label="Headquarters coordinates"
        >
          <div className="flex flex-col">
            <span className="text-[7px] font-mono uppercase tracking-widest text-[var(--accent-taupe)] leading-none">
              LAT
            </span>
            <span className="text-[8.5px] font-mono tabular-nums text-[var(--ink-primary)] font-medium leading-tight mt-0.5 whitespace-nowrap">
              3.1413° N
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[7px] font-mono uppercase tracking-widest text-[var(--accent-taupe)] leading-none">
              LNG
            </span>
            <span className="text-[8.5px] font-mono tabular-nums text-[var(--ink-primary)] font-medium leading-tight mt-0.5 whitespace-nowrap">
              101.6974° E
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[7px] font-mono uppercase tracking-widest text-[var(--accent-taupe)] leading-none">
              ELEV
            </span>
            <span className="text-[8.5px] font-mono tabular-nums text-[var(--ink-primary)] font-medium leading-tight mt-0.5 whitespace-nowrap">
              678.9m
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
