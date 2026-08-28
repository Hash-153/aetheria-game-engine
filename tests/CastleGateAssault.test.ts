/**
 * CastleGateAssault.test.ts
 * Tests for Castle Gate Siege Assaults, Battering Ram Kinetic energy, and Parapet Boiling Oil Defense.
 */

import { CastleGateAssaultManager } from '../src/network/siege_assault/CastleGateAssaultManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCastleGateAssaultTests(): void {
  console.log('--- Running Castle Gate Siege Assault Tests ---');

  // 1. Battering Ram Strike Test
  const gateMgr = new CastleGateAssaultManager();
  const ram1 = gateMgr.applyRamStrike(8, 2500, 4.0); // 8 crew members
  Assert.isTrue(ram1.damageDealt > 0 && !ram1.breached, 'Ram strike failed to deal damage to gate');
  Assert.isTrue(gateMgr.gateHealth < 10000, 'Gate health was not reduced after ram strike');

  // 2. Boiling Oil Parapet Defense Test
  const oilOk = gateMgr.pourBoilingOil(3); // 3 defenders
  Assert.isTrue(oilOk.pouredSuccessfully && oilOk.damageAoE === 450, 'Boiling oil pour failed with sufficient defenders');

  // Boiling oil cooldown check
  const oilCd = gateMgr.pourBoilingOil(3);
  Assert.isTrue(!oilCd.pouredSuccessfully, 'Boiling oil should not trigger while on cooldown');

  console.log('✓ All Castle Gate Siege Assault tests passed successfully.');
}
