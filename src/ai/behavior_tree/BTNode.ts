/**
 * BTNode.ts
 * Base Behavior Tree Node and execution status enum.
 */

import { Blackboard } from './Blackboard';

export enum NodeStatus {
  SUCCESS = 0,
  FAILURE = 1,
  RUNNING = 2
}

export abstract class BTNode {
  public abstract tick(blackboard: Blackboard, deltaTime: number): NodeStatus;
}
