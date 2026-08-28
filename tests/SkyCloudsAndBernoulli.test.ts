/**
 * SkyCloudsAndBernoulli.test.ts & GliderCraftingAndAeronaut.test.ts
 * Tests for Sky Clouds procgen, Bernoulli aerodynamic lift, Wingsuits, and Wind tunnel crafts.
 */

import { SkyCloudsGenerator, BarometricAltitudeAndBernoulliLiftPhysics } from '../src/procgen/sky_clouds/SkyCloudsGenerator';
import { GliderArtifactsCatalog, AeronautWindTunnelBench } from '../src/gameplay/content/glider_crafting/GliderArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSkyCloudsAndGliderTests(): void {
  console.log('--- Running Sky Clouds & Glider Aeronaut Tests ---');

  // 1. Sky Clouds Generator Test
  const clouds = SkyCloudsGenerator.generateCloudscape(8);
  Assert.isTrue(clouds.clouds.length === 8, 'Cloudscape failed to generate 8 updraft nodes');
  Assert.isTrue(clouds.props.some(p => p.type === 'prop_stratospheric_docking_ring'), 'Cloudscape missing stratospheric docking ring');

  // 2. Bernoulli Aerodynamic Lift Physics Test (CL=1.2, rho=1.225, v=25 m/s, A=8.5 m2 -> ~3911.7 N)
  const liftNewtons = BarometricAltitudeAndBernoulliLiftPhysics.computeAerodynamicLiftNewtons(1.2, 1.225, 25.0, 8.5);
  Assert.isTrue(liftNewtons > 3500 && liftNewtons < 4200, 'Bernoulli lift calculation mismatch');

  // 3. Glider Artifacts Catalog Test
  const wingsuit = GliderArtifactsCatalog.ARTIFACTS.find(a => a.id === 'arm_wingsuit_sky_titan')!;
  Assert.isTrue(wingsuit !== undefined && wingsuit.stats?.speed === 50, 'Wingsuit speed stats mismatch');

  // 4. Wind Tunnel Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_wingsuit_sky',
    name: 'Sky Titan Wingsuit',
    silkAndSparIngredients: [{ itemId: 'mat_reinforced_spider_silk', count: 4 }],
    resultingArtifact: wingsuit,
    liftToDragRatioScore: 99
  };

  Assert.isTrue(!AeronautWindTunnelBench.calibrateWingsuit(testRecipe, inv), 'Calibration should fail with missing spider silk');

  inv.addItem({ id: 'mat_reinforced_spider_silk', name: 'Reinforced Spider Silk', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 130, sellPrice: 65, icon: '🕸️' }, 4);
  Assert.isTrue(AeronautWindTunnelBench.calibrateWingsuit(testRecipe, inv), 'Calibration failed with valid spider silk');
  Assert.isTrue(inv.getItemCount('arm_wingsuit_sky_titan') === 1, 'Calibrated wingsuit not found in inventory');

  console.log('✓ All Sky Clouds & Glider Aeronaut tests passed successfully.');
}
