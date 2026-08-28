/**
 * WorldState.ts
 * Key-value state representation for Goal-Oriented Action Planning (GOAP).
 */

export class WorldState {
  private states = new Map<string, any>();

  public set(key: string, value: any): this {
    this.states.set(key, value);
    return this;
  }

  public get(key: string): any {
    return this.states.get(key);
  }

  public has(key: string): boolean {
    return this.states.has(key);
  }

  public clone(): WorldState {
    const ws = new WorldState();
    for (const [k, v] of this.states) {
      ws.set(k, v);
    }
    return ws;
  }

  /** Checks if this state satisfies all requirements of a goal state */
  public satisfies(goal: WorldState): boolean {
    for (const [k, v] of goal.states) {
      if (this.states.get(k) !== v) {
        return false;
      }
    }
    return true;
  }

  public apply(effects: WorldState): WorldState {
    const result = this.clone();
    for (const [k, v] of effects.states) {
      result.set(k, v);
    }
    return result;
  }

  public getDifferenceCount(target: WorldState): number {
    let diff = 0;
    for (const [k, v] of target.states) {
      if (this.states.get(k) !== v) {
        diff++;
      }
    }
    return diff;
  }
}
