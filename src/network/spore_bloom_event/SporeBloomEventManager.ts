/**
 * SporeBloomEventManager.ts
 * Realm-Wide Fungal Spore Bloom World Events, Golden Mushroom Spawns, and Guild Foraging Tiers.
 */

export interface GuildSporeContribution {
  guildId: string;
  guildName: string;
  sporesCollected: number;
  unlockedBuffTier: number;
}

export class SporeBloomEventManager {
  public eventName: string = 'The Grand Subterranean Spore Bloom';
  public isEventActive: boolean = false;
  public eventTimeRemainingSec: number = 3600; // 1 hour
  public contributions = new Map<string, GuildSporeContribution>();

  public startBloomEvent(): void {
    this.isEventActive = true;
    this.eventTimeRemainingSec = 3600;
  }

  public contributeSpores(guildId: string, guildName: string, count: number): { newTier: number; totalSpores: number } {
    if (!this.isEventActive) return { newTier: 0, totalSpores: 0 };

    let entry = this.contributions.get(guildId);
    if (!entry) {
      entry = { guildId, guildName, sporesCollected: 0, unlockedBuffTier: 0 };
      this.contributions.set(guildId, entry);
    }

    entry.sporesCollected += count;
    entry.unlockedBuffTier = Math.floor(entry.sporesCollected / 100);

    return { newTier: entry.unlockedBuffTier, totalSpores: entry.sporesCollected };
  }
}
