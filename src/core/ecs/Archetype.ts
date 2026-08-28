/**
 * Archetype.ts
 * Memory storage structure for all entities sharing the exact same component signature (BitSet).
 * Stores component instances in contiguous arrays (columns) for CPU cache-friendly iteration.
 */

import { BitSet } from './BitSet';
import { EntityId } from './Entity';
import { Component, ComponentTypeId } from './Component';

export class Archetype {
  public readonly mask: BitSet;
  public readonly key: string;
  public readonly entities: EntityId[] = [];
  public readonly entityIndexMap: Map<EntityId, number> = new Map();
  public readonly componentColumns: Map<ComponentTypeId, Component[]> = new Map();

  // Edge transitions in archetype graph for fast component addition/removal
  public readonly addEdges: Map<ComponentTypeId, Archetype> = new Map();
  public readonly removeEdges: Map<ComponentTypeId, Archetype> = new Map();

  constructor(mask: BitSet) {
    this.mask = mask.clone();
    this.key = mask.toKey();
  }

  public get size(): number {
    return this.entities.length;
  }

  public hasComponent(typeId: ComponentTypeId): boolean {
    return this.mask.get(typeId);
  }

  public addEntity(entityId: EntityId, components: Map<ComponentTypeId, Component>): number {
    const row = this.entities.length;
    this.entities.push(entityId);
    this.entityIndexMap.set(entityId, row);

    for (const [typeId, comp] of components) {
      let col = this.componentColumns.get(typeId);
      if (!col) {
        col = [];
        this.componentColumns.set(typeId, col);
      }
      col.push(comp);
    }

    return row;
  }

  public removeEntity(entityId: EntityId): Map<ComponentTypeId, Component> | null {
    const row = this.entityIndexMap.get(entityId);
    if (row === undefined) return null;

    const lastRow = this.entities.length - 1;
    const lastEntityId = this.entities[lastRow];

    const removedComponents = new Map<ComponentTypeId, Component>();

    for (const [typeId, col] of this.componentColumns) {
      removedComponents.set(typeId, col[row]);
      // Swap with last element and pop
      col[row] = col[lastRow];
      col.pop();
    }

    this.entities[row] = lastEntityId;
    this.entityIndexMap.set(lastEntityId, row);

    this.entities.pop();
    this.entityIndexMap.delete(entityId);

    return removedComponents;
  }

  public getComponent<T extends Component>(entityId: EntityId, typeId: ComponentTypeId): T | undefined {
    const row = this.entityIndexMap.get(entityId);
    if (row === undefined) return undefined;

    const col = this.componentColumns.get(typeId);
    if (!col) return undefined;

    return col[row] as T;
  }

  public getComponentColumn<T extends Component>(typeId: ComponentTypeId): T[] | undefined {
    return this.componentColumns.get(typeId) as T[] | undefined;
  }

  public clear(): void {
    this.entities.length = 0;
    this.entityIndexMap.clear();
    for (const col of this.componentColumns.values()) {
      col.length = 0;
    }
  }
}
