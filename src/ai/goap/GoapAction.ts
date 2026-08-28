/**
 * GoapAction.ts
 * Atomic action with preconditions, effects, and procedural cost.
 */

import { WorldState } from './WorldState';

export abstract class GoapAction {
  public name: string;
  public cost: number = 1.0;
  public preconditions: WorldState = new WorldState();
  public effects: WorldState = new WorldState();

  constructor(name: string, cost: number = 1.0) {
    this.name = name;
    this.cost = cost;
  }

  public setPrecondition(key: string, value: any): this {
    this.preconditions.set(key, value);
    return this;
  }

  public setEffect(key: string, value: any): this {
    this.effects.set(key, value);
    return this;
  }

  /** Checks if action can procedurally execute given current agent context */
  public checkProceduralPrecondition(agent: any): boolean {
    return true;
  }

  public abstract execute(agent: any, deltaTime: number): boolean; // Returns true when completed
}
