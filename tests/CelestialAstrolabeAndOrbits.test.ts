/**
 * CelestialAstrolabeAndOrbits.test.ts & StarMetalJewelryAndGems.test.ts
 * Tests for Planetary Orreries, Vis-Viva orbital speed physics, Star-metal jewelry, and Lapidary forging.
 */

import { CelestialAstrolabeGenerator, KeplerianOrbitPhysics } from '../src/procgen/celestial_astrolabe/CelestialAstrolabeGenerator';
import { StarMetalJewelryCatalog, StarMetalLapidaryBench } from '../src/gameplay/content/starmetal_jewelry/StarMetalJewelryCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAstrolabeAndStarMetalTests(): void {
  console.log('--- Running Celestial Astrolabe & Star-Metal Tests ---');

  // 1. Orrery Generator Test
  const orrery = CelestialAstrolabeGenerator.generateOrrery(6);
  Assert.isTrue(orrery.planets.length === 6, 'Orrery failed to generate 6 planetary bodies');
  Assert.isTrue(orrery.props.some(p => p.type === 'prop_central_sunfire_sphere'), 'Orrery missing central sunfire sphere');

  // 2. Keplerian Vis-Viva Orbital Speed Physics Test (Earth 1 AU orbit speed ~ 29.8 km/s)
  const vOrbital = KeplerianOrbitPhysics.computeOrbitalSpeedKmPerSec(1.0, 1.0);
  Assert.isTrue(vOrbital > 25.0 && vOrbital < 35.0, 'Vis-viva orbital velocity calculation mismatch (expected ~29.8 km/s)');

  // 3. Star-Metal Jewelry Catalog Test
  const crown = StarMetalJewelryCatalog.JEWELRY.find(j => j.id === 'crw_solstice_titan')!;
  Assert.isTrue(crown !== undefined && crown.stats?.attack === 80, 'Solstice titan crown stats mismatch');

  // 4. Star-Metal Lapidary Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_solstice_crown',
    name: 'Solstice Crown',
    meteoriteIngotIngredients: [{ itemId: 'mat_meteorite_ingot', count: 4 }],
    resultingJewelry: crown,
    stellarResonanceScore: 96
  };

  Assert.isTrue(!StarMetalLapidaryBench.forgeStarMetalJewelry(testRecipe, inv), 'Forging should fail with missing meteorite ingots');

  inv.addItem({ id: 'mat_meteorite_ingot', name: 'Meteorite Ingot', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 100, sellPrice: 50, icon: '☄️' }, 4);
  Assert.isTrue(StarMetalLapidaryBench.forgeStarMetalJewelry(testRecipe, inv), 'Forging failed with valid meteorite ingots');
  Assert.isTrue(inv.getItemCount('crw_solstice_titan') === 1, 'Forged crown not found in inventory');

  console.log('✓ All Celestial Astrolabe & Star-Metal tests passed successfully.');
}
