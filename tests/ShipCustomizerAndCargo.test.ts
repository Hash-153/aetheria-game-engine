/**
 * ShipCustomizerAndCargo.test.ts & IllusoryWallsAndSecrets.test.ts
 * Tests for Ship customization, Cargo trade route price calculation, Illusory walls, and Lockpick tumblers.
 */

import { ShipCustomizer, NavalCargoAndTradeRoutes, PortTradeStation } from '../src/procgen/naval/shipyard/ShipCustomizer';
import { IllusoryWallMechanics, SecretTreasureChest } from '../src/gameplay/secrets/IllusoryWallMechanics';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runShipAndSecretTests(): void {
  console.log('--- Running Shipyard, Cargo & Secret Mechanics Tests ---');

  // 1. Ship Customization Attributes Test
  const dragonFig = ShipCustomizer.FIGUREHEADS.find(f => f.id === 'fig_dragon_head');
  Assert.isTrue(dragonFig !== undefined && dragonFig.bonusRammingDamagePct === 0.35, 'Dragon figurehead stats mismatch');

  // 2. Cargo Trade Route Supply & Demand Pricing Test
  const portA: PortTradeStation = {
    portId: 'port_valen',
    portName: 'Valen Harbor',
    supplyDemandMultiplier: { cargo_spices: 1.5 } // 50% premium
  };
  const value = NavalCargoAndTradeRoutes.computeCargoValue('cargo_spices', 10, portA);
  Assert.isTrue(value === 1200, 'Cargo value calculation with 1.5x demand multiplier failed (expected 1200)');

  // 3. Illusory Wall Dissolution Test
  const wall = new IllusoryWallMechanics(new Vector2(10, 10));
  Assert.isTrue(!wall.isDissolved, 'Wall should start solid');
  const dissolved = wall.strikeWall();
  Assert.isTrue(dissolved && wall.isDissolved, 'Illusory wall failed to dissolve on physical strike');

  // 4. Lockpicking Sweet Spot Minigame Test
  const chest = new SecretTreasureChest(new Vector2(20, 20), false, true, []);
  chest.lockDifficultyAngle = 90.0;

  // Attempt wrong angle
  Assert.isTrue(!chest.attemptLockpick(20.0, 10.0), 'Lockpick should fail on wrong angle');
  Assert.isTrue(chest.isLocked, 'Chest should remain locked on failed pick');

  // Attempt correct angle within tolerance
  Assert.isTrue(chest.attemptLockpick(92.0, 10.0), 'Lockpick failed on correct sweet-spot angle');
  Assert.isTrue(!chest.isLocked, 'Chest should be unlocked after successful pick');

  console.log('✓ All Shipyard, Cargo & Secret Mechanics tests passed successfully.');
}
