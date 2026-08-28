/**
 * Query.ts
 * Bitmask-accelerated query matching system.
 * Filters archetypes based on All (required), Any (optional union), and None (excluded) component criteria.
 */

import { BitSet } from './BitSet';
import { Archetype } from './Archetype';
import { EntityId } from './Entity';
import { Component, ComponentConstructor, ComponentRegistry, ComponentTypeId } from './Component';

export interface QueryDescription {
  all?: ComponentConstructor<any>[];
  any?: ComponentConstructor<any>[];
  none?: ComponentConstructor<any>[];
}

export class Query {
  public readonly allMask: BitSet;
  public readonly anyMask: BitSet;
  public readonly noneMask: BitSet;

  public readonly matchingArchetypes: Archetype[] = [];
  private cachedEntities: EntityId[] = [];
  private isDirty: boolean = true;

  constructor(desc: QueryDescription) {
    this.allMask = new BitSet();
    this.anyMask = new BitSet();
    this.noneMask = new BitSet();

    if (desc.all) {
      for (const ctor of desc.all) {
        this.allMask.set(ComponentRegistry.getTypeId(ctor), true);
      }
    }

    if (desc.any) {
      for (const ctor of desc.any) {
        this.anyMask.set(ComponentRegistry.getTypeId(ctor), true);
      }
    }

    if (desc.none) {
      for (const ctor of desc.none) {
        this.noneMask.set(ComponentRegistry.getTypeId(ctor), true);
      }
    }
  }

  /** Evaluates if an archetype satisfies this query */
  public matchesArchetype(archetype: Archetype): boolean {
    const mask = archetype.mask;

    // Must contain ALL required components
    if (!this.allMask.isEmpty() && !mask.containsAll(this.allMask)) {
      return false;
    }

    // Must NOT contain ANY excluded components
    if (!this.noneMask.isEmpty() && mask.intersects(this.noneMask)) {
      return false;
    }

    // If ANY mask is specified, must contain at least one
    if (!this.anyMask.isEmpty() && !mask.intersects(this.anyMask)) {
      return false;
    }

    return true;
  }

  public registerArchetype(archetype: Archetype): void {
    if (this.matchesArchetype(archetype)) {
      if (!this.matchingArchetypes.includes(archetype)) {
        this.matchingArchetypes.push(archetype);
        this.isDirty = true;
      }
    }
  }

  public markDirty(): void {
    this.isDirty = true;
  }

  /** Iterates over all matching entities */
  public forEach(callback: (entityId: EntityId) => void): void {
    for (let i = 0; i < this.matchingArchetypes.length; i++) {
      const arch = this.matchingArchetypes[i];
      const entities = arch.entities;
      for (let j = 0; j < entities.length; j++) {
        callback(entities[j]);
      }
    }
  }

  /** Retrieves all entities matching this query */
  public getEntities(): readonly EntityId[] {
    if (this.isDirty) {
      this.cachedEntities.length = 0;
      for (let i = 0; i < this.matchingArchetypes.length; i++) {
        const arch = this.matchingArchetypes[i];
        for (let j = 0; j < arch.entities.length; j++) {
          this.cachedEntities.push(arch.entities[j]);
        }
      }
      this.isDirty = false;
    }
    return this.cachedEntities;
  }

  public get count(): number {
    let total = 0;
    for (let i = 0; i < this.matchingArchetypes.length; i++) {
      total += this.matchingArchetypes[i].size;
    }
    return total;
  }
}
