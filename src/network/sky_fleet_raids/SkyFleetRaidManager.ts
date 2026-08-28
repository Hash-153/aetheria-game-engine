/**
 * SkyFleetRaidManager.ts
 * 25-Player Dreadnought Airship Assault Raids, Grappling Hook Boarding, and Engine Core Sabotage.
 */

export enum SkyFleetRaidPhase {
  PHASE_1_NAVAL_BROADSIDE = 1,
  PHASE_2_GRAPPLE_BOARDING = 2,
  PHASE_3_ENGINE_CORE_MELTDOWN = 3
}

export class SkyFleetRaidManager {
  public raidId: string;
  public phase: SkyFleetRaidPhase = SkyFleetRaidPhase.PHASE_1_NAVAL_BROADSIDE;
  public hullArmorIntegrityPercent: number = 100;
  public engineCoreTemperatureKelvin: number = 600;
  public isDreadnoughtDestroyed: boolean = false;

  constructor(id: string) {
    this.raidId = id;
  }

  public fireBroadsideCannon(damagePercent: number = 25): { currentHull: number; phaseAdvanced: boolean } {
    if (this.phase !== SkyFleetRaidPhase.PHASE_1_NAVAL_BROADSIDE) return { currentHull: this.hullArmorIntegrityPercent, phaseAdvanced: false };

    this.hullArmorIntegrityPercent = Math.max(0, this.hullArmorIntegrityPercent - damagePercent);
    if (this.hullArmorIntegrityPercent <= 0) {
      this.phase = SkyFleetRaidPhase.PHASE_2_GRAPPLE_BOARDING;
      return { currentHull: 0, phaseAdvanced: true };
    }

    return { currentHull: this.hullArmorIntegrityPercent, phaseAdvanced: false };
  }

  public completeBoarding(): void {
    this.phase = SkyFleetRaidPhase.PHASE_3_ENGINE_CORE_MELTDOWN;
  }

  public sabotageEngineCore(): void {
    this.isDreadnoughtDestroyed = true;
  }
}
