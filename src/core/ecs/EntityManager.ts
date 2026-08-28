/**
 * EntityManager.ts
 * Manages entity allocation, generational indexing, and recycling of freed entity IDs.
 */

import { Entity, EntityId } from './Entity';

export class EntityManager {
  private generations: Uint16Array;
  private freeIndices: number[] = [];
  private activeCount: number = 0;
  private maxCapacity: number;

  constructor(initialCapacity: number = 4096) {
    this.maxCapacity = initialCapacity;
    this.generations = new Uint16Array(initialCapacity);
  }

  public create(): EntityId {
    let index: number;
    if (this.freeIndices.length > 0) {
      index = this.freeIndices.pop()!;
    } else {
      index = this.activeCount;
      if (index >= this.maxCapacity) {
        this.growCapacity(this.maxCapacity * 2);
      }
    }

    const gen = this.generations[index];
    this.activeCount++;
    return Entity.create(index, gen);
  }

  public destroy(entityId: EntityId): boolean {
    if (!this.isAlive(entityId)) return false;

    const index = Entity.getIndex(entityId);
    this.generations[index] = (this.generations[index] + 1) & 0xfff; // Increment generation
    this.freeIndices.push(index);
    this.activeCount--;

    return true;
  }

  public isAlive(entityId: EntityId): boolean {
    const index = Entity.getIndex(entityId);
    const gen = Entity.getGeneration(entityId);

    if (index >= this.maxCapacity) return false;
    return this.generations[index] === gen;
  }

  public get aliveCount(): number {
    return this.activeCount;
  }

  public clear(): void {
    this.activeCount = 0;
    this.freeIndices.length = 0;
    this.generations.fill(0);
  }

  private growCapacity(newCapacity: number): void {
    const newGenerations = new Uint16Array(newCapacity);
    newGenerations.set(this.generations);
    this.generations = newGenerations;
    this.maxCapacity = newCapacity;
  }
}
