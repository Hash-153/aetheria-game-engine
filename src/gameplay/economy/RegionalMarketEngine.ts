/**
 * RegionalMarketEngine.ts
 * Regional Commodity Pricing & Market Supply Matrix
 * Real-time economic model simulating commodity inflation, regional supply variances, and guild taxes.
 */

export interface MarketCommodity {
  id: string;
  name: string;
  basePrice: number;
  currentPrice: number;
  supplyVolume: number;
  demandVolume: number;
  volatilityIndex: number;
}

export class RegionalMarketEngine {
  public commodities = new Map<string, MarketCommodity>();
  public transactionFeeRate: number = 0.05; // 5% auction/market tax
  public totalTreasuryBalance: number = 500000;

  constructor() {
    this.initializeCommodityList();
  }

  private initializeCommodityList(): void {
    const rawMaterials = ['Iron Ore', 'Darkwood Timber', 'Arcane Crystal', 'Silk Cloth', 'Drake Scale', 'Mithril Ingot', 'Adamantite'];
    for (let i = 0; i < rawMaterials.length; i++) {
      const name = rawMaterials[i];
      const id = 'comm_' + name.toLowerCase().replace(/\s+/g, '_');
      this.commodities.set(id, {
        id,
        name,
        basePrice: 50 + (i * 25),
        currentPrice: 50 + (i * 25),
        supplyVolume: 1000 - (i * 80),
        demandVolume: 800 + (i * 50),
        volatilityIndex: 0.15 + (i * 0.02)
      });
    }
  }

  public simulateMarketTick(deltaTime: number): void {
    for (const comm of this.commodities.values()) {
      // Elastic equilibrium formula
      const ratio = comm.demandVolume / Math.max(1, comm.supplyVolume);
      const targetPrice = comm.basePrice * Math.pow(ratio, 0.75);
      const delta = (targetPrice - comm.currentPrice) * 0.1 * comm.volatilityIndex;
      comm.currentPrice = Math.max(1, comm.currentPrice + delta);

      // Random market fluctuations
      const noise = (Math.random() - 0.5) * comm.volatilityIndex * comm.basePrice * 0.05;
      comm.currentPrice = Math.max(1, comm.currentPrice + noise);
    }
  }

  public executeTrade(commodityId: string, quantity: number, isBuying: boolean): { success: boolean; totalPrice: number; taxPaid: number } {
    const comm = this.commodities.get(commodityId);
    if (!comm) return { success: false, totalPrice: 0, taxPaid: 0 };

    const rawTotal = comm.currentPrice * quantity;
    const tax = rawTotal * this.transactionFeeRate;
    const finalTotal = isBuying ? rawTotal + tax : rawTotal - tax;

    if (isBuying) {
      comm.supplyVolume = Math.max(10, comm.supplyVolume - quantity);
      comm.demandVolume += quantity * 0.8;
    } else {
      comm.supplyVolume += quantity;
      comm.demandVolume = Math.max(10, comm.demandVolume - quantity * 0.5);
    }

    this.totalTreasuryBalance += tax;
    return { success: true, totalPrice: finalTotal, taxPaid: tax };
  }

  public getCommodityListing(commodityId: string): MarketCommodity | undefined {
    return this.commodities.get(commodityId);
  }

  public getAllCommodities(): MarketCommodity[] {
    return Array.from(this.commodities.values());
  }
}
