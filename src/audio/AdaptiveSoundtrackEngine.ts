/**
 * AdaptiveSoundtrackEngine.ts
 * Manages multi-stem dynamic adaptive audio layering and combat intensity crossfading.
 */

export type AudioStemLayer = 'ambient' | 'exploration' | 'tension' | 'combat_low' | 'combat_boss';

export interface StemTrack {
  layer: AudioStemLayer;
  currentVolume: number;
  targetVolume: number;
  volumeMin: number;
  volumeMax: number;
  fadeInRate: number;
  fadeOutRate: number;
  isMuted: boolean;
}

export class AdaptiveSoundtrackEngine {
  private stems: Map<AudioStemLayer, StemTrack> = new Map();
  private combatIntensity: number = 0.0; // 0.0 (peaceful) to 1.0 (climax boss combat)
  private masterMusicVolume: number = 1.0;

  constructor() {
    this.initializeDefaultStems();
  }

  private initializeDefaultStems(): void {
    const layers: AudioStemLayer[] = ['ambient', 'exploration', 'tension', 'combat_low', 'combat_boss'];
    for (const layer of layers) {
      this.stems.set(layer, {
        layer,
        currentVolume: layer === 'ambient' ? 1.0 : 0.0,
        targetVolume: layer === 'ambient' ? 1.0 : 0.0,
        volumeMin: 0.0,
        volumeMax: 1.0,
        fadeInRate: 1.5,
        fadeOutRate: 2.0,
        isMuted: false,
      });
    }
  }

  public setCombatIntensity(intensity: number): void {
    this.combatIntensity = Math.max(0.0, Math.min(1.0, intensity));
    this.recalculateTargetVolumes();
  }

  public getCombatIntensity(): number {
    return this.combatIntensity;
  }

  public setMasterMusicVolume(vol: number): void {
    this.masterMusicVolume = Math.max(0.0, Math.min(1.0, vol));
  }

  public getMasterMusicVolume(): number {
    return this.masterMusicVolume;
  }

  public getStem(layer: AudioStemLayer): StemTrack | undefined {
    return this.stems.get(layer);
  }

  private recalculateTargetVolumes(): void {
    const intensity = this.combatIntensity;

    const ambient = this.stems.get('ambient');
    const exploration = this.stems.get('exploration');
    const tension = this.stems.get('tension');
    const combatLow = this.stems.get('combat_low');
    const combatBoss = this.stems.get('combat_boss');

    if (ambient) ambient.targetVolume = 1.0; // Always plays baseline ambient layer

    if (exploration) {
      exploration.targetVolume = intensity < 0.3 ? 1.0 - (intensity / 0.3) * 0.5 : 0.0;
    }

    if (tension) {
      tension.targetVolume = intensity >= 0.2 && intensity < 0.6 ? 1.0 : (intensity >= 0.6 ? 0.4 : 0.0);
    }

    if (combatLow) {
      combatLow.targetVolume = intensity >= 0.4 && intensity < 0.8 ? 1.0 : 0.0;
    }

    if (combatBoss) {
      combatBoss.targetVolume = intensity >= 0.7 ? (intensity - 0.7) / 0.3 : 0.0;
    }
  }

  public update(deltaTime: number): void {
    for (const stem of this.stems.values()) {
      if (stem.isMuted) {
        stem.currentVolume = 0.0;
        continue;
      }

      const target = stem.targetVolume * this.masterMusicVolume;
      if (stem.currentVolume < target) {
        stem.currentVolume = Math.min(target, stem.currentVolume + stem.fadeInRate * deltaTime);
      } else if (stem.currentVolume > target) {
        stem.currentVolume = Math.max(target, stem.currentVolume - stem.fadeOutRate * deltaTime);
      }
    }
  }
}
