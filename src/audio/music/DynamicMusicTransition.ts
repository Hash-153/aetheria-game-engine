/**
 * DynamicMusicTransition.ts
 * Adaptive soundtrack cross-fader transitioning between Ambient, Tension, Combat, and Boss Stems.
 */

export enum MusicStem {
  AMBIENT,
  TENSION,
  COMBAT,
  BOSS
}

export class DynamicMusicTransition {
  public currentStem: MusicStem = MusicStem.AMBIENT;
  public targetStem: MusicStem = MusicStem.AMBIENT;
  public blendFactor: number = 0; // [0, 1]
  public crossfadeSpeed: number = 1.5; // Crossfade in 1.5s

  public setThreatLevel(threat: number): void {
    if (threat > 0.8) this.targetStem = MusicStem.BOSS;
    else if (threat > 0.4) this.targetStem = MusicStem.COMBAT;
    else if (threat > 0.1) this.targetStem = MusicStem.TENSION;
    else this.targetStem = MusicStem.AMBIENT;
  }

  public update(deltaTime: number): void {
    if (this.currentStem !== this.targetStem) {
      this.blendFactor += deltaTime * this.crossfadeSpeed;
      if (this.blendFactor >= 1.0) {
        this.currentStem = this.targetStem;
        this.blendFactor = 0;
      }
    }
  }
}
