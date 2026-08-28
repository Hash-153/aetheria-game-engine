/**
 * GoapGoal.ts
 * Desired goal condition and evaluation priority.
 */

import { WorldState } from './WorldState';

export class GoapGoal {
  public name: string;
  public priority: number;
  public desiredState: WorldState = new WorldState();

  constructor(name: string, priority: number = 1.0) {
    this.name = name;
    this.priority = priority;
  }

  public setGoal(key: string, value: any): this {
    this.desiredState.set(key, value);
    return this;
  }

  public isValid(agent: any): boolean {
    return true;
  }
}
