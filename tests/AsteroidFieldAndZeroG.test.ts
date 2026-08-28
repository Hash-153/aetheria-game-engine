/**
 * AsteroidFieldAndZeroG.test.ts & DemolitionsAndBombs.test.ts
 * Tests for Zero-Gravity Newtonian momentum, Elastic collision restitution, Demolition bombs, and Blast radii.
 */

import { AsteroidFieldGenerator, ZeroGravityInertiaPhysics, AsteroidBody } from '../src/procgen/space_void/AsteroidFieldGenerator';
import { ExplosiveFlasksCatalog, BombFusingWorkbench } from '../src/gameplay/content/demolitions/ExplosiveFlasksCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runZeroGAndBombTests(): void {
  console.log('--- Running Zero-G Space & Demolitions Tests ---');

  // 1. Asteroid Field Generator Test
  const field = AsteroidFieldGenerator.generateField(8, 100.0);
  Assert.isTrue(field.asteroids.length === 8, 'Asteroid field generator failed to spawn 8 asteroids');
  Assert.isTrue(field.props.some(p => p.type === 'prop_star_iron_vein'), 'Field missing star-iron ore veins');

  // 2. Zero-G Inertial Integration & Elastic Collision Test
  const a: AsteroidBody = {
    position: new Vector3(0, 0, 0),
    radius: 5,
    massKg: 1000,
    linearVelocity: new Vector3(10, 0, 0),
    angularVelocity: new Vector3()
  };
  const b: AsteroidBody = {
    position: new Vector3(10, 0, 0),
    radius: 5,
    massKg: 1000,
    linearVelocity: new Vector3(-10, 0, 0),
    angularVelocity: new Vector3()
  };

  ZeroGravityInertiaPhysics.resolveElasticCollision(a, b);
  Assert.isTrue(a.linearVelocity.x < 0, 'Asteroid A failed to reverse momentum on elastic collision');
  Assert.isTrue(b.linearVelocity.x > 0, 'Asteroid B failed to gain positive rebound velocity');

  // 3. Demolitions Bomb Catalog Test
  const clusterBomb = ExplosiveFlasksCatalog.BOMBS.find(b => b.id === 'bmb_brimstone_cluster')!;
  Assert.isTrue(clusterBomb !== undefined && clusterBomb.blastRadiusMeters === 12.0, 'Brimstone cluster blast radius mismatch');

  // 4. Bomb Assembly Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_cluster_bomb',
    name: 'Cluster Bomb',
    powderAndWaxIngredients: [{ itemId: 'mat_black_powder', count: 4 }],
    resultingBomb: clusterBomb
  };

  Assert.isTrue(!BombFusingWorkbench.assembleBomb(testRecipe, inv), 'Assembly should fail with missing black powder');

  inv.addItem({ id: 'mat_black_powder', name: 'Black Powder', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 15, sellPrice: 7, icon: '💣' }, 4);
  Assert.isTrue(BombFusingWorkbench.assembleBomb(testRecipe, inv), 'Assembly failed with valid black powder');
  Assert.isTrue(inv.getItemCount('bmb_brimstone_cluster_item') === 1, 'Assembled bomb not added to inventory');

  console.log('✓ All Zero-G Space & Demolitions tests passed successfully.');
}
