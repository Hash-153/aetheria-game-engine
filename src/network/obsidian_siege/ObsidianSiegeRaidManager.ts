/**
 * ObsidianSiegeRaidManager.ts
 * 25-Player Cooperative Obsidian Colossus Siege, Molten Glass Cannons, and Armor Thermal Quenching.
 */

export enum ColossusArmorState {
  STATE_1_VITREOUS_MANTLE = 1,
  STATE_2_THERMAL_FRACTURED = 2,
  STATE_3_EXPOSED_OBSIDIAN_CORE = 3
}

export class ObsidianSiegeRaidManager {
  public raidId: string;
  public state: ColossusArmorState = ColossusArmorState.STATE_1_VITREOUS_MANTLE;
  public bossHealth: number = 35000;
  public isQuenchWaterReady: boolean = false;
  public isColossusShattered: boolean = false;

  constructor(id: string) {
    this.raidId = id;
  }

  public fireGlassCannonBattery(damage: number = 5000): { remainingHp: number; state: ColossusArmorState } {
    this.bossHealth = Math.max(0, this.bossHealth - damage);

    if (this.bossHealth <= 20000 && this.state === ColossusArmorState.STATE_1_VITREOUS_MANTLE) {
      this.state = ColossusArmorState.STATE_2_THERMAL_FRACTURED;
    } else if (this.bossHealth <= 10000 && this.state === ColossusArmorState.STATE_2_THERMAL_FRACTURED) {
      this.state = ColossusArmorState.STATE_3_EXPOSED_OBSIDIAN_CORE;
    }

    if (this.bossHealth === 0) {
      this.isColossusShattered = true;
    }

    return { remainingHp: this.bossHealth, state: this.state };
  }

  public triggerThermalQuenchWater(): void {
    this.isQuenchWaterReady = true;
  }
}
