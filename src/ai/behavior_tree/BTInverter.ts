/**
 * BTInverter.ts
 * Decorator node that inverts the result of its child: SUCCESS -> FAILURE, FAILURE -> SUCCESS.
 */

import { BTNode, NodeStatus } from './BTNode';
import { Blackboard } from './Blackboard';

export class BTInverter extends BTNode {
  public child: BTNode;

  constructor(child: BTNode) {
    super();
    this.child = child;
  }

  public tick(blackboard: Blackboard, deltaTime: number): NodeStatus {
    const status = this.child.tick(blackboard, deltaTime);

    if (status === NodeStatus.SUCCESS) {
      return NodeStatus.FAILURE;
    }
    if (status === NodeStatus.FAILURE) {
      return NodeStatus.SUCCESS;
    }

    return NodeStatus.RUNNING;
  }
}
