/**
 * MarketTrendAnalytics.test.ts
 * Tests for Auction House Market Moving Average (EMA) and Price Spike Detection algorithms.
 */

import { MarketTrendTracker } from '../src/network/market_analytics/MarketTrendTracker';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMarketAnalyticsTests(): void {
  console.log('--- Running Market Trend Analytics Tests ---');

  // 1. Transaction Recording & EMA Calculation Test
  const tracker = new MarketTrendTracker();
  tracker.recordTransaction('mat_iron_ore', 10, 50);
  tracker.recordTransaction('mat_iron_ore', 12, 40);
  tracker.recordTransaction('mat_iron_ore', 14, 60);

  const ema = tracker.computeEMA('mat_iron_ore', 0.2);
  Assert.isTrue(ema >= 10 && ema <= 14, 'Exponential moving average price calculation out of range');

  // 2. Price Spike Detection Test (+100% price spike)
  const spikeHigh = tracker.isPriceSpiking('mat_iron_ore', 25);
  Assert.isTrue(spikeHigh.isSpike && spikeHigh.deviationPct > 50, 'Market tracker failed to detect +100% price spike');

  // Normal price within 10%
  const spikeNormal = tracker.isPriceSpiking('mat_iron_ore', 11);
  Assert.isTrue(!spikeNormal.isSpike, 'Market tracker flagged normal price fluctuation as spike');

  console.log('✓ All Market Trend Analytics tests passed successfully.');
}
