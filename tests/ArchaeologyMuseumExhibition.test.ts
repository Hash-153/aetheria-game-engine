/**
 * ArchaeologyMuseumExhibition.test.ts
 * Tests for Server-Wide Archaeology Museum Donations and Admission Dividends.
 */

import { ArchaeologyMuseumManager } from '../src/network/museum_exhibition/ArchaeologyMuseumManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMuseumExhibitionTests(): void {
  console.log('--- Running Archaeology Museum Exhibition Tests ---');

  // 1. Museum Initialization Test
  const museum = new ArchaeologyMuseumManager();
  const dinoWing = museum.wings.get('wing_dino')!;
  Assert.isTrue(!dinoWing.isUnlocked && dinoWing.donatedFossilCount === 0, 'Initial museum wing status mismatch');

  // 2. Donation Progress & Wing Unlock Test
  const d1 = museum.donateFossil('wing_dino', 10);
  Assert.isTrue(!d1.isUnlocked && d1.currentCount === 10, 'Donation progress count mismatch (expected 10/20)');

  const d2 = museum.donateFossil('wing_dino', 10);
  Assert.isTrue(d2.isUnlocked && dinoWing.isUnlocked, 'Museum wing failed to unlock upon reaching 20 donations');

  // 3. Admission Revenue Calculation with 1 Unlocked Wing (+50% bonus)
  const rev = museum.collectDailyAdmission(10, 200); // 10 * 200 * (1 + 0.5) = 3000
  Assert.isTrue(rev === 3000 && museum.totalAdmissionRevenueGold === 3000, 'Museum admission revenue calculation mismatch');

  console.log('✓ All Archaeology Museum Exhibition tests passed successfully.');
}
