/**
 * Enemy.ts
 * Enemy entity factory with Behavior Tree AI (Patrol, Detect Player, Chase, Attack).
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { CircleCollider2D } from '../../physics/2d/CircleCollider2D';
import { CharacterStats } from '../stats/CharacterStats';
import { Hurtbox } from '../combat/Hurtbox';
import { Hitbox } from '../combat/Hitbox';
import { BehaviorTree } from '../../ai/behavior_tree/BehaviorTree';
import { BTSequence } from '../../ai/behavior_tree/BTSequence';
import { BTSelector } from '../../ai/behavior_tree/BTSelector';
import { BTCondition } from '../../ai/behavior_tree/BTAction';
import { BTAction } from '../../ai/behavior_tree/BTAction';
import { NodeStatus } from '../../ai/behavior_tree/BTNode';
import { SteeringBehaviors } from '../../ai/steering/SteeringBehaviors';

export enum EnemyArchetype {
  SWARMER,
  ARCHER,
  BRUTE,
  WRAITH
}

export class EnemyFactory {
  public static create(
    world: World,
    spawnPos: Vector2,
    archetype: EnemyArchetype = EnemyArchetype.SWARMER,
    playerEntityId?: EntityId
  ): EntityId {
    const id = world.createEntity();

    const body = new RigidBody2D(BodyType2D.DYNAMIC, 1.0);
    body.position.copy(spawnPos);
    body.gravityScale = 0;
    body.linearDamping = 0.2;

    const collider = new CircleCollider2D(12);
    const stats = new CharacterStats();
    stats.maxHealth = archetype === EnemyArchetype.BRUTE ? 120 : 40;
    stats.health = stats.maxHealth;
    stats.attackPower = archetype === EnemyArchetype.BRUTE ? 20 : 10;
    stats.moveSpeed = archetype === EnemyArchetype.SWARMER ? 140 : 100;

    const hurtbox = new Hurtbox(id, new Vector2(24, 24));

    // Build Behavior Tree
    const bt = new BehaviorTree(
      new BTSelector([
        // Attack branch
        new BTSequence([
          new BTCondition((bb) => {
            const playerBody = playerEntityId ? world.getComponent(playerEntityId, RigidBody2D) : null;
            if (!playerBody) return false;
            return body.position.distanceTo(playerBody.position) < 40;
          }),
          new BTAction((bb, dt) => {
            // Melee swing
            const attackTimer = (bb.get('attackTimer', 0) as number) - dt;
            if (attackTimer <= 0) {
              const hitboxId = world.createEntity();
              const hBody = new RigidBody2D(BodyType2D.KINEMATIC, 1.0);
              hBody.position.copy(body.position);
              const hitbox = new Hitbox(id, stats.attackPower, 0.2);
              world.addComponent(hitboxId, hBody);
              world.addComponent(hitboxId, hitbox);
              bb.set('attackTimer', 1.2); // 1.2s cooldown
            } else {
              bb.set('attackTimer', attackTimer);
            }
            return NodeStatus.SUCCESS;
          })
        ]),
        // Chase branch
        new BTSequence([
          new BTCondition((bb) => {
            const playerBody = playerEntityId ? world.getComponent(playerEntityId, RigidBody2D) : null;
            if (!playerBody) return false;
            return body.position.distanceTo(playerBody.position) < 300;
          }),
          new BTAction((bb, dt) => {
            const playerBody = playerEntityId ? world.getComponent(playerEntityId, RigidBody2D) : null;
            if (playerBody) {
              const steer = SteeringBehaviors.seek(body.position, body.linearVelocity, playerBody.position, stats.moveSpeed, 200);
              body.applyForce(steer);
              return NodeStatus.RUNNING;
            }
            return NodeStatus.FAILURE;
          })
        ])
      ])
    );

    world.addComponent(id, body);
    world.addComponent(id, collider);
    world.addComponent(id, stats);
    world.addComponent(id, hurtbox);
    world.addComponent(id, bt);

    return id;
  }
}
