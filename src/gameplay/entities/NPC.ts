/**
 * NPC.ts
 * Friendly NPC entity factory with DialogueTree and interaction trigger.
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { CircleCollider2D } from '../../physics/2d/CircleCollider2D';
import { Interactable, InteractableType } from '../world/Interactable';
import { DialogueTree } from '../quest/DialogueTree';

export class NPCFactory {
  public static create(world: World, spawnPos: Vector2, name: string, dialogueTree: DialogueTree): EntityId {
    const id = world.createEntity();

    const body = new RigidBody2D(BodyType2D.STATIC, 1.0);
    body.position.copy(spawnPos);

    const collider = new CircleCollider2D(16);

    const interactable = new Interactable(InteractableType.DOOR, `Talk to ${name}`);
    interactable.onInteract = (w, interactorId) => {
      // Trigger dialogue window
      console.log(`Starting dialogue with ${name}`);
    };

    world.addComponent(id, body);
    world.addComponent(id, collider);
    world.addComponent(id, interactable);

    return id;
  }
}
