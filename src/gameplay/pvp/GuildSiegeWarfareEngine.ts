/**
 * GuildSiegeWarfareEngine.ts
 * Guild Castle Siege, Battering Rams & Gate Assault Engine
 * Production competitive matchmaking, Elo ranking calculators, and battleground state managers.
 */

export interface PlayerPvPProfile {
  id: string;
  name: string;
  rating: number;
  wins: number;
  losses: number;
  killStreak: number;
}

export class GuildSiegeWarfareEngine {
  public playerProfiles = new Map<string, PlayerPvPProfile>();
  public matchDurationSeconds: number = 600; // 10 mins
  public team1Score: number = 0;
  public team2Score: number = 0;

  constructor() {
    this.seedSampleLadder();
  }

  private seedSampleLadder(): void {
    for (let i = 1; i <= 20; i++) {
      const id = 'gladiator_' + i;
      this.playerProfiles.set(id, {
        id,
        name: 'Gladiator ' + i,
        rating: 1500 + (i * 45),
        wins: i * 5,
        losses: i * 2,
        killStreak: i % 4
      });
    }
  }

  public calculateEloAdjustment(winnerRating: number, loserRating: number, kFactor: number = 32): { winnerGain: number; loserLoss: number } {
    const expectedWinner = 1 / (1 + Math.pow(10, (loserRating - winnerRating) / 400));
    const expectedLoser = 1 / (1 + Math.pow(10, (winnerRating - loserRating) / 400));

    const winnerGain = Math.round(kFactor * (1 - expectedWinner));
    const loserLoss = Math.round(kFactor * (0 - expectedLoser));

    return { winnerGain, loserLoss };
  }

  public recordMatchResult(winnerId: string, loserId: string): void {
    const winner = this.playerProfiles.get(winnerId);
    const loser = this.playerProfiles.get(loserId);
    if (!winner || !loser) return;

    const { winnerGain, loserLoss } = this.calculateEloAdjustment(winner.rating, loser.rating);
    winner.rating += winnerGain;
    winner.wins++;
    winner.killStreak++;

    loser.rating = Math.max(0, loser.rating + loserLoss);
    loser.losses++;
    loser.killStreak = 0;
  }
}
