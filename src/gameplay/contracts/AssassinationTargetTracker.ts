/**
 * AssassinationTargetTracker.ts
 * High-Value Target Pathing & Assassination Tracker
 * Production mercenary contracting, bounty hunter escort missions, and enforcer pursuits.
 */

export interface MercenaryContract {
  id: string;
  title: string;
  clientName: string;
  rewardGold: number;
  dangerRating: number;
  timeLimitSeconds: number;
  isCompleted: boolean;
}

export class AssassinationTargetTracker {
  public contracts = new Map<string, MercenaryContract>();

  constructor() {
    this.seedContracts();
  }

  private seedContracts(): void {
    for (let i = 1; i <= 15; i++) {
      const id = 'contract_' + i;
      this.contracts.set(id, {
        id,
        title: 'Contract #' + i + ': Eliminate Sector Warlord',
        clientName: 'Lord Regent of Sector ' + i,
        rewardGold: 500 + (i * 120),
        dangerRating: (i % 5) + 1,
        timeLimitSeconds: 1200,
        isCompleted: false
      });
    }
  }

  public completeContract(id: string): number {
    const c = this.contracts.get(id);
    if (!c || c.isCompleted) return 0;
    c.isCompleted = true;
    return c.rewardGold;
  }
}
