/**
 * ClockworkGearsAndSteam.test.ts & TailoringAndLeatherworking.test.ts
 * Tests for Clockwork gear generation, angular velocity propagation, Tailoring recipes, and Loom crafting.
 */

import { ClockworkDungeonGenerator, GearPhysicsMechanics } from '../src/procgen/clockwork/ClockworkDungeonGenerator';
import { TailoringPatternsCatalog, LoomAndTanneryStation } from '../src/gameplay/content/tailoring/TailoringPatternsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runClockworkAndTailoringTests(): void {
  console.log('--- Running Clockwork & Tailoring Tests ---');

  // 1. Clockwork Dungeon Generator Test
  const clockwork = ClockworkDungeonGenerator.generateClockworkRoom(20, 20);
  Assert.isTrue(clockwork.gears.length === 5, 'Clockwork room should have 1 center + 4 satellite gears');

  // 2. Gear Train Angular Velocity Ratio Test
  // 24-tooth driving gear @ 1.0 rad/s -> 12-tooth driven gear = -2.0 rad/s
  const drivenVel = GearPhysicsMechanics.computeDrivenSpeed(24, 12, 1.0);
  Assert.isTrue(drivenVel === -2.0, 'Gear physics angular velocity ratio calculation mismatch');

  // 3. Tailoring Patterns Catalog Test
  const robe = TailoringPatternsCatalog.PATTERNS.find(p => p.id === 'rob_archmage_astral_vestment');
  Assert.isTrue(robe !== undefined && robe.stats?.mana === 350, 'Archmage robe stats mismatch');

  // 4. Loom & Tannery Garment Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_silk_robe',
    name: 'Silk Robe',
    clothIngredients: [{ itemId: 'mat_star_silk', count: 4 }],
    resultingItem: robe!,
    threadStrength: 85
  };

  Assert.isTrue(!LoomAndTanneryStation.craftGarment(testRecipe, inv), 'Crafting should fail with missing star-silk');

  inv.addItem({ id: 'mat_star_silk', name: 'Star Silk', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 50, sellPrice: 25, icon: '🧵' }, 4);
  Assert.isTrue(LoomAndTanneryStation.craftGarment(testRecipe, inv), 'Crafting failed with valid star silk');
  Assert.isTrue(inv.getItemCount('rob_archmage_astral_vestment') === 1, 'Crafted robe not added to inventory');
  Assert.isTrue(inv.getItemCount('mat_star_silk') === 0, 'Silk materials were not consumed');

  console.log('✓ All Clockwork & Tailoring tests passed successfully.');
}
