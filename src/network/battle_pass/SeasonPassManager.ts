/**
 * SeasonPassManager.ts
 * 100-Tier Seasonal Battle Pass System, Daily/Weekly Challenge Trackers, and Premium Reward Unlocks.
 */

export interface PassTier {
  tierNumber: number;
  xpRequired: number;
  freeRewardId: string;
  premiumRewardId: string;
}

export class SeasonPassManager {
  public currentSeason: number = 1;
  public seasonName: string = 'Season of the Celestial Dawn';
  public userPassXP: number = 0;
  public hasPremiumPass: boolean = false;
  public claimedFreeTiers = new Set<number>();
  public claimedPremiumTiers = new Set<number>();

  public addPassXP(amount: number): number {
    this.userPassXP += amount;
    return this.getCurrentTier();
  }

  public getCurrentTier(): number {
    return Math.min(100, Math.floor(this.userPassXP / 1000) + 1);
  }

  public claimReward(tierNumber: number, isPremium: boolean): { success: boolean; rewardId?: string } {
    const curTier = this.getCurrentTier();
    if (tierNumber > curTier) return { success: false };

    if (isPremium) {
      if (!this.hasPremiumPass || this.claimedPremiumTiers.has(tierNumber)) {
        return { success: false };
      }
      this.claimedPremiumTiers.add(tierNumber);
      return { success: true, rewardId: `prem_reward_tier_${tierNumber}` };
    } else {
      if (this.claimedFreeTiers.has(tierNumber)) {
        return { success: false };
      }
      this.claimedFreeTiers.add(tierNumber);
      return { success: true, rewardId: `free_reward_tier_${tierNumber}` };
    }
  }
}
