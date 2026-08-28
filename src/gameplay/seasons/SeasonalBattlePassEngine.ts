/**
 * SeasonalBattlePassEngine.ts
 * 100-Tier Seasonal Battle Pass Progression Engine
 * Production seasonal rotation, battle pass tiers, and cross-realm rankings.
 */

export interface BattlePassTier {
  tierNumber: number;
  requiredExp: number;
  freeReward: string;
  premiumReward: string;
  isClaimedFree: boolean;
  isClaimedPremium: boolean;
}

export class SeasonalBattlePassEngine {
  public currentSeason: number = 1;
  public seasonName: string = 'Season of the Void Storm';
  public currentExp: number = 0;
  public tiers: BattlePassTier[] = [];

  constructor() {
    this.buildPass();
  }

  private buildPass(): void {
    for (let i = 1; i <= 100; i++) {
      this.tiers.push({
        tierNumber: i,
        requiredExp: 1000 * i,
        freeReward: 'Gold Pouch (' + (i * 100) + ' Gold)',
        premiumReward: i % 10 === 0 ? 'Mythic Mount: Void Steed #' + i : 'Cosmetic Aura Tier ' + i,
        isClaimedFree: false,
        isClaimedPremium: false
      });
    }
  }

  public addExp(amount: number): { unlockedTiers: number[] } {
    this.currentExp += amount;
    const unlocked: number[] = [];
    for (const t of this.tiers) {
      if (this.currentExp >= t.requiredExp && (!t.isClaimedFree || !t.isClaimedPremium)) {
        unlocked.push(t.tierNumber);
      }
    }
    return { unlockedTiers: unlocked };
  }
}
