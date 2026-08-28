/**
 * BTSequence.ts
 * Composite node that executes children in order.
 * Returns SUCCESS only if ALL children succeed (logical AND).
 * Returns FAILURE immediately if any child fails.
 * Returns RUNNING if a child is currently running.
 */

import { BTNode, NodeStatus } from './BTNode';
import { Blackboard } from './Blackboard';

export class BTSequence extends BTNode {
  public children: BTNode[];
  private currentChildIdx: number = 0;

  constructor(children: BTNode[] = []) {
    super();
    this.children = children;
  }

  public addChild(node: BTNode): this {
    this.children.push(node);
    return this;
  }

  public tick(blackboard: Blackboard, deltaTime: number): NodeStatus {
    for (let i = this.currentChildIdx; i < this.children.length; i++) {
      const status = this.children[i].tick(blackboard, deltaTime);

      if (status === NodeStatus.RUNNING) {
        this.currentChildIdx = i;
        return NodeStatus.RUNNING;
      }

      if (status === NodeStatus.FAILURE) {
        this.currentChildIdx = 0;
        return NodeStatus.FAILURE;
      }
    }

    this.currentChildIdx = 0;
    return NodeStatus.SUCCESS;
  }
}
