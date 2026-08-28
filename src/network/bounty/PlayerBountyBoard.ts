/**
 * PlayerBountyBoard.ts & SheriffJailSystem.ts
 * Outlaw Player Bounty Hunting, Infamy Notoriety Stars, and Sheriff Jail Sentences.
 */

import { Inventory } from '../../gameplay/inventory/Inventory';

export interface WantedOutlaw {
  playerId: string;
  playerName: string;
  infamyStars: number; // 1 to 5 stars
  bountyGold: number;
  lastKnownZone: string;
  isJailed: boolean;
}

export class PlayerBountyBoard {
  public outlaws: WantedOutlaw[] = [];

  public addInfamy(playerId: string, playerName: string, zone: string): void {
    let outlaw = this.outlaws.find(o => o.playerId === playerId);
    if (!outlaw) {
      outlaw = { playerId, playerName, infamyStars: 1, bountyGold: 200, lastKnownZone: zone, isJailed: false };
      this.outlaws.push(outlaw);
    } else {
      outlaw.infamyStars = Math.min(5, outlaw.infamyStars + 1);
      outlaw.bountyGold += 300 * outlaw.infamyStars;
      outlaw.lastKnownZone = zone;
    }
  }

  public claimBounty(hunterId: string, outlawId: string, hunterInv: Inventory): number {
    const outlaw = this.outlaws.find(o => o.playerId === outlawId);
    if (!outlaw || outlaw.isJailed) return 0;

    const reward = outlaw.bountyGold;
    hunterInv.gold += reward;

    outlaw.isJailed = true;
    outlaw.bountyGold = 0;
    outlaw.infamyStars = 0;

    return reward;
  }
}

export class SheriffJailSystem {
  public static calculateSentenceDurationSec(stars: number): number {
    return stars * 60; // 1 min per infamy star
  }
}
