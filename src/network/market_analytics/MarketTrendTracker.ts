/**
 * MarketTrendTracker.ts
 * Real-Time Auction Market Trends, Exponential Moving Averages (EMA), and Price Spike Detection.
 */

export interface MarketHistoryPoint {
  timestamp: number;
  averagePrice: number;
  volumeSold: number;
}

export class MarketTrendTracker {
  private history = new Map<string, MarketHistoryPoint[]>(); // itemId -> history

  public recordTransaction(itemId: string, unitPrice: number, quantity: number): void {
    if (!this.history.has(itemId)) {
      this.history.set(itemId, []);
    }

    const points = this.history.get(itemId)!;
    points.push({
      timestamp: Date.now(),
      averagePrice: unitPrice,
      volumeSold: quantity
    });
  }

  /** Computes the Exponential Moving Average (EMA) price for an item */
  public computeEMA(itemId: string, smoothingFactor: number = 0.2): number {
    const points = this.history.get(itemId) || [];
    if (points.length === 0) return 0;

    let ema = points[0].averagePrice;
    for (let i = 1; i < points.length; i++) {
      ema = points[i].averagePrice * smoothingFactor + ema * (1.0 - smoothingFactor);
    }

    return Math.round(ema);
  }

  /** Detects if current price deviates > 30% from the 7-period historical EMA */
  public isPriceSpiking(itemId: string, currentPrice: number): { isSpike: boolean; deviationPct: number } {
    const ema = this.computeEMA(itemId);
    if (ema === 0) return { isSpike: false, deviationPct: 0 };

    const diff = currentPrice - ema;
    const pct = diff / ema;

    return {
      isSpike: Math.abs(pct) >= 0.3,
      deviationPct: Math.round(pct * 100)
    };
  }
}
