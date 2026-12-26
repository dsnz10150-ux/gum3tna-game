import type { AudioClipId } from '../types/game';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private activeNodes: AudioNode[] = [];
  private activeTimers: number[] = [];

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) this.stopClip();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public stopClip() {
    for (const timer of this.activeTimers) {
      window.clearTimeout(timer);
    }
    this.activeTimers = [];
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore nodes that already stopped
      }
    }
    this.activeNodes = [];
  }

  private tone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14
  ) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);

    const start = ctx.currentTime + startOffset;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
    this.activeNodes.push(osc, gain);
  }

  // ---- UI / Game SFX ----

  public playTileSelect() {
    this.tone(440, 0, 0.1, 'triangle', 0.1);
    this.tone(660, 0.06, 0.18, 'sine', 0.12);
  }

  public playTick(urgent = false) {
    this.tone(urgent ? 920 : 620, 0, 0.06, urgent ? 'square' : 'triangle', urgent ? 0.07 : 0.04);
  }

  public playTimeout() {
    this.tone(240, 0, 0.25, 'sawtooth', 0.1);
    this.tone(185, 0.18, 0.42, 'sawtooth', 0.12);
  }

  public playReveal() {
    this.tone(523.25, 0, 0.22, 'triangle', 0.12);
    this.tone(659.25, 0.09, 0.22, 'triangle', 0.12);
    this.tone(783.99, 0.18, 0.36, 'sine', 0.14);
  }

  public playAward() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.tone(n, i * 0.08, 0.3, 'triangle', 0.14);
    });
  }

  public playLifeline() {
    this.tone(392, 0, 0.14, 'sine', 0.12);
    this.tone(587.33, 0.07, 0.16, 'sine', 0.12);
    this.tone(880, 0.14, 0.28, 'triangle', 0.12);
  }

  public playStealOpen() {
    this.tone(740, 0, 0.11, 'square', 0.06);
    this.tone(880, 0.1, 0.11, 'square', 0.06);
    this.tone(1108.73, 0.2, 0.25, 'triangle', 0.1);
  }

  public playHexCapture() {
    this.tone(493.88, 0, 0.14, 'triangle', 0.12);
    this.tone(739.99, 0.07, 0.24, 'sine', 0.14);
  }

  public playVictory() {
    const melody: Array<[number, number, number]> = [
      [523.25, 0, 0.2],
      [659.25, 0.16, 0.2],
      [783.99, 0.32, 0.2],
      [1046.5, 0.48, 0.5],
      [783.99, 0.85, 0.18],
      [1046.5, 1.02, 0.7],
    ];
    melody.forEach(([f, t, d]) => this.tone(f, t, d, 'triangle', 0.15));
  }

  // ---- Audio Question Clips ----
  public playAudioClue(clipId: AudioClipId, onDone?: () => void): number {
    this.stopClip();
    if (this.muted) {
      if (onDone) {
        const id = window.setTimeout(onDone, 600);
        this.activeTimers.push(id);
      }
      return 600;
    }

    let totalMs = 3000;

    switch (clipId) {
      case 'morse_sos': {
        // ... --- ...
        let t = 0.05;
        const unit = 0.13;
        const beep = (dur: number) => {
          this.tone(800, t, dur, 'sine', 0.16);
          t += dur + unit * 0.75;
        };
        beep(unit); beep(unit); beep(unit);
        t += unit * 1.4;
        beep(unit * 2.8); beep(unit * 2.8); beep(unit * 2.8);
        t += unit * 1.4;
        beep(unit); beep(unit); beep(unit);
        totalMs = Math.ceil((t + 0.2) * 1000);
        break;
      }

      case 'arab_maqam': {
        // Hijaz scale on D: D Eb F# G A Bb C D
        const scale = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33];
        scale.forEach((f, i) => {
          this.tone(f, i * 0.34, 0.38, 'triangle', 0.16);
        });
        // Iconic Hijaz descend back to F# - Eb - D
        this.tone(440.0, 3.0, 0.32, 'triangle', 0.16);
        this.tone(392.0, 3.3, 0.28, 'triangle', 0.16);
        this.tone(369.99, 3.58, 0.36, 'triangle', 0.16);
        this.tone(311.13, 3.92, 0.34, 'triangle', 0.16);
        this.tone(293.66, 4.24, 0.7, 'triangle', 0.18);
        totalMs = 5000;
        break;
      }

      case 'referee_whistle': {
        const ctx = this.getContext();
        if (ctx) {
          const playWhistleBurst = (startOffset: number, dur: number) => {
            const osc = ctx.createOscillator();
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(2820, ctx.currentTime + startOffset);
            lfo.type = 'sine';
            lfo.frequency.setValueAtTime(34, ctx.currentTime + startOffset);
            lfoGain.gain.setValueAtTime(110, ctx.currentTime + startOffset);
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);

            const st = ctx.currentTime + startOffset;
            gain.gain.setValueAtTime(0.0001, st);
            gain.gain.linearRampToValueAtTime(0.14, st + 0.02);
            gain.gain.setValueAtTime(0.12, st + dur - 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, st + dur);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(st);
            lfo.start(st);
            osc.stop(st + dur + 0.02);
            lfo.stop(st + dur + 0.02);
            this.activeNodes.push(osc, lfo, lfoGain, gain);
          };
          playWhistleBurst(0.05, 0.32);
          playWhistleBurst(0.55, 0.3);
          playWhistleBurst(1.05, 1.15);
        }
        totalMs = 2400;
        break;
      }

      case 'fur_elise': {
        // E5 D#5 E5 D#5 E5 B4 D5 C5 A4
        const notes: Array<[number, number, number]> = [
          [659.25, 0.05, 0.22],
          [622.25, 0.28, 0.22],
          [659.25, 0.51, 0.22],
          [622.25, 0.74, 0.22],
          [659.25, 0.97, 0.22],
          [493.88, 1.2, 0.22],
          [587.33, 1.43, 0.22],
          [523.25, 1.66, 0.22],
          [440.0, 1.89, 0.65],
        ];
        notes.forEach(([f, t, d]) => this.tone(f, t, d, 'triangle', 0.16));
        totalMs = 2700;
        break;
      }

      case 'nostalgia_ring': {
        // Classic mobile phone ring melody (Gran Vals motif)
        const notes: Array<[number, number, number]> = [
          [659.25, 0.05, 0.15],
          [587.33, 0.2, 0.15],
          [369.99, 0.36, 0.28],
          [415.3, 0.65, 0.28],
          [554.37, 0.95, 0.15],
          [493.88, 1.1, 0.15],
          [293.66, 1.26, 0.28],
          [329.63, 1.55, 0.28],
          [493.88, 1.85, 0.15],
          [440.0, 2.0, 0.15],
          [277.18, 2.16, 0.28],
          [329.63, 2.45, 0.28],
          [440.0, 2.75, 0.58],
        ];
        notes.forEach(([f, t, d]) => this.tone(f, t, d, 'square', 0.075));
        totalMs = 3500;
        break;
      }

      case 'clock_chime': {
        // Westminster quarters: E4 C4 D4 G3 | G3 D4 E4 C4
        const notes: Array<[number, number, number]> = [
          [329.63, 0.05, 0.65],
          [261.63, 0.65, 0.65],
          [293.66, 1.25, 0.65],
          [196.0, 1.85, 1.1],
          [196.0, 3.05, 0.65],
          [293.66, 3.65, 0.65],
          [329.63, 4.25, 0.65],
          [261.63, 4.85, 1.15],
        ];
        notes.forEach(([f, t, d]) => this.tone(f, t, d, 'sine', 0.18));
        totalMs = 6100;
        break;
      }

      case 'heartbeat': {
        // Lub-dub repeating 3 times
        [0.1, 1.0, 1.9, 2.8].forEach((offset) => {
          this.tone(72, offset, 0.16, 'sine', 0.28);
          this.tone(56, offset + 0.22, 0.14, 'sine', 0.22);
        });
        totalMs = 3600;
        break;
      }

      case 'arcade_jump': {
        // Classic 8-bit coin/jump vibe
        this.tone(987.77, 0.05, 0.09, 'square', 0.09);
        this.tone(1318.51, 0.14, 0.34, 'square', 0.09);
        this.tone(659.25, 0.65, 0.12, 'square', 0.08);
        this.tone(783.99, 0.78, 0.12, 'square', 0.08);
        this.tone(1318.51, 0.91, 0.12, 'square', 0.08);
        this.tone(1046.5, 1.04, 0.12, 'square', 0.08);
        this.tone(1174.66, 1.17, 0.12, 'square', 0.08);
        this.tone(1567.98, 1.3, 0.35, 'square', 0.09);
        totalMs = 1900;
        break;
      }

      case 'royal_fanfare': {
        // Brass-like triad fanfare
        const seq: Array<[number, number, number]> = [
          [392.0, 0.05, 0.22],
          [392.0, 0.28, 0.22],
          [392.0, 0.51, 0.22],
          [523.25, 0.75, 0.6],
          [493.88, 1.38, 0.22],
          [523.25, 1.62, 0.22],
          [659.25, 1.88, 0.9],
        ];
        seq.forEach(([f, t, d]) => {
          this.tone(f, t, d, 'sawtooth', 0.07);
          this.tone(f * 2, t, d, 'triangle', 0.05);
        });
        totalMs = 2900;
        break;
      }

      case 'tension_drone': {
        // Suspense semitone ostinato
        for (let i = 0; i < 6; i += 1) {
          this.tone(110, i * 0.55, 0.52, 'sawtooth', 0.07);
          this.tone(116.54, i * 0.55 + 0.26, 0.42, 'triangle', 0.08);
        }
        this.tone(220, 3.35, 0.9, 'sawtooth', 0.05);
        totalMs = 4300;
        break;
      }
    }

    if (onDone) {
      const id = window.setTimeout(onDone, totalMs);
      this.activeTimers.push(id);
    }
    return totalMs;
  }
}

export const soundEngine = new SoundEngine();
