/**
 * IsometricRenderer.test.ts & StatusCombosAndDR.test.ts
 * Tests for Isometric Coordinate math, Wall Occlusion alpha, Elemental Reaction Combos, and CC Diminishing Returns.
 */

import { IsometricTilemap, IsometricWallSlicer } from '../src/renderer/2d/isometric/IsometricTilemap';
import { StatusComboEngine, CrowdControlDiminishingReturns } from '../src/gameplay/combat/combos/StatusComboEngine';
import { StatusEffectType } from '../src/gameplay/combat/StatusEffects';
import { DamageType } from '../src/gameplay/combat/DamageType';
import { Vector2 } from '../src/core/math/Vector2';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runIsoAndComboTests(): void {
  console.log('--- Running Isometric & Combat Combo Tests ---');

  // 1. Isometric Coordinate Conversions Test
  const iso = new IsometricTilemap();
  const screenPos = iso.gridToScreen(4, 2);
  const backToGrid = iso.screenToGrid(screenPos.x, screenPos.y);
  Assert.isTrue(backToGrid.x === 4 && backToGrid.y === 2, 'Isometric coordinate roundtrip conversion mismatch');

  // 2. Isometric Depth Sorter Test
  const entities = [
    { id: 'rear', gridPos: new Vector3(5, 5, 0) },
    { id: 'front', gridPos: new Vector3(1, 1, 0) }
  ];
  IsometricTilemap.sortDepth(entities);
  Assert.isTrue(entities[0].id === 'front' && entities[1].id === 'rear', 'Isometric depth sort order failed');

  // 3. Isometric Wall Alpha Slicing Test
  const alphaOccluded = IsometricWallSlicer.computeWallAlpha(new Vector2(5, 5), new Vector2(5.5, 5.5), 2.0);
  Assert.isTrue(alphaOccluded < 1.0, 'Wall should become transparent when player is occluded behind it');

  // 4. Elemental Status Reaction Combo Test
  const activeStatuses = new Set<StatusEffectType>([StatusEffectType.FROZEN]);
  const comboResult = StatusComboEngine.evaluateCombo(DamageType.FIRE, activeStatuses);
  Assert.isTrue(comboResult.triggeredCombo && comboResult.comboName === 'THERMAL_SHOCK_VAPORIZE', 'Thermal shock vaporize combo failed to trigger');
  Assert.isTrue(comboResult.bonusDamage === 250, 'Thermal shock bonus damage mismatch');

  // 5. Crowd Control Diminishing Returns Test
  const dr = new CrowdControlDiminishingReturns();
  const dur1 = dr.getEffectiveDuration('target1', 4.0, 'STUN'); // 1st stun = 100% (4s)
  Assert.isTrue(dur1 === 4.0, 'First CC application should be 100% duration');

  const dur2 = dr.getEffectiveDuration('target1', 4.0, 'STUN'); // 2nd stun = 50% (2s)
  Assert.isTrue(dur2 === 2.0, 'Second CC application should be 50% duration');

  const dur3 = dr.getEffectiveDuration('target1', 4.0, 'STUN'); // 3rd stun = 25% (1s)
  Assert.isTrue(dur3 === 1.0, 'Third CC application should be 25% duration');

  const dur4 = dr.getEffectiveDuration('target1', 4.0, 'STUN'); // 4th stun = 0% (Immune)
  Assert.isTrue(dur4 === 0.0, 'Fourth CC application should be immune (0s)');

  console.log('✓ All Isometric & Combat Combo tests passed successfully.');
}
