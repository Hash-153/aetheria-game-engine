/**
 * MirageDesertAndGranularPhysics.test.ts & FulguriteCraftingAndSandGlass.test.ts
 * Tests for Mirage Desert procgen, Mohr-Coulomb granular sand friction, Fulgurite glass scimitars, and Glassblowing.
 */

import { MirageDesertGenerator, GranularFlowAndSandAngleOfReposePhysics } from '../src/procgen/mirage_desert/MirageDesertGenerator';
import { FulguriteArtifactsCatalog, GlassBlowingSolarForgeStation } from '../src/gameplay/content/fulgurite_crafting/FulguriteArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runDesertAndFulguriteTests(): void {
  console.log('--- Running Mirage Desert & Fulgurite Crafting Tests ---');

  // 1. Mirage Desert Generator Test
  const desert = MirageDesertGenerator.generateDesert(8);
  Assert.isTrue(desert.dunes.length === 8, 'Desert failed to generate 8 barchan dunes');
  Assert.isTrue(desert.props.some(p => p.type === 'prop_sun_mirage_obelisk'), 'Desert missing sun mirage obelisk');

  // 2. Mohr-Coulomb Granular Sand Friction Physics Test (Normal stress 10 kPa, phi=34 deg -> tau = 10000 * tan(34 deg) ~= 6745 Pa)
  const shearStrength = GranularFlowAndSandAngleOfReposePhysics.computeMohrCoulombShearStrengthPa(10000, 34.0, 0.0);
  Assert.isTrue(shearStrength > 6000 && shearStrength < 7500, 'Mohr-Coulomb sand shear strength calculation mismatch');

  // 3. Fulgurite Artifacts Catalog Test
  const mirageScimitar = FulguriteArtifactsCatalog.ARTIFACTS.find(a => a.id === 'wep_scimitar_sun_mirage')!;
  Assert.isTrue(mirageScimitar !== undefined && mirageScimitar.stats?.attack === 110, 'Mirage scimitar attack stats mismatch');

  // 4. Glass Blowing Solar Forge Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_mirage_scimitar',
    name: 'Sun Mirage Scimitar',
    fulguriteAndSandIngredients: [{ itemId: 'mat_petrified_fulgurite_tube', count: 3 }],
    resultingArtifact: mirageScimitar,
    solarAnnealingTempKelvin: 1850
  };

  Assert.isTrue(!GlassBlowingSolarForgeStation.forgeFulguriteGlass(testRecipe, inv), 'Forging should fail with missing fulgurite tubes');

  inv.addItem({ id: 'mat_petrified_fulgurite_tube', name: 'Petrified Fulgurite Tube', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 110, sellPrice: 55, icon: '⚡' }, 3);
  Assert.isTrue(GlassBlowingSolarForgeStation.forgeFulguriteGlass(testRecipe, inv), 'Forging failed with valid fulgurite tubes');
  Assert.isTrue(inv.getItemCount('wep_scimitar_sun_mirage') === 1, 'Forged scimitar artifact not found in inventory');

  console.log('✓ All Mirage Desert & Fulgurite Crafting tests passed successfully.');
}
