/**
 * HiveSwarmRaidManager.ts
 * 20-Player Hive Swarm Extermination Raids, Egg Sac Destruction, and Enrage Phases.
 */

export enum HiveRaidStage {
  STAGE_1_BROOD_CLEARING = 1,
  STAGE_2_ROYAL_GUARDS = 2,
  STAGE_3_QUEEN_ENRAGE = 3
}

export class HiveSwarmRaidManager {
  public raidId: string;
  public stage: HiveRaidStage = HiveRaidStage.STAGE_1_BROOD_CLEARING;
  public eggSacsDestroyed: number = 0;
  public totalEggSacsRequired: number = 25;
  public isQueenDefeated: boolean = false;

  constructor(id: string) {
    this.raidId = id;
  }

  public destroyEggSac(): { advanced: boolean; currentCount: number } {
    if (this.stage !== HiveRaidStage.STAGE_1_BROOD_CLEARING) return { advanced: false, currentCount: this.eggSacsDestroyed };

    this.eggSacsDestroyed++;
    if (this.eggSacsDestroyed >= this.totalEggSacsRequired) {
      this.stage = HiveRaidStage.STAGE_2_ROYAL_GUARDS;
      return { advanced: true, currentCount: this.eggSacsDestroyed };
    }

    return { advanced: false, currentCount: this.eggSacsDestroyed };
  }

  public triggerQueenEnrage(): void {
    this.stage = HiveRaidStage.STAGE_3_QUEEN_ENRAGE;
  }

  public defeatQueen(): void {
    this.isQueenDefeated = true;
  }
}
