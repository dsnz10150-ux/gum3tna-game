import type { FlagId } from '../types/game';

interface FlagClueProps {
  flagId: FlagId;
  label?: string;
}

/**
 * 10 crisp, accurate inline SVG country flags for the classic Seen-Jeem "أعلام ودول" category.
 * Sized cleanly to fit side-by-side inside the zero-scroll 100dvh question stage.
 */
export function FlagClue({ flagId, label }: FlagClueProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b101b] shadow-xl">
      <div className="relative flex h-36 w-full items-center justify-center p-4 sm:h-48 lg:h-56 [@media(max-height:540px)]:h-32 [@media(max-height:540px)]:p-3">
        <svg
          viewBox={flagId === 'switzerland' ? '0 0 220 220' : '0 0 300 180'}
          className="max-h-full max-w-full rounded-lg border border-white/15 shadow-lg"
          role="img"
          aria-label={label || 'علم الدولة'}
        >
          {flagId === 'switzerland' && (
            <g>
              <rect width="220" height="220" fill="#d52b1e" />
              <rect x="88" y="42" width="44" height="136" fill="#ffffff" />
              <rect x="42" y="88" width="136" height="44" fill="#ffffff" />
            </g>
          )}

          {flagId === 'nepal' && (
            <g>
              <rect width="300" height="180" fill="#101828" />
              <g transform="translate(88,12)">
                <polygon
                  points="0,0 112,72 48,72 126,156 0,156"
                  fill="#dc143c"
                  stroke="#003893"
                  strokeWidth="8"
                  strokeLinejoin="miter"
                />
                {/* Upper crescent + small star */}
                <path d="M22,52 A16,16 0 1 0 54,52 A18,12 0 1 1 22,52 Z" fill="#ffffff" />
                <circle cx="38" cy="48" r="6" fill="#ffffff" />
                {/* Lower 12-point sun emblem */}
                <circle cx="42" cy="118" r="16" fill="#ffffff" />
                {Array.from({ length: 12 }, (_, i) => {
                  const angle = (i * Math.PI) / 6;
                  const x = 42 + Math.cos(angle) * 23;
                  const y = 118 + Math.sin(angle) * 23;
                  return (
                    <line
                      key={i}
                      x1="42"
                      y1="118"
                      x2={x}
                      y2={y}
                      stroke="#ffffff"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            </g>
          )}

          {flagId === 'japan' && (
            <g>
              <rect width="300" height="180" fill="#ffffff" />
              <circle cx="150" cy="90" r="52" fill="#bc002d" />
            </g>
          )}

          {flagId === 'finland' && (
            <g>
              <rect width="300" height="180" fill="#ffffff" />
              <rect x="82" y="0" width="44" height="180" fill="#003580" />
              <rect x="0" y="68" width="300" height="44" fill="#003580" />
            </g>
          )}

          {flagId === 'brazil' && (
            <g>
              <rect width="300" height="180" fill="#009c3b" />
              <polygon points="150,20 272,90 150,160 28,90" fill="#ffdf00" />
              <circle cx="150" cy="90" r="38" fill="#002776" />
              <path
                d="M114,82 Q150,68 186,98"
                fill="none"
                stroke="#ffffff"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
          )}

          {flagId === 'canada' && (
            <g>
              <rect width="75" height="180" fill="#d80621" />
              <rect x="75" y="0" width="150" height="180" fill="#ffffff" />
              <rect x="225" y="0" width="75" height="180" fill="#d80621" />
              {/* Stylized maple leaf */}
              <polygon
                transform="translate(150,92)"
                points="0,-48 9,-24 22,-32 18,-10 38,-18 32,-2 44,6 18,16 20,28 3,24 3,48 -3,48 -3,24 -20,28 -18,16 -44,6 -32,-2 -38,-18 -18,-10 -22,-32 -9,-24"
                fill="#d80621"
              />
            </g>
          )}

          {flagId === 'morocco' && (
            <g>
              <rect width="300" height="180" fill="#c1272d" />
              <polygon
                transform="translate(150,92)"
                points="0,-42 25,34 -40,-13 40,-13 -25,34"
                fill="none"
                stroke="#006233"
                strokeWidth="7"
                strokeLinejoin="miter"
              />
            </g>
          )}

          {flagId === 'south_korea' && (
            <g>
              <rect width="300" height="180" fill="#ffffff" />
              {/* Taegeuk */}
              <g transform="translate(150,90) rotate(-32)">
                <path d="M-38,0 A38,38 0 0 1 38,0 A19,19 0 0 1 0,0 A19,19 0 0 0 -38,0 Z" fill="#cd2e3a" />
                <path d="M-38,0 A38,38 0 0 0 38,0 A19,19 0 0 1 0,0 A19,19 0 0 0 -38,0 Z" fill="#0047a0" />
              </g>
              {/* 4 Corner Trigrams */}
              <g stroke="#111111" strokeWidth="5" strokeLinecap="butt">
                <g transform="translate(64,40) rotate(-32)">
                  <line x1="-18" y1="-10" x2="18" y2="-10" />
                  <line x1="-18" y1="0" x2="18" y2="0" />
                  <line x1="-18" y1="10" x2="18" y2="10" />
                </g>
                <g transform="translate(236,40) rotate(32)">
                  <line x1="-18" y1="-10" x2="-3" y2="-10" />
                  <line x1="3" y1="-10" x2="18" y2="-10" />
                  <line x1="-18" y1="0" x2="18" y2="0" />
                  <line x1="-18" y1="10" x2="-3" y2="10" />
                  <line x1="3" y1="10" x2="18" y2="10" />
                </g>
                <g transform="translate(64,140) rotate(32)">
                  <line x1="-18" y1="-10" x2="18" y2="-10" />
                  <line x1="-18" y1="0" x2="-3" y2="0" />
                  <line x1="3" y1="0" x2="18" y2="0" />
                  <line x1="-18" y1="10" x2="18" y2="10" />
                </g>
                <g transform="translate(236,140) rotate(-32)">
                  <line x1="-18" y1="-10" x2="-3" y2="-10" />
                  <line x1="3" y1="-10" x2="18" y2="-10" />
                  <line x1="-18" y1="0" x2="-3" y2="0" />
                  <line x1="3" y1="0" x2="18" y2="0" />
                  <line x1="-18" y1="10" x2="-3" y2="10" />
                  <line x1="3" y1="10" x2="18" y2="10" />
                </g>
              </g>
            </g>
          )}

          {flagId === 'austria' && (
            <g>
              <rect width="300" height="60" fill="#ed2939" />
              <rect y="60" width="300" height="60" fill="#ffffff" />
              <rect y="120" width="300" height="60" fill="#ed2939" />
            </g>
          )}

          {flagId === 'colombia' && (
            <g>
              <rect width="300" height="90" fill="#fcd116" />
              <rect y="90" width="300" height="45" fill="#003893" />
              <rect y="135" width="300" height="45" fill="#ce1126" />
            </g>
          )}
        </svg>
      </div>

      {label && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-center text-[11px] font-bold text-[var(--accent)] sm:text-xs [@media(max-height:540px)]:py-1 [@media(max-height:540px)]:text-[10px]">
          {label}
        </div>
      )}
    </div>
  );
}
