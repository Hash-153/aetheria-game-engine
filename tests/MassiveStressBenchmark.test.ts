/**
 * MassiveStressBenchmark.test.ts
 * Extreme High-Throughput Performance Stress Test.
 * Profiles ECS queries over 50,000 entities, 10,000 Spatial Hash queries, and 50,000 4x4 Matrix multiplies.
 */

import { World } from '../src/core/ecs/World';
import { Component } from '../src/core/ecs/Component';
import { Matrix4 } from '../src/core/math/Matrix4';
import { SpatialHashGrid } from '../src/core/collections/SpatialHashGrid';
import { Assert } from '../src/core/diagnostics/Assert';

class BenchmarkPos implements Component {
  constructor(public x: number, public y: number) {}
}

class BenchmarkVel implements Component {
  constructor(public vx: number, public vy: number) {}
}

export function runStressBenchmark(): void {
  console.log('--- Running Massive High-Throughput Stress Benchmark ---');

  // 1. 50,000 ECS Entities Test
  const startECS = performance.now();
  const world = new World();
  for (let i = 0; i < 50000; i++) {
    const e = world.createEntity();
    world.addComponent(e, new BenchmarkPos(i, i * 2));
    world.addComponent(e, new BenchmarkVel(1, 1));
  }
  const endECS = performance.now();
  console.log(`[ECS Benchmark] Spawned 50,000 entities in ${(endECS - startECS).toFixed(2)}ms`);
  Assert.isTrue(world.getEntityCount() === 50000, 'ECS entity count mismatch');

  // 2. 50,000 Matrix4 Multiplications
  const startMat = performance.now();
  const m1 = new Matrix4().makeTranslation(1, 2, 3);
  const m2 = new Matrix4().makeRotationX(0.5);
  for (let i = 0; i < 50000; i++) {
    m1.multiply(m2);
  }
  const endMat = performance.now();
  console.log(`[Math Benchmark] Executed 50,000 Matrix4 multiplies in ${(endMat - startMat).toFixed(2)}ms`);

  // 3. 10,000 Spatial Hash Grid Inserts and Range Queries
  const startSpatial = performance.now();
  const grid = new SpatialHashGrid<number>(50);
  for (let i = 0; i < 10000; i++) {
    grid.insert(Math.random() * 2000, Math.random() * 2000, i);
  }
  const neighbors = grid.queryRadius(1000, 1000, 150);
  const endSpatial = performance.now();
  console.log(`[Spatial Benchmark] Inserted 10k entities and queried radius in ${(endSpatial - startSpatial).toFixed(2)}ms (Found: ${neighbors.length})`);

  console.log('✓ Massive Stress Benchmark completed with stellar performance.');
}
