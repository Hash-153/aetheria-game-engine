/**
 * VehicleAndMountPhysics.test.ts & SquadTactics.test.ts
 * Tests for Mount stamina, Sailing wind aerodynamics, Squad formation slots, and Cover evaluator.
 */

import { HorseMountPhysics, SailingShipPhysics } from '../src/physics/vehicle/HorseMountPhysics';
import { SquadLeader, SquadOrder, FormationType } from '../src/ai/squad/SquadLeader';
import { CoverPointEvaluator, CoverPoint } from '../src/ai/squad/CoverPointEvaluator';
import { Vector3 } from '../src/core/math/Vector3';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runVehicleAndSquadTests(): void {
  console.log('--- Running Vehicle, Mount & Squad Tactics Tests ---');

  // 1. Horse Mount Stamina Test
  const horse = new HorseMountPhysics();
  const sprintRes = horse.update(1.0, true, 1.0); // 1s of sprint
  Assert.isTrue(sprintRes.staminaPct < 1.0, 'Horse stamina should deplete during sprint');
  Assert.isTrue(sprintRes.currentSpeed > horse.maxSpeed, 'Horse speed should exceed normal max during sprint');

  // 2. Sailing Ship Wind Vector Test
  const ship = new SailingShipPhysics();
  ship.windDirection = new Vector3(1, 0, 0);
  const thrustWithWind = ship.computeThrust(new Vector3(1, 0, 0));
  Assert.isTrue(thrustWithWind.x > 0, 'Ship should generate forward thrust sailing with the wind');

  const thrustHeadwind = ship.computeThrust(new Vector3(-1, 0, 0));
  Assert.isTrue(thrustHeadwind.length() === 0, 'Ship should generate 0 thrust sailing directly into headwind deadzone');

  // 3. Squad Formation Slots Test
  const squad = new SquadLeader();
  squad.addMember({ id: 1, position: new Vector2(), role: 'LEADER' });
  squad.addMember({ id: 2, position: new Vector2(), role: 'ASSAULT' });
  squad.addMember({ id: 3, position: new Vector2(), role: 'ASSAULT' });
  squad.formation = FormationType.WEDGE;

  const slots = squad.computeFormationSlots(new Vector2(100, 100), new Vector2(0, 1));
  Assert.isTrue(slots.size === 3, 'Squad failed to compute formation slots for 3 members');

  // 4. Cover Point Evaluator Test
  const covers: CoverPoint[] = [
    { position: new Vector2(50, 0), normal: new Vector2(-1, 0), isHighCover: true, score: 0 },
    { position: new Vector2(0, 50), normal: new Vector2(0, 1), isHighCover: false, score: 0 }
  ];
  const bestCover = CoverPointEvaluator.evaluateCover(covers, new Vector2(100, 0), new Vector2(0, 0));
  Assert.isTrue(bestCover !== null, 'Cover point evaluator failed to find valid cover');

  console.log('✓ All Vehicle, Mount & Squad Tactics tests passed successfully.');
}
