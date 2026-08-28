/**
 * AntiCheatSecurity.test.ts
 * Tests for Server-Authoritative Speed Hack detection, Teleport rubberbanding, and Combat Range validation.
 */

import { SpeedHackValidator, CombatValidator } from '../src/network/anticheat/SpeedHackValidator';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAntiCheatTests(): void {
  console.log('--- Running Anti-Cheat Security Tests ---');

  // 1. Normal Movement Test
  const speedValidator = new SpeedHackValidator();
  const v1 = speedValidator.validateMovement('player1', new Vector2(0, 0), 1000);
  Assert.isTrue(v1.valid, 'Initial position movement should be valid');

  const v2 = speedValidator.validateMovement('player1', new Vector2(50, 0), 1500); // 100 units/sec (valid)
  Assert.isTrue(v2.valid, 'Normal speed movement should be valid');

  // 2. Speed Hack / Teleport Test
  const v3 = speedValidator.validateMovement('player1', new Vector2(5000, 0), 1600); // 4950 units in 100ms (Violation!)
  Assert.isTrue(!v3.valid, 'Speedhack validator failed to catch blatant teleport exploit');
  Assert.isTrue(v3.correctedPos !== undefined && v3.correctedPos.x === 50, 'Rubberband correction position mismatch');

  // 3. Combat Range Validation Test
  const attacker = new Vector2(0, 0);
  const validTarget = new Vector2(40, 0);
  const outOfRangeTarget = new Vector2(200, 0);

  Assert.isTrue(CombatValidator.validateHit(attacker, validTarget, 50, false), 'Valid in-range hit rejected');
  Assert.isTrue(!CombatValidator.validateHit(attacker, outOfRangeTarget, 50, false), 'Out-of-range hit exploit accepted');
  Assert.isTrue(!CombatValidator.validateHit(attacker, validTarget, 50, true), 'Invulnerable target hit exploit accepted');

  console.log('✓ All Anti-Cheat Security tests passed successfully.');
}
