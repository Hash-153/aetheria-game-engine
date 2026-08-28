/**
 * GuildTributeManager.ts
 * Regional Territory Guild Taxes, Weekly Treasury Dividend Payouts, and Defense Upkeep Costs.
 */

export class GuildTributeManager {
  public territoryTaxRatePct: number = 0.1; // 10% tax rate on local vendor sales
  public treasuryEscrowGold = new Map<string, number>(); // guildId -> gold
  public territoryUpkeepCostPerHour: number = 50;

  public recordTaxCollected(guildId: string, transactionAmount: number): void {
    const tax = Math.floor(transactionAmount * this.territoryTaxRatePct);
    const current = this.treasuryEscrowGold.get(guildId) || 0;
    this.treasuryEscrowGold.set(guildId, current + tax);
  }

  public processWeeklyTributePayout(guildId: string, hoursHeld: number): { netPayoutGold: number; upkeepDeducted: number } {
    const grossTax = this.treasuryEscrowGold.get(guildId) || 0;
    const upkeep = hoursHeld * this.territoryUpkeepCostPerHour;

    const netPayout = Math.max(0, grossTax - upkeep);
    this.treasuryEscrowGold.set(guildId, 0); // Reset for new week

    return { netPayoutGold: netPayout, upkeepDeducted: upkeep };
  }
}
