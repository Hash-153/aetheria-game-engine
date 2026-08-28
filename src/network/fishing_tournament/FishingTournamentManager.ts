/**
 * FishingTournamentManager.ts
 * Realm-Wide Fishing Derby Tournaments, Fish Weight Leaderboard Tracking, and Master Angler Titles.
 */

export interface TournamentCatchEntry {
  playerId: string;
  playerName: string;
  fishSpecies: string;
  weightLbs: number;
  caughtTimestamp: number;
}

export class FishingTournamentManager {
  public tournamentName: string = 'Stranglethorn Grand Angling Extravaganza';
  public isActive: boolean = false;
  public tournamentTimeRemainingSec: number = 3600; // 1 hour
  private entries: TournamentCatchEntry[] = [];

  public startTournament(): void {
    this.isActive = true;
    this.tournamentTimeRemainingSec = 3600;
    this.entries = [];
  }

  public submitCatch(playerId: string, playerName: string, fish: string, weight: number): { isNewTopRank: boolean; rank: number } {
    if (!this.isActive) return { isNewTopRank: false, rank: -1 };

    const entry: TournamentCatchEntry = {
      playerId,
      playerName,
      fishSpecies: fish,
      weightLbs: weight,
      caughtTimestamp: Date.now()
    };

    this.entries.push(entry);
    this.entries.sort((a, b) => b.weightLbs - a.weightLbs);

    const rank = this.entries.findIndex(e => e.playerId === playerId && e.caughtTimestamp === entry.caughtTimestamp) + 1;
    return { isNewTopRank: rank === 1, rank };
  }

  public getLeaderboard(limit: number = 10): TournamentCatchEntry[] {
    return this.entries.slice(0, limit);
  }
}
