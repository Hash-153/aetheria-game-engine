/**
 * FloatingArchivesAndTraps.test.ts & EngineeringAndGadgets.test.ts
 * Tests for Floating Archives generation, Arcane trap physics, Gadget catalogs, and Volatility activation.
 */

import { FloatingArchivesGenerator, ArcaneTrapMechanics } from '../src/procgen/library_archives/FloatingArchivesGenerator';
import { GadgetsCatalog, EngineeringTinkeringBench } from '../src/gameplay/content/engineering/GadgetsCatalog';
import { Assert } from '../src/core/diagnostics/Assert';

export function runArchivesAndGadgetTests(): void {
  console.log('--- Running Floating Archives & Engineering Tests ---');

  // 1. Floating Archives Island Generator Test
  const archives = FloatingArchivesGenerator.generateArchives(6, 80.0);
  Assert.isTrue(archives.islands.length === 7, 'Archives should have 1 center + 6 satellite islands');
  Assert.isTrue(archives.props.some(p => p.type === 'prop_grand_astrolabe'), 'Archives missing grand astrolabe');

  // 2. Arcane Trap Knockback Speed Test
  Assert.isTrue(ArcaneTrapMechanics.TELEKINETIC_REPULSION.knockbackSpeed === 350.0, 'Telekinetic repulsion knockback mismatch');

  // 3. Engineering Gadgets Catalog Test
  const boots = GadgetsCatalog.GADGETS.find(g => g.id === 'gdt_rocket_boots')!;
  Assert.isTrue(boots !== undefined && boots.batteryChargesMax === 5, 'Rocket boots battery capacity mismatch');

  // 4. Engineering Tinkering Bench Activation Test
  const result = EngineeringTinkeringBench.activateGadget(boots);
  Assert.isTrue(typeof result.success === 'boolean' && typeof result.malfunctioned === 'boolean', 'Gadget activation result format mismatch');

  console.log('✓ All Floating Archives & Engineering tests passed successfully.');
}
