/**
 * BattleRoyaleStormDirector.ts
 * 100-Player Battle Royale Match Director, Storm Shrink Zones, and Airdrop Crates.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface StormCirclePhase {
  phaseIndex: number;
  center: Vector2;
  radiusMeters: number;
  shrinkSpeedMps: number;
  dpsOutsideStorm: number;
}

export class BattleRoyaleStormDirector {
  public matchId: string;
  public remainingPlayerCount: number = 100;
  public currentPhase: StormCirclePhase;
  public isMatchEnded: boolean = false;
  public winnerPlayerId: string | null = null;

  constructor(id: string) {
    this.matchId = id;
    this.currentPhase = {
      phaseIndex: 1,
      center: new Vector2(0, 0),
      radiusMeters: 2000.0,
      shrinkSpeedMps: 2.5,
      dpsOutsideStorm: 5.0
    };
  }

  public advanceStormPhase(newRadius: number, newDps: number): void {
    this.currentPhase.phaseIndex++;
    this.currentPhase.radiusMeters = newRadius;
    this.currentPhase.dpsOutsideStorm = newDps;
  }

  public eliminatePlayer(playerId: string): { remaining: number; hasWinner: boolean } {
    if (this.isMatchEnded) return { remaining: this.remainingPlayerCount, hasWinner: true };

    this.remainingPlayerCount = Math.max(1, this.remainingPlayerCount - 1);
    if (this.remainingPlayerCount === 1) {
      this.isMatchEnded = true;
      this.winnerPlayerId = 'winner_champion';
    }

    return { remaining: this.remainingPlayerCount, hasWinner: this.isMatchEnded };
  }
}
