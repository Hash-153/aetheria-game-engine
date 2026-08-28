/**
 * CoralSpawningEventManager.ts
 * Synchronized Abyssal Coral Spawning Events, Bioluminescent Spore Harvests, and Cultivation Leaderboards.
 */

export interface GuildCoralContribution {
  guildId: string;
  guildName: string;
  sporesHarvested: number;
  cultivationTier: number;
}

export class CoralSpawningEventManager {
  public eventName: string = 'The Synchronized Abyssal Coral Spawning';
  public isEventActive: boolean = false;
  public eventTimeRemainingSec: number = 7200;
  public guildContributions = new Map<string, GuildCoralContribution>();

  public startCoralSpawningEvent(): void {
    this.isEventActive = true;
    this.eventTimeRemainingSec = 7200;
  }

  public submitSporeHarvest(guildId: string, guildName: string, spores: number): { newTier: number; totalSpores: number } {
    if (!this.isEventActive) return { newTier: 0, totalSpores: 0 };

    let entry = this.guildContributions.get(guildId);
    if (!entry) {
      entry = { guildId, guildName, sporesHarvested: 0, cultivationTier: 0 };
      this.guildContributions.set(guildId, entry);
    }

    entry.sporesHarvested += spores;
    entry.cultivationTier = Math.floor(entry.sporesHarvested / 100);

    return { newTier: entry.cultivationTier, totalSpores: entry.sporesHarvested };
  }
}
