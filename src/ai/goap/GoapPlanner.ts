/**
 * GoapPlanner.ts
 * Backward A* search planner over action graph to find optimal sequence of actions satisfying goal.
 */

import { WorldState } from './WorldState';
import { GoapAction } from './GoapAction';
import { GoapGoal } from './GoapGoal';
import { PriorityQueue } from '../../core/collections/PriorityQueue';

interface PlanNode {
  parent: PlanNode | null;
  action: GoapAction | null;
  state: WorldState;
  runningCost: number;
}

export class GoapPlanner {
  public static plan(
    agent: any,
    currentState: WorldState,
    goal: GoapGoal,
    availableActions: GoapAction[]
  ): GoapAction[] | null {
    if (currentState.satisfies(goal.desiredState)) {
      return []; // Already satisfied
    }

    const openQueue = new PriorityQueue<PlanNode>((a, b) => a.runningCost - b.runningCost);

    const root: PlanNode = {
      parent: null,
      action: null,
      state: currentState.clone(),
      runningCost: 0
    };

    openQueue.push(root);

    while (!openQueue.isEmpty()) {
      const current = openQueue.pop()!;

      if (current.state.satisfies(goal.desiredState)) {
        // Goal achieved! Reconstruct action chain
        const plan: GoapAction[] = [];
        let node: PlanNode | null = current;
        while (node && node.action) {
          plan.unshift(node.action);
          node = node.parent;
        }
        return plan;
      }

      for (let i = 0; i < availableActions.length; i++) {
        const action = availableActions[i];

        if (action.checkProceduralPrecondition(agent)) {
          if (current.state.satisfies(action.preconditions)) {
            const nextState = current.state.apply(action.effects);

            const nextNode: PlanNode = {
              parent: current,
              action: action,
              state: nextState,
              runningCost: current.runningCost + action.cost
            };

            openQueue.push(nextNode);
          }
        }
      }
    }

    return null; // No valid plan found
  }
}
