/**
 * MythicKeystoneLeaderboard.ts
 * Global Cross-Server Mythic+ Dungeon Speedrun Leaderboards and World-First Record Announcements.
 */

export interface MythicRunEntry {
  runId: string;
  dungeonName: string;
  keystoneLevel: number;
  completionTimeSeconds: number;
  parTimeSeconds: number;
  partyPlayerNames: string[];
  score: number;
  timestamp: number;
}

export class MythicKeystoneLeaderboard {
  private entries: MythicRunEntry[] = [];

  public recordRun(entry: MythicRunEntry): { isWorldFirst: boolean; newRank: number } {
    // Check if this keystone level was never beaten before for this dungeon
    const previousHighest = this.entries
      .filter(e => e.dungeonName === entry.dungeonName)
      .reduce((max, e) => Math.max(max, e.keystoneLevel), 0);

    const isWorldFirst = entry.keystoneLevel > previousHighest;

    this.entries.push(entry);
    this.entries.sort((a, b) => b.score - a.score || a.completionTimeSeconds - b.completionTimeSeconds);

    const newRank = this.entries.findIndex(e => e.runId === entry.runId) + 1;
    return { isWorldFirst, newRank };
  }

  public getTopRuns(dungeonName?: string, limit: number = 10): MythicRunEntry[] {
    let filtered = this.entries;
    if (dungeonName) {
      filtered = filtered.filter(e => e.dungeonName === dungeonName);
    }
    return filtered.slice(0, limit);
  }
}
