/**
 * SoundPresets.ts
 * Procedural SFX generators: Laser, Explosion, Jump, Hit, Coin, Spellcast.
 */

import { ProceduralSynth } from './ProceduralSynth';

export class SoundPresets {
  public static playLaser(synth: ProceduralSynth): void {
    synth.playTone(880, 0.15, 'sawtooth', { attack: 0.01, decay: 0.1, sustain: 0.1, release: 0.05 }, 0.25);
  }

  public static playExplosion(synth: ProceduralSynth): void {
    synth.playNoise(0.6, 0.4);
    synth.playTone(65, 0.4, 'triangle', { attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.2 }, 0.4);
  }

  public static playJump(synth: ProceduralSynth): void {
    synth.playTone(330, 0.15, 'square', { attack: 0.02, decay: 0.08, sustain: 0.4, release: 0.05 }, 0.2);
  }

  public static playHit(synth: ProceduralSynth): void {
    synth.playNoise(0.1, 0.3);
    synth.playTone(120, 0.1, 'sawtooth', { attack: 0.01, decay: 0.05, sustain: 0.2, release: 0.04 }, 0.3);
  }

  public static playCoin(synth: ProceduralSynth): void {
    synth.playTone(987.77, 0.08, 'sine', { attack: 0.01, decay: 0.05, sustain: 0.5, release: 0.05 }, 0.2);
    setTimeout(() => {
      synth.playTone(1318.51, 0.15, 'sine', { attack: 0.01, decay: 0.08, sustain: 0.4, release: 0.08 }, 0.25);
    }, 80);
  }

  public static playSpellcast(synth: ProceduralSynth): void {
    synth.playTone(523.25, 0.3, 'sine', { attack: 0.05, decay: 0.1, sustain: 0.6, release: 0.15 }, 0.3);
    synth.playTone(659.25, 0.3, 'triangle', { attack: 0.08, decay: 0.1, sustain: 0.5, release: 0.15 }, 0.2);
  }
}
