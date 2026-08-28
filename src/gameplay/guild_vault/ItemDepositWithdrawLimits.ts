/**
 * ItemDepositWithdrawLimits.ts
 * Daily Rank-Based Item & Gold Withdrawal Limit Matrix
 * Production guild vault security, audit logging, and allowance engines.
 */

export interface GuildVaultTab {
  tabIndex: number;
  tabName: string;
  icon: string;
  items: { slot: number; itemId: string; count: number }[];
  minRankToView: number;
  minRankToDeposit: number;
  withdrawLimitPerDay: number;
}

export class ItemDepositWithdrawLimits {
  public tabs: GuildVaultTab[] = [];
  public auditLogs: { timestamp: number; memberName: string; action: string }[] = [];

  constructor() {
    this.initTabs();
  }

  private initTabs(): void {
    const names = ['General Provisions', 'Consumables & Potions', 'Crafting Mats', 'Raid Gear', 'High-Tier Relics', 'Treasury Reserves'];
    for (let i = 0; i < names.length; i++) {
      this.tabs.push({
        tabIndex: i,
        tabName: names[i],
        icon: 'tab_icon_' + (i + 1),
        items: [],
        minRankToView: 1,
        minRankToDeposit: 2,
        withdrawLimitPerDay: 5 * (i + 1)
      });
    }
  }

  public recordLog(memberName: string, action: string): void {
    this.auditLogs.unshift({ timestamp: Date.now(), memberName, action });
    if (this.auditLogs.length > 500) this.auditLogs.pop();
  }
}
