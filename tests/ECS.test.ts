/**
 * ECS.test.ts
 * Comprehensive unit test suite for Entity Component System architecture.
 */

import { World } from '../src/core/ecs/World';
import { Component } from '../src/core/ecs/Component';
import { System } from '../src/core/ecs/System';
import { BitSet } from '../src/core/ecs/BitSet';
import { SparseSet } from '../src/core/ecs/SparseSet';
import { Assert } from '../src/core/diagnostics/Assert';

class PositionComponent implements Component {
  public x: number = 0;
  public y: number = 0;
  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

class VelocityComponent implements Component {
  public vx: number = 0;
  public vy: number = 0;
  constructor(vx: number, vy: number) {
    this.vx = vx;
    this.vy = vy;
  }
}

class MovementSystem extends System {
  public update(deltaTime: number): void {
    const query = this.world.createQuery({ all: [PositionComponent, VelocityComponent] });
    const entities = query.getEntities();

    for (const eid of entities) {
      const pos = this.world.getComponent(eid, PositionComponent)!;
      const vel = this.world.getComponent(eid, VelocityComponent)!;
      pos.x += vel.vx * deltaTime;
      pos.y += vel.vy * deltaTime;
    }
  }
}

export function runECSTests(): void {
  console.log('--- Running ECS Tests ---');

  // 1. BitSet Tests
  const bitset = new BitSet();
  bitset.set(5);
  bitset.set(100);
  Assert.isTrue(bitset.has(5) && bitset.has(100) && !bitset.has(6), 'BitSet bit toggle failed');

  // 2. SparseSet Tests
  const sparse = new SparseSet();
  sparse.add(42);
  sparse.add(1000);
  Assert.isTrue(sparse.has(42) && sparse.has(1000) && !sparse.has(43), 'SparseSet insert failed');
  sparse.remove(42);
  Assert.isTrue(!sparse.has(42) && sparse.has(1000), 'SparseSet remove failed');

  // 3. World & System Updates
  const world = new World();
  world.addSystem(new MovementSystem(world));

  const e1 = world.createEntity();
  world.addComponent(e1, new PositionComponent(10, 20));
  world.addComponent(e1, new VelocityComponent(5, 10));

  world.update(1.0); // 1 sec tick

  const pos = world.getComponent(e1, PositionComponent)!;
  Assert.isTrue(pos.x === 15 && pos.y === 30, `ECS Movement system failed: expected (15, 30), got (${pos.x}, ${pos.y})`);

  console.log('✓ All ECS tests passed successfully.');
}
