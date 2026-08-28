/**
 * GuildAllianceWarManager.ts
 * Multi-Guild Grand Coalitions, Mutual Defense Pact Triggers, and Vassalage Fealty Tributes.
 */

export interface GuildCoalition {
  coalitionId: string;
  coalitionName: string;
  leaderGuildId: string;
  memberGuildIds: string[];
  totalWarPoints: number;
}

export class GuildAllianceWarManager {
  private coalitions = new Map<string, GuildCoalition>(); // coalitionId -> Coalition

  public createCoalition(coalitionId: string, name: string, leaderGuildId: string): GuildCoalition {
    const c: GuildCoalition = {
      coalitionId,
      coalitionName: name,
      leaderGuildId,
      memberGuildIds: [leaderGuildId],
      totalWarPoints: 0
    };

    this.coalitions.set(coalitionId, c);
    return c;
  }

  public joinCoalition(coalitionId: string, guildId: string): boolean {
    const c = this.coalitions.get(coalitionId);
    if (!c || c.memberGuildIds.includes(guildId)) return false;

    c.memberGuildIds.push(guildId);
    return true;
  }

  public awardCoalitionWarPoints(coalitionId: string, points: number): number {
    const c = this.coalitions.get(coalitionId);
    if (!c) return 0;

    c.totalWarPoints += points;
    return c.totalWarPoints;
  }
}
