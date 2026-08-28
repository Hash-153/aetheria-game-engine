/**
 * ProceduralSynth.ts
 * WebAudio procedural sound synthesizer with ADSR envelopes and multi-waveform oscillators.
 */

export interface ADSREnvelope {
  attack: number;
  decay: number;
  sustain: number; // Volume ratio [0, 1]
  release: number;
}

export class ProceduralSynth {
  private ctx: AudioContext | null = null;

  constructor() {
    if (typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
  }

  public ensureContext(): AudioContext | null {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'sine',
    envelope: ADSREnvelope = { attack: 0.01, decay: 0.1, sustain: 0.5, release: 0.2 },
    volume: number = 0.3
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + envelope.attack);
    gain.gain.linearRampToValueAtTime(volume * envelope.sustain, now + envelope.attack + envelope.decay);
    gain.gain.setValueAtTime(volume * envelope.sustain, now + duration);
    gain.gain.linearRampToValueAtTime(0, now + duration + envelope.release);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + envelope.release);
  }

  public playNoise(duration: number, volume: number = 0.3): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  }
}
