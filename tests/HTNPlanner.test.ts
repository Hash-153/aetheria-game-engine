/**
 * HTNPlanner.test.ts & UtilityAI.test.ts
 * Tests for Hierarchical Task Network (HTN) decomposition and Utility AI scoring curves.
 */

import { HTNPrimitiveTask, HTNCompoundTask, HTNMethod } from '../src/ai/htn/HTNTask';
import { HTNPlanner } from '../src/ai/htn/HTNPlanner';
import { WorldState } from '../src/ai/goap/WorldState';
import { UtilityCurve, CurveType } from '../src/ai/utility_ai/UtilityCurve';
import { Consideration, UtilityAction } from '../src/ai/utility_ai/UtilityAction';
import { UtilityBrain } from '../src/ai/utility_ai/UtilityBrain';
import { Assert } from '../src/core/diagnostics/Assert';

export function runHTNAndUtilityTests(): void {
  console.log('--- Running HTN & Utility AI Tests ---');

  // 1. HTN Planning Test
  const root = new HTNCompoundTask('DefendCastle');
  const methodMelee = new HTNMethod('MeleeEngage');
  methodMelee.setPrecondition('enemyClose', true);

  const drawSword = new HTNPrimitiveTask('DrawSword').setEffect('weaponDrawn', true);
  const strike = new HTNPrimitiveTask('MeleeStrike').setPrecondition('weaponDrawn', true).setEffect('enemyDead', true);
  methodMelee.addSubtask(drawSword);
  methodMelee.addSubtask(strike);

  root.addMethod(methodMelee);

  const state = new WorldState().set('enemyClose', true).set('weaponDrawn', false);
  const plan = HTNPlanner.plan(state, [root]);

  Assert.isTrue(plan !== null && plan.length === 2, 'HTN Planner failed to decompose compound task');
  Assert.isTrue(plan![0].name === 'DrawSword' && plan![1].name === 'MeleeStrike', 'HTN Plan task sequence mismatch');

  // 2. Utility AI Curve Evaluation Test
  const curve = new UtilityCurve(CurveType.POLYNOMIAL, 1.0, 2.0); // y = x^2
  Assert.isTrue(Math.abs(curve.evaluate(0.5) - 0.25) < 0.001, 'Utility quadratic polynomial evaluation failed');

  // 3. Utility Brain Action Picker Test
  const brain = new UtilityBrain<{ health: number }>();
  const healAction = new UtilityAction<{ health: number }>('Heal', 1.0, () => true);
  healAction.addConsideration(new Consideration('LowHealth', new UtilityCurve(CurveType.LINEAR, -1.0, 1.0, 0.0, 1.0), ctx => ctx.health)); // Higher score when health is low

  brain.addAction(healAction);
  brain.update({ health: 0.2 }, 0.016);
  Assert.isTrue(brain.currentAction === healAction, 'Utility Brain failed to select highest utility action');

  console.log('✓ All HTN & Utility AI tests passed successfully.');
}
