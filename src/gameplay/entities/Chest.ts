/**
 * Chest.ts & Shrine.ts
 * Interactive loot chest and shrine blessing entities.
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { BoxCollider2D } from '../../physics/2d/BoxCollider2D';
import { CircleCollider2D } from '../../physics/2d/CircleCollider2D';
import { Interactable, InteractableType } from '../world/Interactable';
import { Inventory } from '../inventory/Inventory';
import { ItemDatabase } from '../inventory/ItemDatabase';
import { EventBus } from '../../core/events/EventBus';

export class ChestFactory {
  public static create(world: World, spawnPos: Vector2): EntityId {
    const id = world.createEntity();

    const body = new RigidBody2D(BodyType2D.STATIC, 1.0);
    body.position.copy(spawnPos);

    const collider = new BoxCollider2D(24, 24);

    const interactable = new Interactable(InteractableType.CHEST, 'Open Treasure Chest');
    interactable.onInteract = (w, interactorId) => {
      if (interactable.isUsed) return;
      interactable.isUsed = true;

      const inv = w.getComponent(interactorId, Inventory);
      if (inv) {
        inv.gold += 50;
        const sword = ItemDatabase.get('iron_sword');
        if (sword) inv.addItem(sword, 1);
      }

      EventBus.global.emit('audio:play_sfx', { name: 'coin' });
    };

    world.addComponent(id, body);
    world.addComponent(id, collider);
    world.addComponent(id, interactable);

    return id;
  }
}

export class ShrineFactory {
  public static create(world: World, spawnPos: Vector2, shrineName: string = 'Shrine of Power'): EntityId {
    const id = world.createEntity();

    const body = new RigidBody2D(BodyType2D.STATIC, 1.0);
    body.position.copy(spawnPos);

    const collider = new CircleCollider2D(20);

    const interactable = new Interactable(InteractableType.SHRINE, `Receive Blessing from ${shrineName}`);
    interactable.onInteract = (w, interactorId) => {
      if (interactable.isUsed) return;
      interactable.isUsed = true;
      EventBus.global.emit('audio:play_sfx', { name: 'spell' });
    };

    world.addComponent(id, body);
    world.addComponent(id, collider);
    world.addComponent(id, interactable);

    return id;
  }
}
