/**
 * HTNTask.ts & HTNMethod.ts
 * Hierarchical Task Network (HTN) Tasks and Decomposition Methods.
 */

import { WorldState } from '../goap/WorldState';

export abstract class HTNTask {
  public name: string;
  public isPrimitive: boolean;

  constructor(name: string, isPrimitive: boolean) {
    this.name = name;
    this.isPrimitive = isPrimitive;
  }
}

export class HTNPrimitiveTask extends HTNTask {
  public preconditions: WorldState = new WorldState();
  public effects: WorldState = new WorldState();
  public cost: number = 1.0;
  public execute: (agent: any) => boolean;

  constructor(name: string, cost: number = 1.0, execute: (agent: any) => boolean = () => true) {
    super(name, true);
    this.cost = cost;
    this.execute = execute;
  }

  public setPrecondition(key: string, value: any): this {
    this.preconditions.set(key, value);
    return this;
  }

  public setEffect(key: string, value: any): this {
    this.effects.set(key, value);
    return this;
  }
}

export class HTNMethod {
  public name: string;
  public preconditions: WorldState = new WorldState();
  public subtasks: HTNTask[] = [];

  constructor(name: string) {
    this.name = name;
  }

  public setPrecondition(key: string, value: any): this {
    this.preconditions.set(key, value);
    return this;
  }

  public addSubtask(task: HTNTask): this {
    this.subtasks.push(task);
    return this;
  }
}

export class HTNCompoundTask extends HTNTask {
  public methods: HTNMethod[] = [];

  constructor(name: string) {
    super(name, false);
  }

  public addMethod(method: HTNMethod): this {
    this.methods.push(method);
    return this;
  }
}
