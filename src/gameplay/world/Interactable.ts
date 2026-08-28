/**
 * Interactable.ts
 * Interactive world objects: Chests, Shrines, Levers, Portals.
 */

import { Component } from '../../core/ecs/Component';
import { EntityId } from '../../core/ecs/Entity';
import { World } from '../../core/ecs/World';

export enum InteractableType {
  CHEST,
  SHRINE,
  DOOR,
  LEVER,
  PORTAL
}

export class Interactable implements Component {
  public type: InteractableType;
  public promptText: string;
  public isUsed: boolean = false;
  public onInteract?: (world: World, interactorId: EntityId) => void;

  constructor(type: InteractableType, promptText: string = 'Press [E] to Interact') {
    this.type = type;
    this.promptText = promptText;
  }

  public interact(world: World, interactorId: EntityId): void {
    if (this.onInteract) {
      this.onInteract(world, interactorId);
    }
  }
}
