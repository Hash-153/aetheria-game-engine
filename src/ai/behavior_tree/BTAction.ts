/**
 * BTAction.ts & BTCondition.ts
 * Leaf nodes executing custom behaviors and predicate condition queries.
 */

import { BTNode, NodeStatus } from './BTNode';
import { Blackboard } from './Blackboard';

export class BTAction extends BTNode {
  private actionFn: (blackboard: Blackboard, deltaTime: number) => NodeStatus;

  constructor(actionFn: (blackboard: Blackboard, deltaTime: number) => NodeStatus) {
    super();
    this.actionFn = actionFn;
  }

  public tick(blackboard: Blackboard, deltaTime: number): NodeStatus {
    return this.actionFn(blackboard, deltaTime);
  }
}

export class BTCondition extends BTNode {
  private predicate: (blackboard: Blackboard) => boolean;

  constructor(predicate: (blackboard: Blackboard) => boolean) {
    super();
    this.predicate = predicate;
  }

  public tick(blackboard: Blackboard, deltaTime: number): NodeStatus {
    return this.predicate(blackboard) ? NodeStatus.SUCCESS : NodeStatus.FAILURE;
  }
}
