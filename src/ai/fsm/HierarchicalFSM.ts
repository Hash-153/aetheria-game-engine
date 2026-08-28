/**
 * HierarchicalFSM.ts
 * Hierarchical Finite State Machine allowing states to host their own nested sub-state machines.
 */

import { State } from './State';
import { StateMachine } from './StateMachine';

export class HierarchicalState<TOwner = any> implements State<TOwner> {
  public name: string;
  public subFSM: StateMachine<TOwner>;

  constructor(name: string, owner: TOwner) {
    this.name = name;
    this.subFSM = new StateMachine<TOwner>(owner);
  }

  public onEnter(owner: TOwner): void {
    if (this.subFSM.currentState && this.subFSM.currentState.onEnter) {
      this.subFSM.currentState.onEnter(owner);
    }
  }

  public onUpdate(owner: TOwner, deltaTime: number): void {
    this.subFSM.update(deltaTime);
  }

  public onExit(owner: TOwner): void {
    if (this.subFSM.currentState && this.subFSM.currentState.onExit) {
      this.subFSM.currentState.onExit(owner);
    }
  }
}
