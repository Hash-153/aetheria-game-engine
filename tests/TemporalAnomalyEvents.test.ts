/**
 * TemporalAnomalyEvents.test.ts
 * Tests for Server-Wide Localized Time-Dilation Anomalies and Speed Multipliers.
 */

import { TemporalAnomalyManager } from '../src/network/temporal_anomalies/TemporalAnomalyManager';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runTemporalAnomalyTests(): void {
  console.log('--- Running Temporal Anomaly Tests ---');

  // 1. Initial State Test
  const anomalyMgr = new TemporalAnomalyManager();
  const testPos = new Vector3(100, 0, 100);
  Assert.isTrue(anomalyMgr.getTimeScaleAtPosition(testPos) === 1.0, 'Default time scale outside anomalies should be 1.0');

  // 2. Spawn 2.0x Fast-Forward Time Bubble at (100, 0, 100)
  anomalyMgr.spawnAnomaly('bubble_haste', testPos, 30.0, 2.0, 300);
  Assert.isTrue(anomalyMgr.getTimeScaleAtPosition(testPos) === 2.0, 'Position inside haste bubble should have 2.0x time scale');

  // Position outside bubble radius (dist = 50m > 30m)
  const outsidePos = new Vector3(150, 0, 100);
  Assert.isTrue(anomalyMgr.getTimeScaleAtPosition(outsidePos) === 1.0, 'Position outside bubble should remain at 1.0x');

  // 3. Anomaly Expiration Decay Test
  anomalyMgr.tickAnomalies(350); // Exceeds 300s duration
  Assert.isTrue(anomalyMgr.getTimeScaleAtPosition(testPos) === 1.0, 'Expired bubble should be removed and return time scale to 1.0x');

  console.log('✓ All Temporal Anomaly tests passed successfully.');
}
