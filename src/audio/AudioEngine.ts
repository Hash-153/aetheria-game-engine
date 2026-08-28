/**
 * AudioEngine.ts
 * Master audio coordinator and sound mixer.
 */

import { ProceduralSynth } from './ProceduralSynth';
import { SoundPresets } from './SoundPresets';

export class AudioEngine {
  public synth: ProceduralSynth;
  public masterVolume: number = 0.8;
  public sfxVolume: number = 0.8;
  public musicVolume: number = 0.6;
  public isMuted: boolean = false;

  constructor() {
    this.synth = new ProceduralSynth();
  }

  public playSFX(name: string): void {
    if (this.isMuted) return;

    switch (name) {
      case 'laser':
      case 'attack':
        SoundPresets.playLaser(this.synth);
        break;
      case 'explosion':
      case 'bomb':
        SoundPresets.playExplosion(this.synth);
        break;
      case 'jump':
      case 'dodge':
        SoundPresets.playJump(this.synth);
        break;
      case 'hit':
      case 'damage':
        SoundPresets.playHit(this.synth);
        break;
      case 'coin':
      case 'pickup':
        SoundPresets.playCoin(this.synth);
        break;
      case 'spell':
      case 'cast':
        SoundPresets.playSpellcast(this.synth);
        break;
      default:
        SoundPresets.playLaser(this.synth);
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }
}
