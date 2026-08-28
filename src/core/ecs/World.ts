/**
 * World.ts
 * Central ECS coordinator. Combines EntityManager, Archetype Graph, Queries,
 * System Scheduling, CommandBuffers, and Singleton Resources.
 */

import { Entity, EntityId } from './Entity';
import { Component, ComponentConstructor, ComponentRegistry, ComponentTypeId } from './Component';
import { Archetype } from './Archetype';
import { BitSet } from './BitSet';
import { Query, QueryDescription } from './Query';
import { EntityManager } from './EntityManager';
import { SystemManager } from './SystemManager';
import { System, SystemPhase } from './System';
import { CommandBuffer } from './CommandBuffer';

export class World {
  public readonly entityManager: EntityManager;
  public readonly systemManager: SystemManager;
  public readonly commandBuffer: CommandBuffer;

  private archetypes: Map<string, Archetype> = new Map();
  private entityArchetypeMap: Map<EntityId, Archetype> = new Map();
  private emptyArchetype: Archetype;
  private queries: Query[] = [];
  private resources: Map<any, any> = new Map();

  constructor() {
    this.entityManager = new EntityManager();
    this.systemManager = new SystemManager(this);
    this.commandBuffer = new CommandBuffer();

    const emptyMask = new BitSet();
    this.emptyArchetype = new Archetype(emptyMask);
    this.archetypes.set(this.emptyArchetype.key, this.emptyArchetype);
  }

  /** Creates a new entity */
  public createEntity(): EntityId {
    const id = this.entityManager.create();
    this.emptyArchetype.addEntity(id, new Map());
    this.entityArchetypeMap.set(id, this.emptyArchetype);
    return id;
  }

  /** Destroys an existing entity */
  public destroyEntity(entityId: EntityId): boolean {
    if (!this.entityManager.isAlive(entityId)) return false;

    const archetype = this.entityArchetypeMap.get(entityId);
    if (archetype) {
      archetype.removeEntity(entityId);
      this.entityArchetypeMap.delete(entityId);
    }

    this.markQueriesDirty();
    return this.entityManager.destroy(entityId);
  }

  /** Checks if entity is valid and active */
  public isAlive(entityId: EntityId): boolean {
    return this.entityManager.isAlive(entityId);
  }

  /** Adds a component to an entity */
  public addComponent<T extends Component>(entityId: EntityId, component: T): this {
    if (!this.entityManager.isAlive(entityId)) return this;

    const currentArchetype = this.entityArchetypeMap.get(entityId);
    if (!currentArchetype) return this;

    const ctor = component.constructor as ComponentConstructor<T>;
    const typeId = ComponentRegistry.getTypeId(ctor);

    if (currentArchetype.hasComponent(typeId)) {
      // Component already present; overwrite in place
      const col = currentArchetype.componentColumns.get(typeId);
      const row = currentArchetype.entityIndexMap.get(entityId);
      if (col && row !== undefined) {
        col[row] = component;
      }
      return this;
    }

    // Traverse or create next archetype in graph
    let targetArchetype = currentArchetype.addEdges.get(typeId);
    if (!targetArchetype) {
      const newMask = currentArchetype.mask.clone().set(typeId, true);
      targetArchetype = this.getOrCreateArchetype(newMask);
      currentArchetype.addEdges.set(typeId, targetArchetype);
      targetArchetype.removeEdges.set(typeId, currentArchetype);
    }

    // Move entity and existing components
    const existingComponents = currentArchetype.removeEntity(entityId) || new Map();
    existingComponents.set(typeId, component);
    targetArchetype.addEntity(entityId, existingComponents);
    this.entityArchetypeMap.set(entityId, targetArchetype);

    this.markQueriesDirty();
    return this;
  }

