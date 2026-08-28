/**
 * GeodeRushEventManager.ts
 * Realm-Wide Geode Rush World Events, Gem Harvest Submissions, and Lapidary Leaderboards.
 */

export interface GuildGemContribution {
  guildId: string;
  guildName: string;
  facetedCaratsTotal: number;
  unlockedGemTier: number;
}

export class GeodeRushEventManager {
  public eventName: string = 'The Grand Subterranean Geode Rush';
  public isEventActive: boolean = false;
  public eventTimeRemainingSec: number = 3600;
  public contributions = new Map<string, GuildGemContribution>();

  public startGeodeRush(): void {
    this.isEventActive = true;
    this.eventTimeRemainingSec = 3600;
  }

  public submitFacetedGems(guildId: string, guildName: string, carats: number): { newTier: number; totalCarats: number } {
    if (!this.isEventActive) return { newTier: 0, totalCarats: 0 };

    let entry = this.contributions.get(guildId);
    if (!entry) {
      entry = { guildId, guildName, facetedCaratsTotal: 0, unlockedGemTier: 0 };
      this.contributions.set(guildId, entry);
    }

    entry.facetedCaratsTotal += carats;
    entry.unlockedGemTier = Math.floor(entry.facetedCaratsTotal / 50);

    return { newTier: entry.unlockedGemTier, totalCarats: entry.facetedCaratsTotal };
  }
}
