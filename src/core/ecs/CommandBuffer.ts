/**
 * CommandBuffer.ts
 * Deferred structural mutation buffer for ECS World.
 * Queues entity creations, deletions, and component additions/removals
 * during system execution to be safely flushed in a batch.
 */

import { EntityId } from './Entity';
import { Component, ComponentConstructor } from './Component';
import { World } from './World';

type Command =
  | { type: 'spawn'; entityId: EntityId; components: Component[] }
  | { type: 'destroy'; entityId: EntityId }
  | { type: 'addComponent'; entityId: EntityId; component: Component }
  | { type: 'removeComponent'; entityId: EntityId; componentCtor: ComponentConstructor<any> };

export class CommandBuffer {
  private commands: Command[] = [];

  public spawn(entityId: EntityId, ...components: Component[]): void {
    this.commands.push({ type: 'spawn', entityId, components });
  }

  public destroy(entityId: EntityId): void {
    this.commands.push({ type: 'destroy', entityId });
  }

  public addComponent(entityId: EntityId, component: Component): void {
    this.commands.push({ type: 'addComponent', entityId, component });
  }

  public removeComponent(entityId: EntityId, componentCtor: ComponentConstructor<any>): void {
    this.commands.push({ type: 'removeComponent', entityId, componentCtor });
  }

  public flush(world: World): void {
    for (let i = 0; i < this.commands.length; i++) {
      const cmd = this.commands[i];
      switch (cmd.type) {
        case 'spawn':
          for (const comp of cmd.components) {
            world.addComponent(cmd.entityId, comp);
          }
          break;
        case 'destroy':
          world.destroyEntity(cmd.entityId);
          break;
        case 'addComponent':
          world.addComponent(cmd.entityId, cmd.component);
          break;
        case 'removeComponent':
          world.removeComponent(cmd.entityId, cmd.componentCtor);
          break;
      }
    }
    this.commands.length = 0;
  }

  public clear(): void {
    this.commands.length = 0;
  }

  public get pendingCount(): number {
    return this.commands.length;
  }
}
