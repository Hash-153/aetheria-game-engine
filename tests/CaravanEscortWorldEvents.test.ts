/**
 * CaravanEscortWorldEvents.test.ts
 * Tests for Realm-Wide Camel Caravan Escorts, Checkpoints, and Bandit Ambush Defense.
 */

import { CaravanEscortEventManager } from '../src/network/caravan_escort/CaravanEscortEventManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCaravanEscortTests(): void {
  console.log('--- Running Caravan Escort Event Tests ---');

  // 1. Caravan Activation Test
  const caravanMgr = new CaravanEscortEventManager();
  Assert.isTrue(!caravanMgr.isCaravanActive, 'Caravan should be inactive by default');

  caravanMgr.startCaravan();
  Assert.isTrue(caravanMgr.isCaravanActive && caravanMgr.currentCheckpointIndex === 0, 'Caravan failed to start at checkpoint 0');

  // 2. Checkpoint 1 Progression
  const cp1 = caravanMgr.reachNextCheckpoint();
  Assert.isTrue(cp1.checkpointReached === 1 && !cp1.isCompleted, 'Checkpoint 1 progression mismatch');

  // 3. Checkpoint 2 Progression
  const cp2 = caravanMgr.reachNextCheckpoint();
  Assert.isTrue(cp2.checkpointReached === 2 && !cp2.isCompleted, 'Checkpoint 2 progression mismatch');

  // 4. Final Destination Checkpoint 3
  const cp3 = caravanMgr.reachNextCheckpoint();
  Assert.isTrue(cp3.checkpointReached === 3 && cp3.isCompleted, 'Caravan failed to complete at final checkpoint');

  console.log('✓ All Caravan Escort Event tests passed successfully.');
}
