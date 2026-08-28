/**
 * OceanTrenchAndVents.test.ts & SacredJewelryAndBezels.test.ts
 * Tests for Ocean Trench generation, Hydrostatic pressure physics, Sacred Jewelry catalogs, and Bezel lapidary forging.
 */

import { OceanTrenchGenerator, HydrothermalFluidPhysics } from '../src/procgen/ocean_trench/OceanTrenchGenerator';
import { SacredJewelryCatalog, JewelryLapidaryMatrix } from '../src/gameplay/content/sacred_jewelry/SacredJewelryCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runOceanAndJewelryTests(): void {
  console.log('--- Running Ocean Trench & Sacred Jewelry Tests ---');

  // 1. Ocean Trench Hydrothermal Vents Generator Test
  const trench = OceanTrenchGenerator.generateTrench(200.0, 1000.0);
  Assert.isTrue(trench.vents.length >= 5, 'Ocean trench generator produced too few hydrothermal vents');
  Assert.isTrue(trench.props.some(p => p.type === 'prop_black_smoker_chimney'), 'Trench missing black smoker chimneys');

  // 2. Hydrostatic Pressure & Plume Physics Test
  const pressure1000m = HydrothermalFluidPhysics.computeHydrostaticPressure(1000.0);
  Assert.isTrue(pressure1000m > 10000000, 'Hydrostatic pressure at 1000m depth calculation mismatch (expected > 10 MPa)');

  const plumeSpeed = HydrothermalFluidPhysics.computePlumeConvectionSpeed(380.0, 4.0);
  Assert.isTrue(plumeSpeed > 10.0, 'Hydrothermal plume convection velocity calculation mismatch');

  // 3. Sacred Jewelry Catalog Test
  const sunBand = SacredJewelryCatalog.JEWELRY.find(j => j.id === 'rng_sun_titan_band')!;
  Assert.isTrue(sunBand !== undefined && sunBand.stats?.attack === 75, 'Sun titan ring stats mismatch');

  // 4. Lapidary Jewelry Forging Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_sun_band',
    name: 'Sun Titan Band',
    goldOrPlatinumIngots: [{ itemId: 'mat_gold_ingot', count: 4 }],
    gemId: 'gem_flawless_ruby',
    resultingJewelry: sunBand,
    prongTensionScore: 92
  };

  Assert.isTrue(!JewelryLapidaryMatrix.forgeJewelry(testRecipe, inv), 'Forging should fail with missing gold/gems');

  inv.addItem({ id: 'mat_gold_ingot', name: 'Gold Ingot', description: '', category: 3, rarity: 'Rare' as any, maxStack: 99, buyPrice: 50, sellPrice: 25, icon: '🪙' }, 4);
  inv.addItem({ id: 'gem_flawless_ruby', name: 'Flawless Ruby', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 200, sellPrice: 100, icon: '💎' }, 1);

  Assert.isTrue(JewelryLapidaryMatrix.forgeJewelry(testRecipe, inv), 'Forging failed with valid materials');
  Assert.isTrue(inv.getItemCount('rng_sun_titan_band') === 1, 'Forged ring not found in inventory');
  Assert.isTrue(inv.getItemCount('gem_flawless_ruby') === 0, 'Gemstone was not consumed');

  console.log('✓ All Ocean Trench & Sacred Jewelry tests passed successfully.');
}
