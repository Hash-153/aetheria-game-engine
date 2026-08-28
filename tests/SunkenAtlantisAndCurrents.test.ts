/**
 * SunkenAtlantisAndCurrents.test.ts & GlassblowingAndPrisms.test.ts
 * Tests for Sunken Atlantis generation, Ocean vortex vector physics, Glassblowing prisms, and Lens polishing.
 */

import { SunkenAtlantisGenerator, UnderwaterCurrentPhysics } from '../src/procgen/atlantis/SunkenAtlantisGenerator';
import { GlassPrismsCatalog, GlassblowingFurnaceStation } from '../src/gameplay/content/glassblowing/GlassPrismsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAtlantisAndGlassTests(): void {
  console.log('--- Running Sunken Atlantis & Glassblowing Tests ---');

  // 1. Sunken Atlantis Generator Test
  const atlantis = SunkenAtlantisGenerator.generateAtlantis(80.0);
  Assert.isTrue(atlantis.airDomes.length === 1 && atlantis.airDomes[0].radiusMeters === 25.0, 'Atlantis air dome sanctuary setup mismatch');
  Assert.isTrue(atlantis.props.some(p => p.type === 'prop_triton_emperor_throne'), 'Atlantis missing triton throne');

  // 2. Ocean Vortex Vector Velocity Physics Test
  const swimmerPos = new Vector3(10, -500, 0);
  const vortexCenter = new Vector3(0, -500, 0);
  const flow = UnderwaterCurrentPhysics.computeVortexFlowVelocity(swimmerPos, vortexCenter, 100.0);
  Assert.isTrue(flow.length() > 0 && flow.x < 0, 'Swimmer should be pulled inward toward vortex center');

  // 3. Glass Prisms Catalog Test
  const prism = GlassPrismsCatalog.PRISMS.find(p => p.id === 'acc_chromatic_prism')!;
  Assert.isTrue(prism !== undefined && prism.stats?.attack === 65, 'Chromatic prism stats mismatch');

  // 4. Glassblowing Furnace Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_chromatic_prism',
    name: 'Chromatic Prism',
    quartzSilicaSandIngredients: [{ itemId: 'mat_quartz_silica', count: 4 }],
    resultingPrism: prism,
    annealingScore: 94
  };

  Assert.isTrue(!GlassblowingFurnaceStation.blowGlassLens(testRecipe, inv), 'Crafting should fail with missing silica sand');

  inv.addItem({ id: 'mat_quartz_silica', name: 'Quartz Silica Sand', description: '', category: 3, rarity: 'Rare' as any, maxStack: 99, buyPrice: 30, sellPrice: 15, icon: '⏳' }, 4);
  Assert.isTrue(GlassblowingFurnaceStation.blowGlassLens(testRecipe, inv), 'Crafting failed with valid silica sand');
  Assert.isTrue(inv.getItemCount('acc_chromatic_prism') === 1, 'Blown glass prism not found in inventory');

  console.log('✓ All Sunken Atlantis & Glassblowing tests passed successfully.');
}
