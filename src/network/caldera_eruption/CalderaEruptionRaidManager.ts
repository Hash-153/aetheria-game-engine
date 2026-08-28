/**
 * CalderaEruptionRaidManager.ts
 * 25-Player Caldera Volcanic Titan Raids, Rising Lava Hazards, and Platform Sinking Mechanics.
 */

export interface ObsidianPlatform {
  platformId: string;
  elevationMeters: number;
  isSunkInLava: boolean;
}

export class CalderaEruptionRaidManager {
  public raidId: string;
  public lavaLevelElevationMeters: number = 0;
  public lavaRiseSpeedMps: number = 0.2;
  public platforms = new Map<string, ObsidianPlatform>();
  public isTitanColossusDefeated: boolean = false;

  constructor(id: string) {
    this.raidId = id;
    this.platforms.set('plat_1', { platformId: 'plat_1', elevationMeters: 5.0, isSunkInLava: false });
    this.platforms.set('plat_2', { platformId: 'plat_2', elevationMeters: 10.0, isSunkInLava: false });
    this.platforms.set('plat_3', { platformId: 'plat_3', elevationMeters: 15.0, isSunkInLava: false });
  }

  public tickLava(deltaTimeSec: number): void {
    this.lavaLevelElevationMeters += this.lavaRiseSpeedMps * deltaTimeSec;

    for (const p of this.platforms.values()) {
      if (this.lavaLevelElevationMeters >= p.elevationMeters) {
        p.isSunkInLava = true;
      }
    }
  }

  public defeatTitanColossus(): void {
    this.isTitanColossusDefeated = true;
  }
}