  /** Removes a component from an entity */
  public removeComponent<T extends Component>(
    entityId: EntityId,
    componentCtor: ComponentConstructor<T>
  ): boolean {
    if (!this.entityManager.isAlive(entityId)) return false;

    const currentArchetype = this.entityArchetypeMap.get(entityId);
    if (!currentArchetype) return false;

    const typeId = ComponentRegistry.getTypeId(componentCtor);
    if (!currentArchetype.hasComponent(typeId)) return false;

    let targetArchetype = currentArchetype.removeEdges.get(typeId);
    if (!targetArchetype) {
      const newMask = currentArchetype.mask.clone().set(typeId, false);
      targetArchetype = this.getOrCreateArchetype(newMask);
      currentArchetype.removeEdges.set(typeId, targetArchetype);
      targetArchetype.addEdges.set(typeId, currentArchetype);
    }

    const existingComponents = currentArchetype.removeEntity(entityId);
    if (existingComponents) {
      existingComponents.delete(typeId);
      targetArchetype.addEntity(entityId, existingComponents);
      this.entityArchetypeMap.set(entityId, targetArchetype);
    }

    this.markQueriesDirty();
    return true;
  }

  /** Retrieves a component instance from an entity */
  public getComponent<T extends Component>(
    entityId: EntityId,
    componentCtor: ComponentConstructor<T>
  ): T | undefined {
    const archetype = this.entityArchetypeMap.get(entityId);
    if (!archetype) return undefined;

    const typeId = ComponentRegistry.getTypeId(componentCtor);
    return archetype.getComponent<T>(entityId, typeId);
  }

  /** Checks if entity possesses component */
  public hasComponent<T extends Component>(
    entityId: EntityId,
    componentCtor: ComponentConstructor<T>
  ): boolean {
    const archetype = this.entityArchetypeMap.get(entityId);
    if (!archetype) return false;

    const typeId = ComponentRegistry.getTypeId(componentCtor);
    return archetype.hasComponent(typeId);
  }

  /** Creates and registers a component query */
  public createQuery(description: QueryDescription): Query {
    const query = new Query(description);
    for (const arch of this.archetypes.values()) {
      query.registerArchetype(arch);
    }
    this.queries.push(query);
    return query;
  }

  /** Registers a system into the world */
  public registerSystem<T extends System>(system: T): T {
    return this.systemManager.register(system);
  }

  /** Singleton resource storage */
  public setResource<T>(resource: T, key?: any): void {
    const lookup = key || (resource as any).constructor;
    this.resources.set(lookup, resource);
  }

  public getResource<T>(key: new (...args: any[]) => T): T | undefined {
    return this.resources.get(key) as T | undefined;
  }

  public addSystem<T extends System>(system: T): T {
    return this.systemManager.register(system);
  }

  /** Executes frame update for all systems */
  public update(deltaTime: number): void {
    this.systemManager.updatePhase(SystemPhase.PRE_UPDATE, deltaTime);
    this.commandBuffer.flush(this);

    this.systemManager.updatePhase(SystemPhase.UPDATE, deltaTime);
    this.commandBuffer.flush(this);

    this.systemManager.updatePhase(SystemPhase.POST_UPDATE, deltaTime);
    this.commandBuffer.flush(this);
  }

  public fixedUpdate(fixedDeltaTime: number): void {
    this.systemManager.updatePhase(SystemPhase.FIXED_UPDATE, fixedDeltaTime);
    this.commandBuffer.flush(this);
  }

  public render(deltaTime: number): void {
    this.systemManager.updatePhase(SystemPhase.RENDER_UPDATE, deltaTime);
    this.commandBuffer.flush(this);
  }

  private getOrCreateArchetype(mask: BitSet): Archetype {
    const key = mask.toKey();
    let arch = this.archetypes.get(key);
    if (!arch) {
      arch = new Archetype(mask);
      this.archetypes.set(key, arch);
      for (const query of this.queries) {
        query.registerArchetype(arch);
      }
    }
    return arch;
  }

  private markQueriesDirty(): void {
    for (let i = 0; i < this.queries.length; i++) {
      this.queries[i].markDirty();
    }
  }

  public get entityCount(): number {
    return this.entityManager.aliveCount;
  }

  public getEntityCount(): number {
    return this.entityManager.aliveCount;
  }

  public clear(): void {
    for (const arch of this.archetypes.values()) {
      arch.clear();
    }
    this.entityArchetypeMap.clear();
    this.entityManager.clear();
    this.markQueriesDirty();
  }
}
