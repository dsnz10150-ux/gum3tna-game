import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { AudioClipId, LogoId, VideoSceneId } from '../types/game';
import { soundEngine } from '../utils/audio';

// =====================================================
// 1. Bespoke SVG Logo Challenges (Zero Broken Images!)
// =====================================================
export function LogoClue({ logoId }: { logoId: LogoId }) {
  return (
    <div className="mx-auto flex h-36 w-full max-w-md items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[#f8f6f0] p-4 shadow-inner sm:h-48 sm:p-6 lg:h-56 [@media(max-height:540px)]:h-32 [@media(max-height:540px)]:p-3">
      <svg
        viewBox="0 0 260 140"
        className="h-full w-full"
        role="img"
        aria-label="شعار مطلوب التعرف عليه"
      >
        {logoId === 'olympics' && (
          <g fill="none" strokeWidth="7">
            <circle cx="72" cy="58" r="24" stroke="#0085C7" />
            <circle cx="130" cy="58" r="24" stroke="#111111" />
            <circle cx="188" cy="58" r="24" stroke="#DF0024" />
            <circle cx="101" cy="84" r="24" stroke="#F4C300" />
            <circle cx="159" cy="84" r="24" stroke="#009F3D" />
          </g>
        )}

        {logoId === 'mercedes' && (
          <g transform="translate(130,70)">
            <circle r="48" fill="none" stroke="#1c2026" strokeWidth="6" />
            <circle r="43" fill="none" stroke="#9aa3b2" strokeWidth="1.5" />
            <polygon points="0,-43 7,-6 0,0 -7,-6" fill="#1c2026" />
            <polygon points="0,-43 7,-6 0,0 -7,-6" fill="#1c2026" transform="rotate(120)" />
            <polygon points="0,-43 7,-6 0,0 -7,-6" fill="#1c2026" transform="rotate(240)" />
          </g>
        )}

        {logoId === 'mitsubishi' && (
          <g transform="translate(130,78)" fill="#E60012">
            <polygon points="0,-54 19,-22 0,6 -19,-22" />
            <polygon points="0,6 38,6 56,36 18,36" />
            <polygon points="0,6 -38,6 -56,36 -18,36" />
          </g>
        )}

        {logoId === 'nike' && (
          <path
            d="M54 60 C34 84 42 104 72 98 C98 92 178 62 216 48 C178 72 104 106 66 108 C30 110 22 86 54 60 Z"
            fill="#111111"
          />
        )}

        {logoId === 'apple' && (
          <g transform="translate(130,74)" fill="#161618">
            <path d="M-2 -34 C-2 -47 10 -57 22 -58 C23 -45 12 -33 -2 -34 Z" />
            <path d="M29 -12 C29 -24 38 -31 40 -32 C33 -41 22 -42 18 -42 C9 -42 2 -36 -3 -36 C-8 -36 -16 -42 -24 -42 C-36 -42 -48 -31 -48 -11 C-48 16 -30 48 -17 48 C-11 48 -6 43 0 43 C6 43 10 48 17 48 C29 48 43 22 46 8 C35 4 29 -2 29 -12 Z" />
          </g>
        )}

        {logoId === 'mastercard' && (
          <g transform="translate(130,70)">
            <circle cx="-26" cy="0" r="38" fill="#EB001B" />
            <circle cx="26" cy="0" r="38" fill="#F79E1B" opacity="0.92" />
            <path
              d="M0,-27.5 A38,38 0 0,1 0,27.5 A38,38 0 0,1 0,-27.5 Z"
              fill="#FF5F00"
            />
          </g>
        )}

        {logoId === 'shell' && (
          <g transform="translate(130,72)">
            <path
              d="M0,-44 C32,-44 50,-22 48,8 L34,36 L18,40 L0,44 L-18,40 L-34,36 L-48,8 C-50,-22 -32,-44 0,-44 Z"
              fill="#FBCE07"
              stroke="#DD1D21"
              strokeWidth="7"
            />
            <g stroke="#DD1D21" strokeWidth="4" strokeLinecap="round">
              <line x1="0" y1="36" x2="0" y2="-36" />
              <line x1="-6" y1="34" x2="-22" y2="-30" />
              <line x1="6" y1="34" x2="22" y2="-30" />
              <line x1="-12" y1="30" x2="-38" y2="-10" />
              <line x1="12" y1="30" x2="38" y2="-10" />
            </g>
          </g>
        )}

        {logoId === 'bluetooth' && (
          <g transform="translate(130,70)">
            <rect x="-34" y="-50" width="68" height="100" rx="34" fill="#0082FC" />
            <polyline
              points="-15,-16 16,15 0,30 0,-30 16,-15 -15,16"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {logoId === 'adidas' && (
          <g transform="translate(130,98)" fill="#111111">
            <polygon points="-50,0 -28,0 -38,-22 -60,-22" />
            <polygon points="-14,0 8,0 -11,-44 -33,-44" />
            <polygon points="22,0 44,0 14,-66 -8,-66" />
          </g>
        )}

        {logoId === 'spotify' && (
          <g transform="translate(130,70)">
            <circle r="48" fill="#1DB954" />
            <g fill="none" stroke="#111111" strokeWidth="7" strokeLinecap="round">
              <path d="M-24,-10 Q4,-20 30,-6" />
              <path d="M-20,6 Q4,-2 24,9" strokeWidth="6" />
              <path d="M-16,20 Q3,14 19,22" strokeWidth="5" />
            </g>
          </g>
        )}

        {logoId === 'target' && (
          <g transform="translate(130,70)">
            <circle r="46" fill="#CC0000" />
            <circle r="30" fill="#FFFFFF" />
            <circle r="15" fill="#CC0000" />
          </g>
        )}

        {logoId === 'youtube' && (
          <g transform="translate(130,70)">
            <rect x="-56" y="-38" width="112" height="76" rx="18" fill="#FF0000" />
            <polygon points="-12,-18 22,0 -12,18" fill="#FFFFFF" />
          </g>
        )}
      </svg>
    </div>
  );
}

// =====================================================
// 2. Web Audio Clue Player (Live Equalizer!)
// =====================================================
export function AudioClue({
  clipId,
  title,
}: {
  clipId: AudioClipId;
  title?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(soundEngine.isMuted());

  useEffect(() => {
    return () => {
      soundEngine.stopClip();
    };
  }, []);

  const handlePlay = () => {
    if (playing) {
      soundEngine.stopClip();
      setPlaying(false);
      return;
    }
    setMuted(soundEngine.isMuted());
    setPlaying(true);
    soundEngine.playAudioClue(clipId, () => {
      setPlaying(false);
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 [@media(max-height:540px)]:gap-2 [@media(max-height:540px)]:px-4 [@media(max-height:540px)]:py-3">
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {muted ? (
            <VolumeX className="h-5 w-5 shrink-0 text-[var(--danger)] sm:h-6 sm:w-6" />
          ) : (
            <Volume2 className="h-5 w-5 shrink-0 text-[var(--accent)] sm:h-6 sm:w-6" />
          )}
          <span className="truncate text-sm font-bold text-[var(--text-primary)] sm:text-lg [@media(max-height:540px)]:text-xs">
            {title || 'مقطع صوتي — اضغط للتشغيل'}
          </span>
        </div>
        <button
          type="button"
          onClick={handlePlay}
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent-ink)] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm [@media(max-height:540px)]:px-3 [@media(max-height:540px)]:py-1"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? 'إيقاف' : 'تشغيل'}
        </button>
      </div>

      {/* Live Equalizer Bars */}
      <div
        className="flex h-12 w-full items-end justify-center gap-1 sm:h-16 sm:gap-1.5 [@media(max-height:540px)]:h-10"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }, (_, idx) => {
          const baseHeight = 20 + Math.abs(Math.sin(idx * 0.7)) * 42;
          return (
            <div
              key={idx}
              className={`w-2 rounded-full bg-[var(--accent)] transition-opacity ${
                playing ? 'animate-eq-bar opacity-100' : 'opacity-30'
              }`}
              style={{
                height: `${baseHeight}px`,
                animationDelay: `${(idx % 7) * 90}ms`,
              }}
            />
          );
        })}
      </div>

      {muted && (
        <p className="text-sm font-medium text-[var(--danger)]">
          تنبيه: الصوت مكتوم حالياً — فعّل الصوت من الشريط العلوي لسماع المقطع.
        </p>
      )}
    </div>
  );
}

