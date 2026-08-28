/**
 * BehaviorTree.ts
 * Root Behavior Tree component managing the tree root, blackboard state, and tick execution.
 */

import { Component } from '../../core/ecs/Component';
import { BTNode, NodeStatus } from './BTNode';
import { Blackboard } from './Blackboard';

export class BehaviorTree implements Component {
  public root: BTNode;
  public blackboard: Blackboard;
  public lastStatus: NodeStatus = NodeStatus.SUCCESS;
  public isPaused: boolean = false;

  constructor(root: BTNode, blackboard?: Blackboard) {
    this.root = root;
    this.blackboard = blackboard || new Blackboard();
  }

  public update(deltaTime: number): NodeStatus {
    if (this.isPaused) return this.lastStatus;
    this.lastStatus = this.root.tick(this.blackboard, deltaTime);
    return this.lastStatus;
  }
}
