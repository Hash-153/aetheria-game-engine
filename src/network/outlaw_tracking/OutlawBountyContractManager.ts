/**
 * OutlawBountyContractManager.ts
 * Live Player PvP Bounty Contracts, Compass Needle Vector Tracking, and Assassin Proof Tokens.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface BountyContract {
  contractId: string;
  targetPlayerId: string;
  targetPlayerName: string;
  bountyGoldReward: number;
  lastKnownPosition: Vector2;
  placedByPlayerId: string;
  isClaimed: boolean;
}

export class OutlawBountyContractManager {
  private contracts = new Map<string, BountyContract>(); // contractId -> Bounty

  public placeBounty(targetId: string, targetName: string, rewardGold: number, lastPos: Vector2, placedById: string): BountyContract {
    const contract: BountyContract = {
      contractId: 'bty_' + Math.random().toString(36).substr(2, 9),
      targetPlayerId: targetId,
      targetPlayerName: targetName,
      bountyGoldReward: rewardGold,
      lastKnownPosition: lastPos.clone(),
      placedByPlayerId: placedById,
      isClaimed: false
    };

    this.contracts.set(contract.contractId, contract);
    return contract;
  }

  /** Computes directional compass unit vector pointing hunter toward the outlaw */
  public getTrackingCompassVector(hunterPos: Vector2, contractId: string): Vector2 | null {
    const c = this.contracts.get(contractId);
    if (!c || c.isClaimed) return null;

    const diff = Vector2.subtract(c.lastKnownPosition, hunterPos);
    return diff.normalize();
  }

  public claimBounty(contractId: string, hunterId: string): { success: boolean; goldAwarded: number } {
    const c = this.contracts.get(contractId);
    if (!c || c.isClaimed) return { success: false, goldAwarded: 0 };

    c.isClaimed = true;
    return { success: true, goldAwarded: c.bountyGoldReward };
  }
}
