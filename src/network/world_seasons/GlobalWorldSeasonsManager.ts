/**
 * GlobalWorldSeasonsManager.ts
 * Dynamic 4-Season Realm Calendar, Lake Surface Freezing, and Harvest Drop Modifiers.
 */

export enum SeasonType {
  SPRING_THAW = 'SPRING_THAW',
  SUMMER_SOLSTICE = 'SUMMER_SOLSTICE',
  AUTUMN_HARVEST = 'AUTUMN_HARVEST',
  WINTER_BLIZZARD = 'WINTER_BLIZZARD'
}

export class GlobalWorldSeasonsManager {
  public currentSeason: SeasonType = SeasonType.SPRING_THAW;
  public seasonDayCount: number = 1;
  public daysPerSeason: number = 30;

  public advanceDay(): { newSeason: SeasonType; seasonChanged: boolean } {
    this.seasonDayCount++;
    if (this.seasonDayCount > this.daysPerSeason) {
      this.seasonDayCount = 1;
      this.currentSeason = this.getNextSeason();
      return { newSeason: this.currentSeason, seasonChanged: true };
    }
    return { newSeason: this.currentSeason, seasonChanged: false };
  }

  private getNextSeason(): SeasonType {
    switch (this.currentSeason) {
      case SeasonType.SPRING_THAW: return SeasonType.SUMMER_SOLSTICE;
      case SeasonType.SUMMER_SOLSTICE: return SeasonType.AUTUMN_HARVEST;
      case SeasonType.AUTUMN_HARVEST: return SeasonType.WINTER_BLIZZARD;
      case SeasonType.WINTER_BLIZZARD: return SeasonType.SPRING_THAW;
    }
  }

  public isLakeSurfaceFrozen(): boolean {
    return this.currentSeason === SeasonType.WINTER_BLIZZARD;
  }

  public getHarvestYieldMultiplier(): number {
    return this.currentSeason === SeasonType.AUTUMN_HARVEST ? 1.5 : 1.0;
  }
}
