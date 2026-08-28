/**
 * GuildBotanicalDerbyManager.ts
 * Realm-Wide Botanical Harvest Derbies, Giant Plant Growth Metrics, and Agricultural Leaderboards.
 */

export interface BotanicalEntry {
  guildId: string;
  guildName: string;
  plantName: string;
  harvestWeightKg: number;
  fertilizerQualityScore: number;
  submittedTimestamp: number;
}

export class GuildBotanicalDerbyManager {
  public derbyName: string = 'Autumn Solstice Grand Pumpkin Extravaganza';
  public isDerbyActive: boolean = false;
  private submissions: BotanicalEntry[] = [];

  public startDerby(): void {
    this.isDerbyActive = true;
    this.submissions = [];
  }

  public submitHarvest(guildId: string, guildName: string, plant: string, weightKg: number, fertilizerScore: number = 90): { rank: number; isTop1: boolean } {
    if (!this.isDerbyActive) return { rank: -1, isTop1: false };

    const entry: BotanicalEntry = {
      guildId,
      guildName,
      plantName: plant,
      harvestWeightKg: weightKg,
      fertilizerQualityScore: fertilizerScore,
      submittedTimestamp: Date.now()
    };

    this.submissions.push(entry);
    this.submissions.sort((a, b) => b.harvestWeightKg - a.harvestWeightKg);

    const rank = this.submissions.findIndex(s => s.guildId === guildId && s.submittedTimestamp === entry.submittedTimestamp) + 1;
    return { rank, isTop1: rank === 1 };
  }

  public getLeaderboard(limit: number = 5): BotanicalEntry[] {
    return this.submissions.slice(0, limit);
  }
}
