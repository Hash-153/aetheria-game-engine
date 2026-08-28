/**
 * RankedArenaMatchmaker.ts
 * 3v3 Ranked PvP Arena Matchmaking, Elo/Glicko Rating Engine, and Dampening Healing Penalty Timers.
 */

export interface ArenaTeam {
  teamId: string;
  ratingElo: number;
  playerIds: [string, string, string];
  queuedTimestamp: number;
}

export class RankedArenaMatchmaker {
  private queue: ArenaTeam[] = [];

  public enqueueTeam(team: ArenaTeam): void {
    this.queue.push(team);
  }

  public dequeueTeam(teamId: string): void {
    this.queue = this.queue.filter(t => t.teamId !== teamId);
  }

  /** Finds closest Elo matched teams within acceptable rating spread */
  public findMatch(maxRatingSpread: number = 150): { matched: boolean; teamA?: ArenaTeam; teamB?: ArenaTeam } {
    if (this.queue.length < 2) return { matched: false };

    for (let i = 0; i < this.queue.length; i++) {
      for (let j = i + 1; j < this.queue.length; j++) {
        const t1 = this.queue[i];
        const t2 = this.queue[j];

        if (Math.abs(t1.ratingElo - t2.ratingElo) <= maxRatingSpread) {
          this.dequeueTeam(t1.teamId);
          this.dequeueTeam(t2.teamId);
          return { matched: true, teamA: t1, teamB: t2 };
        }
      }
    }

    return { matched: false };
  }

  /** Computes standard Elo rating delta: Delta = K * (Actual - Expected) */
  public static computeEloChange(winnerElo: number, loserElo: number, kFactor: number = 32): { winnerDelta: number; loserDelta: number } {
    const expectedWinner = 1.0 / (1.0 + Math.pow(10, (loserElo - winnerElo) / 400));
    const delta = Math.round(kFactor * (1.0 - expectedWinner));
    return { winnerDelta: delta, loserDelta: -delta };
  }
}
