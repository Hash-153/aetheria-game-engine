/**
 * MirrorMazeAndOptics.test.ts & OpticalLensesAndPrisms.test.ts
 * Tests for Mirror Maze procgen, Snell's Law refraction, Optical lenses, and Grinding benches.
 */

import { MirrorMazeGenerator, LaserRayRefractionAndFresnelPhysics } from '../src/procgen/mirror_maze/MirrorMazeGenerator';
import { PrismaticLensesCatalog, OpticalGrindingWorkbench } from '../src/gameplay/content/optical_prisms/PrismaticLensesCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMirrorAndOpticsTests(): void {
  console.log('--- Running Mirror Maze & Optical Lenses Tests ---');

  // 1. Mirror Maze Generator Test
  const maze = MirrorMazeGenerator.generateMaze(8, 40.0);
  Assert.isTrue(maze.mirrors.length === 8, 'Maze failed to generate 8 mirror wall segments');
  Assert.isTrue(maze.props.some(p => p.type === 'prop_central_solar_laser_emitter'), 'Maze missing central laser emitter');

  // 2. Snell's Law Refraction Physics Test (Air n=1 to Glass n=1.52, angle 0.5 rad -> ~0.319 rad)
  const theta2 = LaserRayRefractionAndFresnelPhysics.computeRefractionAngleRad(1.0, 1.52, 0.5);
  Assert.isTrue(theta2 > 0.3 && theta2 < 0.35, 'Snell\'s law refraction angle calculation mismatch');

  // 3. Prismatic Lenses Catalog Test
  const solarLens = PrismaticLensesCatalog.LENSES.find(l => l.id === 'acc_lens_solar_prism')!;
  Assert.isTrue(solarLens !== undefined && solarLens.stats?.attack === 90, 'Solar lens attack stats mismatch');

  // 4. Optical Grinding Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_solar_lens',
    name: 'Solar Lens',
    quartzAndDiamondIngredients: [{ itemId: 'mat_optical_quartz', count: 3 }],
    resultingLens: solarLens,
    focalLengthPrecisionScore: 99
  };

  Assert.isTrue(!OpticalGrindingWorkbench.grindPrismLens(testRecipe, inv), 'Grinding should fail with missing optical quartz');

  inv.addItem({ id: 'mat_optical_quartz', name: 'Optical Quartz Crystal', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 90, sellPrice: 45, icon: '💎' }, 3);
  Assert.isTrue(OpticalGrindingWorkbench.grindPrismLens(testRecipe, inv), 'Grinding failed with valid quartz');
  Assert.isTrue(inv.getItemCount('acc_lens_solar_prism') === 1, 'Ground lens not found in inventory');

  console.log('✓ All Mirror Maze & Optical Lenses tests passed successfully.');
}
