/**
 * FootstepSynth.ts
 * Real-time Procedural Audio Footstep Synthesizer for Stone, Wood, Grass, Water, and Snow.
 */

export enum SurfaceMaterial {
  STONE,
  WOOD,
  GRASS,
  WATER,
  SNOW
}

export class FootstepSynth {
  private ctx: AudioContext | null = null;

  constructor(ctx?: AudioContext) {
    if (ctx) this.ctx = ctx;
  }

  private initCtx(): void {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) this.ctx = new AudioContextClass();
    }
  }

  public playFootstep(material: SurfaceMaterial, volume: number = 0.5): void {
    this.initCtx();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    switch (material) {
      case SurfaceMaterial.STONE:
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(120, t);
        osc.frequency.exponentialRampToValueAtTime(40, t + 0.08);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, t);
        gain.gain.setValueAtTime(volume * 0.8, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);
        osc.start(t);
        osc.stop(t + 0.08);
        break;

      case SurfaceMaterial.GRASS:
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.exponentialRampToValueAtTime(80, t + 0.12);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, t);
        gain.gain.setValueAtTime(volume * 0.4, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
        osc.start(t);
        osc.stop(t + 0.12);
        break;

      default:
        osc.type = 'sine';
        osc.frequency.setValueAtTime(90, t);
        gain.gain.setValueAtTime(volume * 0.5, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
    }
  }
}
