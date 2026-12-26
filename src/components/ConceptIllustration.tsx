import type { IllustrationId } from '../types/game';

interface ConceptIllustrationProps {
  illustrationId: IllustrationId;
  title?: string;
}

/**
 * 12 bespoke luxury editorial SVG illustrations for Science, Tech & AI questions.
 * Compact and crisp so they sit cleanly side-by-side inside the 100dvh question stage.
 */
export function ConceptIllustration({
  illustrationId,
  title,
}: ConceptIllustrationProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b101b] shadow-xl">
      <div className="relative flex h-36 w-full items-center justify-center sm:h-48 lg:h-56 [@media(max-height:540px)]:h-32">
        <svg
          viewBox="0 0 360 210"
          className="h-full w-full"
          role="img"
          aria-label={title || 'صورة تعبيرية للسؤال'}
        >
          <defs>
            <radialGradient id="ci-glow-cyan" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#3ec6b8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0b101b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ci-glow-gold" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0b101b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ci-glow-violet" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#8b7cf6" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#0b101b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ci-sun-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff4cf" />
              <stop offset="45%" stopColor="#f0a83a" />
              <stop offset="100%" stopColor="#d44f2d" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle luxury blueprint grid */}
          <rect width="360" height="210" fill="#0b101b" />
          <g stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1">
            {[60, 120, 180, 240, 300].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="210" />
            ))}
            {[42, 84, 126, 168].map((y) => (
              <line key={y} x1="0" y1={y} x2="360" y2={y} />
            ))}
          </g>

          {/* 1. Neural Network / Transformer Attention */}
          {illustrationId === 'neural_network' && (
            <g>
              <rect width="360" height="210" fill="url(#ci-glow-cyan)" />
              {/* Connections */}
              <g stroke="#3ec6b8" strokeOpacity="0.45" strokeWidth="1.4">
                {[55, 105, 155].map((y1) =>
                  [38, 82, 128, 172].map((y2) => (
                    <line key={`a-${y1}-${y2}`} x1="78" y1={y1} x2="155" y2={y2} />
                  ))
                )}
                {[38, 82, 128, 172].map((y1) =>
                  [65, 105, 145].map((y2) => (
                    <line
                      key={`b-${y1}-${y2}`}
                      x1="155"
                      y1={y1}
                      x2="232"
                      y2={y2}
                      stroke={y1 === 82 && y2 === 105 ? '#d4af37' : '#3ec6b8'}
                      strokeOpacity={y1 === 82 && y2 === 105 ? 0.95 : 0.42}
                      strokeWidth={y1 === 82 && y2 === 105 ? 2.6 : 1.4}
                    />
                  ))
                )}
                {[65, 105, 145].map((y1) =>
                  [105].map((y2) => (
                    <line
                      key={`c-${y1}-${y2}`}
                      x1="232"
                      y1={y1}
                      x2="294"
                      y2={y2}
                      stroke="#d4af37"
                      strokeOpacity="0.8"
                      strokeWidth="2"
                    />
                  ))
                )}
              </g>
              {/* Layer nodes */}
              {[55, 105, 155].map((y) => (
                <circle key={`l1-${y}`} cx="78" cy={y} r="9" fill="#132232" stroke="#3ec6b8" strokeWidth="2.4" />
              ))}
              {[38, 82, 128, 172].map((y, i) => (
                <circle
                  key={`l2-${y}`}
                  cx="155"
                  cy={y}
                  r="10"
                  fill={i === 1 ? '#3ec6b8' : '#132232'}
                  stroke="#f5f2ea"
                  strokeWidth="2"
                />
              ))}
              {[65, 105, 145].map((y, i) => (
                <circle
                  key={`l3-${y}`}
                  cx="232"
                  cy={y}
                  r="10"
                  fill={i === 1 ? '#d4af37' : '#1c2331'}
                  stroke="#d4af37"
                  strokeWidth="2"
                />
              ))}
              <circle cx="294" cy="105" r="16" fill="#d4af37" fillOpacity="0.22" stroke="#d4af37" strokeWidth="2.5" />
              <circle cx="294" cy="105" r="7" fill="#fff4cf" />
            </g>
          )}

          {/* 2. Quantum Qubit Bloch Sphere */}
          {illustrationId === 'quantum_qubit' && (
            <g transform="translate(180,105)">
              <circle r="95" fill="url(#ci-glow-violet)" />
              <circle r="64" fill="#131829" fillOpacity="0.55" stroke="#8b7cf6" strokeWidth="2.2" />
              <ellipse rx="64" ry="20" fill="none" stroke="#3ec6b8" strokeWidth="1.6" strokeDasharray="5 5" />
              <ellipse rx="24" ry="64" fill="none" stroke="#8b7cf6" strokeOpacity="0.55" strokeWidth="1.4" />
              <line x1="0" y1="-78" x2="0" y2="78" stroke="#f5f2ea" strokeOpacity="0.45" strokeWidth="1.4" />
              {/* State vector arrow */}
              <line x1="0" y1="0" x2="42" y2="-40" stroke="#d4af37" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="42" cy="-40" r="6" fill="#fff4cf" stroke="#d4af37" strokeWidth="2" />
              <circle cx="0" cy="0" r="4" fill="#f5f2ea" />
              {/* Poles labels */}
              <text x="0" y="-82" textAnchor="middle" fill="#3ec6b8" fontSize="14" fontFamily="monospace" fontWeight="700">|0⟩</text>
              <text x="0" y="94" textAnchor="middle" fill="#d4af37" fontSize="14" fontFamily="monospace" fontWeight="700">|1⟩</text>
            </g>
          )}

          {/* 3. Turing Machine Tape */}
          {illustrationId === 'turing_machine' && (
            <g>
              <rect width="360" height="210" fill="url(#ci-glow-gold)" />
              {/* Tape ribbon */}
              <rect x="34" y="80" width="292" height="50" rx="6" fill="#171f2e" stroke="#d4af37" strokeWidth="2.2" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i}>
                  <line x1={82 + i * 48} y1="80" x2={82 + i * 48} y2="130" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="1.5" />
                  <text
                    x={58 + i * 48}
                    y="112"
                    textAnchor="middle"
                    fill={i === 2 || i === 3 ? '#fff4cf' : '#9aa6b8'}
                    fontSize="22"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {['1', '0', '1', '1', '0', '1'][i]}
                  </text>
                </g>
              ))}
              {/* Read/Write head */}
              <polygon points="180,76 164,46 196,46" fill="#d4af37" />
              <rect x="148" y="24" width="64" height="24" rx="6" fill="#232c3d" stroke="#d4af37" strokeWidth="2" />
              <circle cx="180" cy="36" r="4" fill="#3ec6b8" />
              {/* Control indicator */}
              <rect x="120" y="148" width="120" height="28" rx="14" fill="#1c2331" stroke="#3ec6b8" strokeOpacity="0.65" strokeWidth="1.5" />
              <text x="180" y="167" textAnchor="middle" fill="#3ec6b8" fontSize="13" fontFamily="monospace" fontWeight="700">STATE: Q1</text>
            </g>
          )}

          {/* 4. James Webb Space Telescope Golden Honeycomb */}
          {illustrationId === 'james_webb' && (
            <g transform="translate(180,104)">
              <rect x="-180" y="-104" width="360" height="210" fill="url(#ci-glow-gold)" />
              {/* Distant stars */}
              {[[-125,-65],[-95,55],[115,-58],[138,48],[-148,12],[85,72],[-58,-75]].map(([x,y], i) => (
                <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 2 : 1.3} fill="#fff4cf" opacity="0.85" />
              ))}
              {/* Hex mirror segments */}
              {[
                [0, -40], [-34, -20], [34, -20],
                [-34, 20], [34, 20], [0, 40],
                [-68, 0], [68, 0], [0, -80],
              ].slice(0, 6).map(([cx, cy], i) => (
                <polygon
                  key={i}
                  transform={`translate(${cx},${cy})`}
                  points="0,-19 16,-9 16,9 0,19 -16,9 -16,-9"
                  fill={i % 2 === 0 ? '#d4af37' : '#e5c352'}
                  stroke="#3b2c0a"
                  strokeWidth="2.5"
                />
              ))}
              {/* Center black instrument hole */}
              <polygon points="0,-18 15,-9 15,9 0,18 -15,9 -15,-9" fill="#0d121d" stroke="#f5f2ea" strokeWidth="1.8" />
              {/* Tripod arms */}
              <line x1="0" y1="0" x2="0" y2="-66" stroke="#c9d2e3" strokeWidth="2.5" />
              <line x1="0" y1="0" x2="-58" y2="56" stroke="#c9d2e3" strokeWidth="2" />
              <line x1="0" y1="0" x2="58" y2="56" stroke="#c9d2e3" strokeWidth="2" />
              <rect x="-12" y="-70" width="24" height="10" rx="3" fill="#f5f2ea" />
            </g>
          )}

          {/* 5. CRISPR DNA Double Helix */}
          {illustrationId === 'crispr_dna' && (
            <g>
              <rect width="360" height="210" fill="url(#ci-glow-cyan)" />
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
                const x = 52 + i * 28;
                const dy = Math.sin(i * 0.72) * 42;
                const highlight = i === 4 || i === 5;
                return (
                  <g key={i}>
                    <line
                      x1={x}
                      y1={105 - dy}
                      x2={x}
                      y2={105 + dy}
                      stroke={highlight ? '#d4af37' : '#5693c9'}
                      strokeWidth={highlight ? 4 : 2.5}
                      strokeOpacity="0.85"
                    />
                    <circle cx={x} cy={105 - dy} r={highlight ? 7 : 5.5} fill={highlight ? '#fff4cf' : '#3ec6b8'} />
                    <circle cx={x} cy={105 + dy} r={highlight ? 7 : 5.5} fill={highlight ? '#d4af37' : '#8b7cf6'} />
                  </g>
                );
              })}
              {/* Edit ring highlight */}
              <circle cx="178" cy="105" r="46" fill="none" stroke="#d4af37" strokeWidth="2" strokeDasharray="6 6" />
            </g>
          )}

          {/* 6. Black Hole Accretion Disk */}
          {illustrationId === 'black_hole' && (
            <g transform="translate(180,105)">
              <circle r="100" fill="url(#ci-sun-core)" opacity="0.45" />
              <ellipse rx="116" ry="26" fill="none" stroke="#f0a83a" strokeWidth="14" opacity="0.6" />
              <ellipse rx="96" ry="20" fill="none" stroke="#fff4cf" strokeWidth="5" opacity="0.85" />
              {/* Top lensed arch */}
              <path d="M-60,-4 A60,52 0 0 1 60,-4" fill="none" stroke="#f5b84f" strokeWidth="8" opacity="0.7" />
              {/* Event horizon */}
              <circle r="44" fill="#030407" stroke="#ffd87d" strokeWidth="2.2" />
            </g>
          )}

          {/* 7. Robotic Hand & AI Spark */}
          {illustrationId === 'robot_hand' && (
            <g>
              <rect width="360" height="210" fill="url(#ci-glow-cyan)" />
              <circle cx="238" cy="72" r="68" fill="url(#ci-glow-gold)" opacity="0.85" />
              {/* Concentric pulse rings around AI spark */}
              <circle cx="238" cy="72" r="30" fill="none" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="238" cy="72" r="46" fill="none" stroke="#3ec6b8" strokeOpacity="0.3" strokeWidth="1" />
              {/* Circuit trace arcs connecting hand to spark */}
              <path d="M188,82 Q210,74 222,74" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
              <path d="M168,66 Q204,54 224,66" fill="none" stroke="#3ec6b8" strokeWidth="1.2" opacity="0.65" />
              {/* Forearm cuff */}
              <path d="M58,210 L102,150 L144,172 L116,210 Z" fill="#111a2b" stroke="#3ec6b8" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="94" y1="166" x2="128" y2="184" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.7" />
              {/* Wrist joint */}
              <circle cx="128" cy="156" r="14" fill="#172338" stroke="#d4af37" strokeWidth="2.4" />
              <circle cx="128" cy="156" r="5" fill="#3ec6b8" />
              {/* Mechanical palm plate */}
              <path d="M116,144 L132,108 L178,104 L182,140 L142,162 Z" fill="#18243a" stroke="#3ec6b8" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M134,122 L166,118" stroke="#d4af37" strokeWidth="1.6" strokeOpacity="0.6" />
              <circle cx="152" cy="134" r="6" fill="#0b101b" stroke="#d4af37" strokeWidth="2" />
              {/* Articulated fingers with glowing joints */}
              {[
                { pts: [[134, 108], [138, 82], [150, 62]] },
                { pts: [[150, 105], [160, 76], [176, 56]] },
                { pts: [[166, 104], [182, 82], [202, 70]] },
                { pts: [[178, 120], [198, 114], [212, 104]] },
              ].map((f, i) => (
                <g key={i}>
                  <polyline
                    points={f.pts.map((p) => p.join(',')).join(' ')}
                    fill="none"
                    stroke="#3ec6b8"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={f.pts.map((p) => p.join(',')).join(' ')}
                    fill="none"
                    stroke="#0b101b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.5"
                  />
                  {f.pts.map(([x, y], j) => (
                    <circle key={j} cx={x} cy={y} r={j === 2 ? 3.5 : 3} fill={j === 2 ? '#fff4cf' : '#d4af37'} />
                  ))}
                </g>
              ))}
              {/* Radiant 4-point AI spark */}
              <path d="M238,42 L245,65 L268,72 L245,79 L238,102 L231,79 L208,72 L231,65 Z" fill="#d4af37" />
              <path d="M238,53 L242,68 L257,72 L242,76 L238,91 L234,76 L219,72 L234,68 Z" fill="#fff4cf" />
              {/* Small floating data nodes */}
              <circle cx="282" cy="48" r="3" fill="#3ec6b8" opacity="0.85" />
              <circle cx="290" cy="98" r="2.5" fill="#d4af37" opacity="0.8" />
              <circle cx="212" cy="36" r="2" fill="#fff4cf" opacity="0.8" />
              <circle cx="268" cy="122" r="2.5" fill="#3ec6b8" opacity="0.7" />
            </g>
          )}

          {/* 8. Silicon Microchip / Transistor Die */}
          {illustrationId === 'chip_transistor' && (
            <g transform="translate(180,105)">
              <rect x="-120" y="-105" width="240" height="210" fill="url(#ci-glow-gold)" />
              {/* Outer pins */}
              {[-40, -20, 0, 20, 40].map((pos) => (
                <g key={pos} stroke="#d4af37" strokeWidth="4" strokeLinecap="round">
                  <line x1={pos} y1="-58" x2={pos} y2="-76" />
                  <line x1={pos} y1="58" x2={pos} y2="76" />
                  <line x1="-58" y1={pos} x2="-76" y2={pos} />
                  <line x1="58" y1={pos} x2="76" y2={pos} />
                </g>
              ))}
              {/* Chip frame */}
              <rect x="-56" y="-56" width="112" height="112" rx="14" fill="#172133" stroke="#d4af37" strokeWidth="3" />
              <rect x="-34" y="-34" width="68" height="68" rx="8" fill="#0d1421" stroke="#3ec6b8" strokeWidth="2.2" />
              {/* Inner cores */}
              <rect x="-22" y="-22" width="18" height="18" rx="3" fill="#3ec6b8" fillOpacity="0.65" />
              <rect x="4" y="-22" width="18" height="18" rx="3" fill="#d4af37" fillOpacity="0.7" />
              <rect x="-22" y="4" width="18" height="18" rx="3" fill="#d4af37" fillOpacity="0.7" />
              <rect x="4" y="4" width="18" height="18" rx="3" fill="#3ec6b8" fillOpacity="0.65" />
            </g>
          )}

          {/* 9. MRI Magnetic Resonance Waves */}
          {illustrationId === 'mri_waves' && (
            <g transform="translate(180,105)">
              <circle r="92" fill="url(#ci-glow-cyan)" />
              {[72, 54, 36].map((r, i) => (
                <circle
                  key={r}
                  r={r}
                  fill="none"
                  stroke={i === 1 ? '#d4af37' : '#3ec6b8'}
                  strokeWidth={3 - i * 0.4}
                  strokeDasharray={i === 0 ? '14 8' : undefined}
                />
              ))}
              {/* Waveform */}
              <path
                d="M-125,0 L-62,0 L-46,-28 L-28,32 L-10,-40 L10,40 L28,-22 L46,16 L62,0 L125,0"
                fill="none"
                stroke="#fff4cf"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* 10. Computer Vision & Facial Mesh */}
          {illustrationId === 'deepfake_vision' && (
            <g transform="translate(180,105)">
              <circle r="96" fill="url(#ci-glow-violet)" />
              {/* Scanner corners */}
              <g stroke="#d4af37" strokeWidth="3.5" fill="none" strokeLinecap="round">
                <path d="M-86,-42 L-86,-66 L-62,-66" />
                <path d="M62,-66 L86,-66 L86,-42" />
                <path d="M-86,42 L-86,66 L-62,66" />
                <path d="M62,66 L86,66 L86,42" />
              </g>
              {/* Eye aperture */}
              <path d="M-64,0 Q0,-46 64,0 Q0,46 -64,0 Z" fill="#131c2e" stroke="#3ec6b8" strokeWidth="2.8" />
              <circle r="20" fill="#8b7cf6" fillOpacity="0.45" stroke="#3ec6b8" strokeWidth="2.5" />
              <circle r="9" fill="#fff4cf" />
              {/* Laser scan line */}
              <line x1="-88" y1="0" x2="88" y2="0" stroke="#d4af37" strokeWidth="1.8" strokeDasharray="4 4" />
            </g>
          )}

          {/* 11. GPS Satellite Trilateration */}
          {illustrationId === 'sat_gps' && (
            <g>
              <rect width="360" height="210" fill="url(#ci-glow-cyan)" />
              {/* Earth arc */}
              <circle cx="180" cy="240" r="115" fill="#12304c" stroke="#3ec6b8" strokeWidth="2.5" />
              {/* Beacon pin on earth */}
              <circle cx="180" cy="126" r="10" fill="#d4af37" />
              <circle cx="180" cy="126" r="18" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="4 4" />
              {/* 3 Satellites + triangulation beams */}
              {[[78, 52], [180, 32], [282, 52]].map(([sx, sy], i) => (
                <g key={i}>
                  <line x1={sx} y1={sy + 10} x2="180" y2="124" stroke="#d4af37" strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="5 5" />
                  <rect x={sx - 8} y={sy - 6} width="16" height="12" rx="2" fill="#f5f2ea" />
                  <rect x={sx - 24} y={sy - 4} width="13" height="8" rx="1" fill="#3ec6b8" />
                  <rect x={sx + 11} y={sy - 4} width="13" height="8" rx="1" fill="#3ec6b8" />
                </g>
              ))}
            </g>
          )}

          {/* 12. Tokamak Nuclear Fusion Reactor */}
          {illustrationId === 'fusion_reactor' && (
            <g transform="translate(180,105)">
              <circle r="100" fill="url(#ci-glow-violet)" />
              <ellipse rx="96" ry="54" fill="none" stroke="#3ec6b8" strokeWidth="16" opacity="0.22" />
              <ellipse rx="96" ry="54" fill="none" stroke="#8b7cf6" strokeWidth="6" />
              <ellipse rx="68" ry="34" fill="none" stroke="#ffcb6b" strokeWidth="8" opacity="0.85" />
              <ellipse rx="68" ry="34" fill="none" stroke="#fff8e0" strokeWidth="2.5" />
              <ellipse rx="36" ry="18" fill="#0b101b" stroke="#d4af37" strokeWidth="2" />
              {/* Magnetic coils */}
              {[-60, 0, 60].map((x) => (
                <line key={x} x1={x} y1="-58" x2={x} y2="58" stroke="#c9d4e8" strokeOpacity="0.3" strokeWidth="3" />
              ))}
            </g>
          )}
        </svg>
      </div>

      {title && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-center text-[11px] font-bold text-[var(--accent)] sm:text-xs [@media(max-height:540px)]:py-1 [@media(max-height:540px)]:text-[10px]">
          {title}
        </div>
      )}
    </div>
  );
}
