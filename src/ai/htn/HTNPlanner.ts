/**
 * HTNPlanner.ts
 * Hierarchical Task Network (HTN) Forward-Search Planner.
 * Recursively decomposes compound goals into concrete primitive actions.
 */

import { WorldState } from '../goap/WorldState';
import { HTNTask, HTNPrimitiveTask, HTNCompoundTask } from './HTNTask';

export class HTNPlanner {
  public static plan(
    initialState: WorldState,
    rootTasks: HTNTask[]
  ): HTNPrimitiveTask[] | null {
    const finalPlan: HTNPrimitiveTask[] = [];
    const tasksToProcess = [...rootTasks];
    let currentState = initialState.clone();

    while (tasksToProcess.length > 0) {
      const currentTask = tasksToProcess.shift()!;

      if (currentTask.isPrimitive) {
        const prim = currentTask as HTNPrimitiveTask;
        if (currentState.satisfies(prim.preconditions)) {
          currentState = currentState.apply(prim.effects);
          finalPlan.push(prim);
        } else {
          return null; // Precondition failure
        }
      } else {
        const comp = currentTask as HTNCompoundTask;
        let decomposed = false;

        for (const method of comp.methods) {
          if (currentState.satisfies(method.preconditions)) {
            // Prepend method subtasks to front of processing queue
            tasksToProcess.unshift(...method.subtasks);
            decomposed = true;
            break;
          }
        }

        if (!decomposed) {
          return null; // No valid method satisfied
        }
      }
    }

    return finalPlan;
  }
}
