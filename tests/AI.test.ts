/**
 * AI.test.ts
 * Tests for Behavior Trees, GOAP Planning, and A* Shortest Path Pathfinding.
 */

import { BehaviorTree } from '../src/ai/behavior_tree/BehaviorTree';
import { BTSequence } from '../src/ai/behavior_tree/BTSequence';
import { BTSelector } from '../src/ai/behavior_tree/BTSelector';
import { BTCondition, BTAction } from '../src/ai/behavior_tree/BTAction';
import { NodeStatus } from '../src/ai/behavior_tree/BTNode';
import { WorldState } from '../src/ai/goap/WorldState';
import { GoapGoal } from '../src/ai/goap/GoapGoal';
import { GoapAction } from '../src/ai/goap/GoapAction';
import { GoapPlanner } from '../src/ai/goap/GoapPlanner';
import { AStar } from '../src/ai/pathfinding/AStar';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

class GatherWoodAction extends GoapAction {
  constructor() {
    super('GatherWood', 1.0);
    this.setPrecondition('hasAxe', true);
    this.setEffect('hasWood', true);
  }
  public execute() { return true; }
}

class CraftAxeAction extends GoapAction {
  constructor() {
    super('CraftAxe', 2.0);
    this.setPrecondition('hasFlint', true);
    this.setEffect('hasAxe', true);
  }
  public execute() { return true; }
}

export function runAITests(): void {
  console.log('--- Running AI Tests ---');

  // 1. Behavior Tree Sequence & Selector Test
  let sequenceActionExecuted = false;
  const bt = new BehaviorTree(
    new BTSequence([
      new BTCondition(() => true),
      new BTAction(() => {
        sequenceActionExecuted = true;
        return NodeStatus.SUCCESS;
      })
    ])
  );

  const status = bt.update(0.1);
  Assert.isTrue(status === NodeStatus.SUCCESS && sequenceActionExecuted, 'BehaviorTree execution failed');

  // 2. GOAP Planner Test
  const current = new WorldState().set('hasFlint', true).set('hasAxe', false).set('hasWood', false);
  const goal = new GoapGoal('BuildShelter').setGoal('hasWood', true);
  const plan = GoapPlanner.plan({}, current, goal, [new GatherWoodAction(), new CraftAxeAction()]);

  Assert.isTrue(plan !== null && plan.length === 2, 'GOAP planner failed to construct multi-step action plan');
  Assert.isTrue(plan![0].name === 'CraftAxe' && plan![1].name === 'GatherWood', 'GOAP plan sequence incorrect');

  // 3. A* Pathfinding Test
  const grid = [
    [0, 0, 0, 0],
    [0, 1, 1, 0],
    [0, 0, 0, 0]
  ];

  const path = AStar.findPath(grid, 0, 0, 3, 0);
  Assert.isTrue(path !== null && path.length > 0, 'A* pathfinding failed to navigate around obstacles');
  Assert.isTrue(path![path!.length - 1].x === 3 && path![path!.length - 1].y === 0, 'A* did not reach goal destination');

  console.log('✓ All AI tests passed successfully.');
}
