/**
 * StateMachine.ts
 * Finite State Machine manager with guarded transitions and lifecycle hooks.
 */

import { State } from './State';
import { Component } from '../../core/ecs/Component';

export interface Transition<TOwner = any> {
  fromState: string;
  toState: string;
  condition: (owner: TOwner) => boolean;
}

export class StateMachine<TOwner = any> implements Component {
  public owner: TOwner;
  public states = new Map<string, State<TOwner>>();
  public transitions: Transition<TOwner>[] = [];
  public currentState: State<TOwner> | null = null;
  public previousState: State<TOwner> | null = null;

  constructor(owner: TOwner) {
    this.owner = owner;
  }

  public addState(state: State<TOwner>): this {
    this.states.set(state.name, state);
    return this;
  }

  public addTransition(fromState: string, toState: string, condition: (owner: TOwner) => boolean): this {
    this.transitions.push({ fromState, toState, condition });
    return this;
  }

  public setState(name: string): boolean {
    const nextState = this.states.get(name);
    if (!nextState || nextState === this.currentState) return false;

    if (this.currentState && this.currentState.onExit) {
      this.currentState.onExit(this.owner);
    }

    this.previousState = this.currentState;
    this.currentState = nextState;

    if (this.currentState.onEnter) {
      this.currentState.onEnter(this.owner);
    }

    return true;
  }

  public update(deltaTime: number): void {
    if (!this.currentState) return;

    // Check transitions
    for (let i = 0; i < this.transitions.length; i++) {
      const t = this.transitions[i];
      if (t.fromState === '*' || t.fromState === this.currentState.name) {
        if (t.condition(this.owner)) {
          this.setState(t.toState);
          break;
        }
      }
    }

    if (this.currentState && this.currentState.onUpdate) {
      this.currentState.onUpdate(this.owner, deltaTime);
    }
  }
}