// =====================================================
// 3. Interactive Canvas Video Clue Player (Animated!)
// =====================================================
export function VideoClue({
  sceneId,
  title,
}: {
  sceneId: VideoSceneId;
  title?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const handleRestart = () => {
    timeRef.current = 0;
    setProgress(0);
    setPlaying(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const loopDuration = 6.0;
    let lastTs = performance.now();

    const drawFrame = (t: number) => {
      const p = (t % loopDuration) / loopDuration;
      ctx.clearRect(0, 0, w, h);

      // Rich night backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#070b14');
      bg.addColorStop(1, '#141e30');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      if (sceneId === 'kingdom_tower') {
        // Stars
        for (let i = 0; i < 36; i += 1) {
          ctx.fillStyle = `rgba(255,244,214,${0.25 + 0.5 * Math.abs(Math.sin(t * 2 + i))})`;
          ctx.fillRect((i * 73) % w, (i * 41) % (h * 0.55), 2, 2);
        }
        // Spotlight sweep
        const beamX = w * 0.2 + p * w * 0.6;
        const beam = ctx.createLinearGradient(beamX, 0, w / 2, h);
        beam.addColorStop(0, 'rgba(212,175,55,0.22)');
        beam.addColorStop(1, 'rgba(212,175,55,0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(beamX - 40, 0);
        ctx.lineTo(beamX + 40, 0);
        ctx.lineTo(w * 0.65, h);
        ctx.lineTo(w * 0.35, h);
        ctx.fill();

        // Tower silhouette with iconic catenary arch
        const cx = w / 2;
        const baseY = h - 18;
        ctx.fillStyle = '#c9d4e8';
        ctx.beginPath();
        ctx.moveTo(cx - 48, baseY);
        ctx.quadraticCurveTo(cx - 44, baseY - 125, cx - 28, baseY - 185);
        ctx.lineTo(cx - 10, baseY - 185);
        ctx.quadraticCurveTo(cx, baseY - 120, cx + 10, baseY - 185);
        ctx.lineTo(cx + 28, baseY - 185);
        ctx.quadraticCurveTo(cx + 44, baseY - 125, cx + 48, baseY);
        ctx.closePath();
        ctx.fill();

        // Skybridge glowing bar
        ctx.fillStyle = '#d4af37';
        ctx.fillRect(cx - 26, baseY - 186, 52, 5);
        // Horizon ground
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, baseY, w, 20);
      } else if (sceneId === 'solar_eclipse') {
        const cx = w / 2;
        const cy = h / 2;
        const moonX = cx - 95 + p * 190;
        const dist = Math.abs(moonX - cx);
        const coronaAlpha = Math.max(0.15, 1 - dist / 65);

        // Darkening sky during totality
        ctx.fillStyle = `rgba(0,0,0,${coronaAlpha * 0.6})`;
        ctx.fillRect(0, 0, w, h);

        // Sun glow
        const glow = ctx.createRadialGradient(cx, cy, 26, cx, cy, 98);
        glow.addColorStop(0, '#ffd873');
        glow.addColorStop(0.5, `rgba(245,158,11,${0.48 * coronaAlpha + 0.15})`);
        glow.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, 98, 0, Math.PI * 2);
        ctx.fill();

        // Sun disk
        ctx.fillStyle = '#ffcb47';
        ctx.beginPath();
        ctx.arc(cx, cy, 38, 0, Math.PI * 2);
        ctx.fill();

        // Moving Moon disk
        ctx.fillStyle = '#06080f';
        ctx.beginPath();
        ctx.arc(moonX, cy, 37, 0, Math.PI * 2);
        ctx.fill();
      } else if (sceneId === 'penalty_kick') {
        // Pitch grass
        ctx.fillStyle = '#113c2a';
        ctx.fillRect(0, h * 0.56, w, h * 0.44);
        // Goal frame
        ctx.strokeStyle = '#f5f2ea';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.68, h * 0.25, 108, 92);
        // Keeper diving right low
        const dive = Math.min(1, p * 1.6);
        ctx.fillStyle = '#e09f3e';
        ctx.fillRect(w * 0.72 + dive * 28, h * 0.51 + dive * 10, 20, 44);
        // Arcing chip ball (Panenka!)
        const bx = w * 0.18 + Math.min(1, p * 1.35) * (w * 0.62);
        const norm = Math.min(1, p * 1.35);
        const by = h * 0.76 - Math.sin(norm * Math.PI) * 112 - norm * 48;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        // Dashed trajectory trail
        ctx.strokeStyle = 'rgba(212,175,55,0.6)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.76);
        ctx.quadraticCurveTo(w * 0.48, h * 0.08, w * 0.8, h * 0.44);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (sceneId === 'pyramids_sun') {
        const sunY = h * 0.65 - Math.sin(p * Math.PI) * 78;
        const sunGrad = ctx.createRadialGradient(w / 2, sunY, 10, w / 2, sunY, 90);
        sunGrad.addColorStop(0, '#ffd166');
        sunGrad.addColorStop(1, 'rgba(217,119,6,0)');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(w / 2, sunY, 90, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8c96b';
        ctx.beginPath();
        ctx.arc(w / 2, sunY, 26, 0, Math.PI * 2);
        ctx.fill();

        const drawPyramid = (x: number, y: number, bw: number, bh: number, c1: string, c2: string) => {
          ctx.fillStyle = c1;
          ctx.beginPath();
          ctx.moveTo(x, y - bh);
          ctx.lineTo(x - bw / 2, y);
          ctx.lineTo(x + bw * 0.1, y);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = c2;
          ctx.beginPath();
          ctx.moveTo(x, y - bh);
          ctx.lineTo(x + bw * 0.1, y);
          ctx.lineTo(x + bw / 2, y);
          ctx.closePath();
          ctx.fill();
        };
        ctx.fillStyle = '#6c4923';
        ctx.fillRect(0, h - 42, w, 42);
        drawPyramid(w * 0.28, h - 38, 120, 82, '#c89b5a', '#7c5829');
        drawPyramid(w * 0.52, h - 34, 165, 114, '#d9ab64', '#86602d');
        drawPyramid(w * 0.77, h - 40, 105, 68, '#b88d50', '#6d4d24');
      } else if (sceneId === 'radar_sonar') {
        const cx = w / 2;
        const cy = h / 2;
        const r = 82;
        ctx.strokeStyle = 'rgba(46, 160, 123, 0.35)';
        ctx.lineWidth = 1.5;
        [0.33, 0.66, 1].forEach((s) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r * s, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(cx - r, cy);
        ctx.lineTo(cx + r, cy);
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx, cy + r);
        ctx.stroke();

        const angle = p * Math.PI * 2;
        ctx.fillStyle = 'rgba(46, 160, 123, 0.26)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, angle - 0.55, angle);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#5eead4';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
        ctx.stroke();

        // Ping target blip
        const blipAngle = 1.1;
        const blipDist = 52;
        const alpha = Math.max(0.15, 1 - ((angle - blipAngle + Math.PI * 2) % (Math.PI * 2)) / 2.5);
        ctx.fillStyle = `rgba(94, 234, 212, ${alpha})`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(blipAngle) * blipDist, cy + Math.sin(blipAngle) * blipDist, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (sceneId === 'chess_checkmate') {
        const size = 28;
        const ox = w / 2 - size * 3;
        const oy = h / 2 - size * 2.5;
        for (let r = 0; r < 5; r += 1) {
          for (let c = 0; c < 6; c += 1) {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#e8dfd0' : '#2a3345';
            ctx.fillRect(ox + c * size, oy + r * size, size, size);
          }
        }
        // Moving L-shape indicator
        const step = p < 0.5 ? p * 2 : 1;
        const kx = ox + (1 + step * 2) * size + size / 2;
        const ky = oy + (3 - step * 1) * size + size / 2;
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ox + size * 1.5, oy + size * 3.5);
        ctx.lineTo(ox + size * 1.5, oy + size * 2.5);
        ctx.lineTo(ox + size * 3.5, oy + size * 2.5);
        ctx.stroke();
        ctx.fillStyle = '#d4af37';
        ctx.beginPath();
        ctx.arc(kx, ky, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#111';
        ctx.font = 'bold 14px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♞', kx, ky + 1);
      } else if (sceneId === 'lighthouse_morse') {
        ctx.fillStyle = '#0a2239';
        ctx.fillRect(0, h - 42, w, 42);
        const beamAlpha = 0.25 + 0.65 * Math.abs(Math.sin(t * 2.2));
        const beamGrad = ctx.createLinearGradient(w * 0.26, h * 0.34, w * 0.92, h * 0.24);
        beamGrad.addColorStop(0, `rgba(255,232,150,${beamAlpha})`);
        beamGrad.addColorStop(1, 'rgba(255,232,150,0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.34);
        ctx.lineTo(w * 0.95, h * 0.14);
        ctx.lineTo(w * 0.95, h * 0.52);
        ctx.closePath();
        ctx.fill();
        // Tower
        ctx.fillStyle = '#e6dfd3';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h - 38);
        ctx.lineTo(w * 0.24, h * 0.35);
        ctx.lineTo(w * 0.28, h * 0.35);
        ctx.lineTo(w * 0.3, h - 38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.34, 8, 0, Math.PI * 2);
        ctx.fill();
      } else if (sceneId === 'hourglass_sand') {
        const cx = w / 2;
        const cy = h / 2;
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 42, cy - 68);
        ctx.lineTo(cx + 42, cy - 68);
        ctx.lineTo(cx + 6, cy);
        ctx.lineTo(cx + 42, cy + 68);
        ctx.lineTo(cx - 42, cy + 68);
        ctx.lineTo(cx - 6, cy);
        ctx.closePath();
        ctx.stroke();
        // Top sand draining
        const topFill = 1 - p;
        ctx.fillStyle = '#e5b97f';
        ctx.beginPath();
        ctx.moveTo(cx - 32 * topFill, cy - 58 * topFill);
        ctx.lineTo(cx + 32 * topFill, cy - 58 * topFill);
        ctx.lineTo(cx, cy - 4);
        ctx.closePath();
        ctx.fill();
        // Stream
        ctx.fillRect(cx - 1.5, cy - 2, 3, 66);
        // Bottom sand pile
        ctx.beginPath();
        ctx.moveTo(cx - 36 * p, cy + 64);
        ctx.lineTo(cx + 36 * p, cy + 64);
        ctx.lineTo(cx, cy + 64 - 50 * p);
        ctx.closePath();
        ctx.fill();
      } else if (sceneId === 'hot_air_balloons') {
        ctx.fillStyle = '#4f3524';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(w * 0.25, h * 0.72);
        ctx.lineTo(w * 0.52, h * 0.85);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.lineTo(w, h * 0.82);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
        const balloons = [
          { x: 0.24, yOff: 0, s: 1.0, c: '#d95f4a' },
          { x: 0.52, yOff: 0.35, s: 1.25, c: '#d4af37' },
          { x: 0.77, yOff: 0.65, s: 0.85, c: '#2f9d7e' },
        ];
        balloons.forEach((b) => {
          const y = h * 0.72 - ((p + b.yOff) % 1) * (h * 0.6);
          const x = w * b.x + Math.sin(t + b.yOff * 6) * 8;
          ctx.fillStyle = b.c;
          ctx.beginPath();
          ctx.arc(x, y, 18 * b.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#2c1f16';
          ctx.fillRect(x - 5 * b.s, y + 23 * b.s, 10 * b.s, 7 * b.s);
          ctx.strokeStyle = 'rgba(255,255,255,0.4)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - 4 * b.s, y + 16 * b.s);
          ctx.lineTo(x - 4 * b.s, y + 23 * b.s);
          ctx.moveTo(x + 4 * b.s, y + 16 * b.s);
          ctx.lineTo(x + 4 * b.s, y + 23 * b.s);
          ctx.stroke();
        });
      } else if (sceneId === 'orbit_satellite') {
        const cx = w / 2;
        const cy = h / 2;
        ctx.fillStyle = '#1d4f8a';
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2d8a64';
        ctx.beginPath();
        ctx.arc(cx - 8, cy - 6, 12, 0, Math.PI * 2);
        ctx.arc(cx + 12, cy + 8, 9, 0, Math.PI * 2);
        ctx.fill();

        const orbits = [
          { rx: 92, ry: 34, phase: 0, rot: -0.25 },
          { rx: 92, ry: 34, phase: 1.5, rot: 0.45 },
          { rx: 92, ry: 34, phase: 3.1, rot: 1.05 },
          { rx: 92, ry: 34, phase: 4.5, rot: -1.1 },
        ];
        orbits.forEach((o) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(o.rot);
          ctx.strokeStyle = 'rgba(212,175,55,0.28)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          const a = p * Math.PI * 2 + o.phase;
          const sx = Math.cos(a) * o.rx;
          const sy = Math.sin(a) * o.ry;
          ctx.fillStyle = '#f5f2ea';
          ctx.beginPath();
          ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
    };

    const tick = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      if (playing) {
        timeRef.current = (timeRef.current + dt) % loopDuration;
        setProgress((timeRef.current / loopDuration) * 100);
      }
      drawFrame(timeRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [sceneId, playing]);

  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#070b14]">
      <canvas
        ref={canvasRef}
        width={480}
        height={210}
        className="block h-36 w-full object-cover sm:h-48 lg:h-56 [@media(max-height:540px)]:h-28"
        data-testid="video-clue-canvas"
      />
      <div className="flex items-center justify-between gap-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 sm:px-4 sm:py-2 [@media(max-height:540px)]:py-1">
        <span className="truncate text-sm font-medium text-[var(--text-secondary)]">
          {title || 'مشهد بصري متحرك'}
        </span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-canvas)]">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            aria-label={playing ? 'إيقاف المقطع' : 'تشغيل المقطع'}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={handleRestart}
            aria-label="إعادة المقطع"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
