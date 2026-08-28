/**
 * BloodMoonWarManager.ts
 * Realm-Wide Blood Moon Celestial Events, Vampire vs Inquisitor Warfare, and Nocturnal Multipliers.
 */

export enum MoonCyclePhase {
  WAXING_CRESCENT = 'WAXING_CRESCENT',
  FULL_MOON = 'FULL_MOON',
  BLOOD_MOON_ECLIPSE = 'BLOOD_MOON_ECLIPSE',
  WANING_GIBBOUS = 'WANING_GIBBOUS'
}

export class BloodMoonWarManager {
  public currentPhase: MoonCyclePhase = MoonCyclePhase.WAXING_CRESCENT;
  public vampireWarScore: number = 0;
  public inquisitorWarScore: number = 0;
  public bloodMoonDurationRemainingSec: number = 0;

  public triggerBloodMoon(durationSec: number = 86400): void {
    this.currentPhase = MoonCyclePhase.BLOOD_MOON_ECLIPSE;
    this.bloodMoonDurationRemainingSec = durationSec;
  }

  public getVampireLifestealMultiplier(): number {
    return this.currentPhase === MoonCyclePhase.BLOOD_MOON_ECLIPSE ? 2.0 : 1.0;
  }

  public getInquisitorHolyDamageMultiplier(): number {
    return this.currentPhase === MoonCyclePhase.BLOOD_MOON_ECLIPSE ? 1.5 : 1.0;
  }

  public recordFactionKill(faction: 'VAMPIRE' | 'INQUISITOR'): void {
    if (faction === 'VAMPIRE') this.vampireWarScore += 25;
    else this.inquisitorWarScore += 25;
  }
}
