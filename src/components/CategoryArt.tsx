import { useState } from 'react';
import type { CategoryDef } from '../types/game';

interface CategoryArtProps {
  category: CategoryDef;
  className?: string;
}

/**
 * Renders generated editorial photography (with zero-broken-image fallback)
 * or bespoke luxury inline SVG artwork matching the Majlis Gold aesthetic.
 */
export function CategoryArt({ category, className = '' }: CategoryArtProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (category.imagePath && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#10141c] ${className}`}>
        <img
          src={category.imagePath}
          alt={category.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${category.accentColor}38, #0f131b 78%)`,
      }}
    >
      <svg
        viewBox="0 0 240 150"
        className="h-full w-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`g-${category.id}`} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor={category.accentColor} stopOpacity="0.32" />
            <stop offset="100%" stopColor="#090c12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="150" fill={`url(#g-${category.id})`} />
        <g opacity="0.16" stroke={category.accentColor} strokeWidth="0.7" fill="none">
          <circle cx="120" cy="70" r="56" />
          <circle cx="120" cy="70" r="42" strokeDasharray="3 5" />
          <line x1="20" y1="70" x2="220" y2="70" />
          <line x1="120" y1="10" x2="120" y2="130" />
        </g>

        {category.artType === 'football' && (
          <g transform="translate(120,66)">
            <circle r="34" fill="#f5f2ea" stroke={category.accentColor} strokeWidth="2.5" />
            <polygon points="0,-14 13,-4 8,11 -8,11 -13,-4" fill="#121821" />
            <g stroke="#121821" strokeWidth="2.2">
              <line x1="0" y1="-14" x2="0" y2="-33" />
              <line x1="13" y1="-4" x2="31" y2="-11" />
              <line x1="8" y1="11" x2="20" y2="27" />
              <line x1="-8" y1="11" x2="-20" y2="27" />
              <line x1="-13" y1="-4" x2="-31" y2="-11" />
            </g>
            <circle cx="-10" cy="-12" r="24" fill="white" opacity="0.12" />
          </g>
        )}

        {category.artType === 'logos' && (
          <g transform="translate(120,66)">
            <rect x="-46" y="-26" width="38" height="38" rx="9" fill="none" stroke={category.accentColor} strokeWidth="3" transform="rotate(-10)" />
            <circle cx="24" cy="4" r="20" fill="none" stroke="#f5f2ea" strokeWidth="3" opacity="0.9" />
            <polygon points="0,-24 14,2 0,28 -14,2" fill={category.accentColor} opacity="0.92" />
          </g>
        )}

        {category.artType === 'audio' && (
          <g transform="translate(120,68)" fill={category.accentColor}>
            {[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((x, idx) => {
              const heights = [16, 28, 46, 24, 58, 36, 48, 22, 14];
              const h = heights[idx];
              return (
                <rect
                  key={x}
                  x={x - 3}
                  y={-h / 2}
                  width="6"
                  height={h}
                  rx="3"
                  opacity={idx === 4 ? 1 : 0.72}
                />
              );
            })}
          </g>
        )}

        {category.artType === 'video' && (
          <g transform="translate(120,66)">
            <rect x="-46" y="-29" width="92" height="58" rx="8" fill="#0d1119" stroke={category.accentColor} strokeWidth="2.5" />
            <polygon points="-9,-14 18,0 -9,14" fill={category.accentColor} />
            <line x1="-34" y1="21" x2="34" y2="21" stroke="#f5f2ea" strokeOpacity="0.28" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="-34" y1="21" x2="8" y2="21" stroke={category.accentColor} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {category.artType === 'geography' && (
          <g transform="translate(120,66)" fill="none" stroke={category.accentColor} strokeWidth="2.2">
            <circle r="33" />
            <ellipse rx="15" ry="33" />
            <line x1="-33" y1="0" x2="33" y2="0" />
            <path d="M-26,-16 Q0,-6 26,-16" opacity="0.7" />
            <path d="M-26,16 Q0,6 26,16" opacity="0.7" />
            <circle cx="14" cy="-12" r="5" fill="#f5f2ea" stroke="none" />
          </g>
        )}

        {category.artType === 'science' && (
          <g transform="translate(120,66)" fill="none" stroke={category.accentColor} strokeWidth="2.2">
            <ellipse rx="40" ry="15" />
            <ellipse rx="40" ry="15" transform="rotate(60)" />
            <ellipse rx="40" ry="15" transform="rotate(-60)" />
            <circle r="7" fill="#f5f2ea" stroke="none" />
            <circle cx="38" cy="0" r="3.5" fill={category.accentColor} stroke="none" />
          </g>
        )}

        {category.artType === 'proverbs' && (
          <g transform="translate(120,66)">
            <circle r="30" fill="none" stroke={category.accentColor} strokeWidth="2.5" />
            <path
              d="M-10,-8 C-10,-20 12,-20 12,-7 C12,1 0,3 0,11"
              fill="none"
              stroke="#f5f2ea"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="0" cy="20" r="3" fill={category.accentColor} />
          </g>
        )}

        {category.artType === 'cuisine' && (
          <g transform="translate(120,70)" fill="none" stroke={category.accentColor} strokeWidth="2.5">
            <path d="M-36,4 A36,28 0 0 1 36,4 Z" fill={category.accentColor} fillOpacity="0.2" />
            <line x1="-44" y1="6" x2="44" y2="6" stroke="#f5f2ea" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="-28" r="5" fill={category.accentColor} stroke="none" />
            <path d="M-14,-24 Q-10,-36 -14,-42" strokeOpacity="0.6" strokeLinecap="round" />
            <path d="M14,-24 Q18,-36 14,-42" strokeOpacity="0.6" strokeLinecap="round" />
          </g>
        )}

        {category.artType === 'cartoon' && (
          <g transform="translate(120,66)">
            <polygon points="0,-34 9,-11 33,-11 14,5 21,29 0,14 -21,29 -14,5 -33,-11 -9,-11" fill={category.accentColor} fillOpacity="0.26" stroke={category.accentColor} strokeWidth="2.4" strokeLinejoin="round" />
            <circle r="8" fill="#f5f2ea" />
            <circle cx="34" cy="-24" r="3" fill={category.accentColor} />
            <circle cx="-36" cy="18" r="2.5" fill="#f5f2ea" opacity="0.7" />
          </g>
        )}

        {category.artType === 'heritage' && (
          <g transform="translate(120,70)" fill="none" stroke={category.accentColor} strokeWidth="2.5">
            <path d="M-34,24 L-34,-6 L-24,-16 L-14,-6 L-14,24 Z" fill={category.accentColor} fillOpacity="0.18" />
            <path d="M-14,24 L-14,-24 L0,-36 L14,-24 L14,24 Z" fill={category.accentColor} fillOpacity="0.28" />
            <path d="M14,24 L14,-6 L24,-16 L34,-6 L34,24 Z" fill={category.accentColor} fillOpacity="0.18" />
            <path d="M-6,24 L-6,8 A6,6 0 0 1 6,8 L6,24" stroke="#f5f2ea" strokeWidth="2.2" />
            <line x1="-46" y1="24" x2="46" y2="24" stroke="#f5f2ea" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}

        {category.artType === 'numbers' && (
          <g transform="translate(120,68)" fill={category.accentColor}>
            <text x="-28" y="4" textAnchor="middle" fontSize="28" fontWeight="700" fontFamily="monospace">7</text>
            <text x="0" y="-12" textAnchor="middle" fontSize="22" fontWeight="700" fill="#f5f2ea" fontFamily="monospace">×</text>
            <text x="28" y="4" textAnchor="middle" fontSize="28" fontWeight="700" fontFamily="monospace">3</text>
            <line x1="-38" y1="16" x2="38" y2="16" stroke={category.accentColor} strokeWidth="2" strokeOpacity="0.55" />
            <text x="0" y="34" textAnchor="middle" fontSize="18" fontWeight="700" fill="#f5f2ea" fontFamily="monospace">= ?</text>
          </g>
        )}

        {category.artType === 'tech' && (
          <g transform="translate(120,66)" fill="none" stroke={category.accentColor} strokeWidth="2.4">
            <rect x="-22" y="-22" width="44" height="44" rx="8" fill={category.accentColor} fillOpacity="0.16" />
            <rect x="-9" y="-9" width="18" height="18" rx="3" stroke="#f5f2ea" strokeWidth="2" />
            {[-12, 0, 12].map((pos) => (
              <g key={pos} stroke={category.accentColor} strokeWidth="2.2" strokeLinecap="round">
                <line x1={pos} y1="-22" x2={pos} y2="-32" />
                <line x1={pos} y1="22" x2={pos} y2="32" />
                <line x1="-22" y1={pos} x2="-32" y2={pos} />
                <line x1="22" y1={pos} x2="32" y2={pos} />
              </g>
            ))}
          </g>
        )}

        {category.artType === 'ai' && (
          <g transform="translate(120,66)">
            <g stroke={category.accentColor} strokeWidth="1.6" strokeOpacity="0.65">
              <line x1="-36" y1="-20" x2="0" y2="-28" />
              <line x1="-36" y1="-20" x2="0" y2="0" />
              <line x1="-36" y1="20" x2="0" y2="0" />
              <line x1="-36" y1="20" x2="0" y2="28" />
              <line x1="0" y1="-28" x2="36" y2="-16" />
              <line x1="0" y1="0" x2="36" y2="-16" />
              <line x1="0" y1="0" x2="36" y2="16" />
              <line x1="0" y1="28" x2="36" y2="16" />
            </g>
            <circle cx="0" cy="0" r="14" fill={category.accentColor} fillOpacity="0.22" stroke="#f5f2ea" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="5" fill={category.accentColor} />
            <circle cx="-36" cy="-20" r="5" fill="#f5f2ea" />
            <circle cx="-36" cy="20" r="5" fill={category.accentColor} />
            <circle cx="0" cy="-28" r="5" fill={category.accentColor} />
            <circle cx="0" cy="28" r="5" fill="#f5f2ea" />
            <circle cx="36" cy="-16" r="6" fill="#d4af37" />
            <circle cx="36" cy="16" r="5" fill="#f5f2ea" />
          </g>
        )}

        {category.artType === 'language' && (
          <g transform="translate(120,66)">
            <rect x="-38" y="-26" width="76" height="52" rx="10" fill={category.accentColor} fillOpacity="0.16" stroke={category.accentColor} strokeWidth="2.2" />
            <text x="0" y="10" textAnchor="middle" fill="#f5f2ea" fontSize="34" fontWeight="700" fontFamily="serif">ض</text>
            <circle cx="-26" cy="-14" r="3" fill={category.accentColor} />
            <circle cx="26" cy="14" r="3" fill={category.accentColor} />
            <path d="M-24,18 L24,18" stroke={category.accentColor} strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {category.artType === 'general' && (
          <g transform="translate(120,66)">
            <path d="M-22,-22 H16 L24,-14 V26 H-22 Z" fill={category.accentColor} fillOpacity="0.16" stroke={category.accentColor} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="-12" y1="-8" x2="12" y2="-8" stroke="#f5f2ea" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-12" y1="2" x2="14" y2="2" stroke="#f5f2ea" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            <line x1="-12" y1="12" x2="4" y2="12" stroke="#f5f2ea" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
            <circle cx="20" cy="16" r="14" fill="#0f131b" stroke="#d4af37" strokeWidth="2.2" />
            <text x="20" y="22" textAnchor="middle" fill="#d4af37" fontSize="18" fontWeight="700" fontFamily="sans-serif">؟</text>
          </g>
        )}

        {category.artType === 'flags' && (
          <g transform="translate(120,66)">
            <line x1="-30" y1="-34" x2="-30" y2="34" stroke="#f5f2ea" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="-30" cy="-36" r="3.5" fill="#d4af37" />
            <path d="M-28,-30 C-10,-36 10,-22 32,-28 L32,8 C10,14 -10,0 -28,6 Z" fill={category.accentColor} fillOpacity="0.28" stroke={category.accentColor} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M-28,-18 C-10,-24 10,-10 32,-16" fill="none" stroke="#f5f2ea" strokeWidth="2.5" strokeOpacity="0.85" />
            <path d="M-28,-6 C-10,-12 10,2 32,-4" fill="none" stroke="#d4af37" strokeWidth="2.2" strokeOpacity="0.9" />
          </g>
        )}

        {category.artType === 'cars' && (
          <g transform="translate(120,70)" fill="none" stroke={category.accentColor} strokeWidth="2.4" strokeLinejoin="round">
            <path d="M-44,10 L-36,-6 L-18,-20 L20,-20 L38,-6 L46,10 Z" fill={category.accentColor} fillOpacity="0.2" />
            <path d="M-26,-6 L-14,-16 L16,-16 L28,-6 Z" stroke="#f5f2ea" strokeWidth="1.6" strokeOpacity="0.7" />
            <circle cx="-26" cy="12" r="10" fill="#0f131b" stroke="#f5f2ea" strokeWidth="2.6" />
            <circle cx="-26" cy="12" r="3.5" fill={category.accentColor} stroke="none" />
            <circle cx="26" cy="12" r="10" fill="#0f131b" stroke="#f5f2ea" strokeWidth="2.6" />
            <circle cx="26" cy="12" r="3.5" fill={category.accentColor} stroke="none" />
            <line x1="-16" y1="10" x2="16" y2="10" stroke="#f5f2ea" strokeWidth="1.8" strokeOpacity="0.5" />
          </g>
        )}

        {category.artType === 'cinema' && (
          <g transform="translate(120,68)">
            <rect x="-36" y="-14" width="72" height="44" rx="6" fill={category.accentColor} fillOpacity="0.18" stroke={category.accentColor} strokeWidth="2.4" />
            <g transform="rotate(-12,-36,-14)">
              <rect x="-36" y="-28" width="72" height="14" rx="3" fill="#171d2b" stroke={category.accentColor} strokeWidth="2" />
              {[-24, -6, 12, 26].map((x) => (
                <line key={x} x1={x} y1="-28" x2={x - 6} y2="-14" stroke="#f5f2ea" strokeWidth="2.6" strokeOpacity="0.85" />
              ))}
            </g>
            <polygon points="-6,0 10,8 -6,16" fill="#f5f2ea" />
          </g>
        )}

        {category.artType === 'truefalse' && (
          <g transform="translate(120,66)">
            <circle cx="-22" cy="-2" r="22" fill={category.accentColor} fillOpacity="0.22" stroke={category.accentColor} strokeWidth="2.5" />
            <polyline points="-31,-2 -24,6 -12,-10" fill="none" stroke="#f5f2ea" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="22" cy="4" r="22" fill="#e06652" fillOpacity="0.2" stroke="#e06652" strokeWidth="2.5" />
            <line x1="14" y1="-4" x2="30" y2="12" stroke="#f5f2ea" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="30" y1="-4" x2="14" y2="12" stroke="#f5f2ea" strokeWidth="3.4" strokeLinecap="round" />
          </g>
        )}

        {category.artType === 'quotes' && (
          <g transform="translate(120,66)">
            <rect x="-40" y="-28" width="80" height="54" rx="14" fill={category.accentColor} fillOpacity="0.16" stroke={category.accentColor} strokeWidth="2.2" />
            <text x="0" y="14" textAnchor="middle" fill="#f5f2ea" fontSize="54" fontWeight="700" fontFamily="serif">«»</text>
            <circle cx="-28" cy="-16" r="2.5" fill={category.accentColor} />
            <circle cx="28" cy="14" r="2.5" fill={category.accentColor} />
          </g>
        )}

        {category.artType === 'photo' && (
          <g transform="translate(120,66)">
            <polygon points="0,-28 24,0 0,28 -24,0" fill="none" stroke={category.accentColor} strokeWidth="3" />
            <circle r="8" fill={category.accentColor} />
          </g>
        )}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
    </div>
  );
}
