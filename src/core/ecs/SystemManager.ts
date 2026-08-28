/**
 * SystemManager.ts
 * Manages system registration, prioritization, lifecycle, and phase-based tick execution.
 */

import { System, SystemPhase } from './System';
import { World } from './World';

export class SystemManager {
  private systems: System[] = [];
  private phaseBuckets: Map<SystemPhase, System[]> = new Map();
  private world: World;

  constructor(world: World) {
    this.world = world;
    for (let p = 0; p <= SystemPhase.RENDER_UPDATE; p++) {
      this.phaseBuckets.set(p, []);
    }
  }

  public register<T extends System>(system: T): T {
    system.world = this.world;
    this.systems.push(system);

    const bucket = this.phaseBuckets.get(system.phase)!;
    bucket.push(system);
    bucket.sort((a, b) => b.priority - a.priority); // Higher priority runs first

    if (system.onInit) {
      system.onInit(this.world);
    }

    return system;
  }

  public unregister<T extends System>(system: T): boolean {
    const idx = this.systems.indexOf(system);
    if (idx === -1) return false;

    this.systems.splice(idx, 1);
    const bucket = this.phaseBuckets.get(system.phase)!;
    const bucketIdx = bucket.indexOf(system);
    if (bucketIdx !== -1) {
      bucket.splice(bucketIdx, 1);
    }

    if (system.onDestroy) {
      system.onDestroy();
    }

    return true;
  }

  public updatePhase(phase: SystemPhase, deltaTime: number): void {
    const bucket = this.phaseBuckets.get(phase);
    if (!bucket) return;

    for (let i = 0; i < bucket.length; i++) {
      const system = bucket[i];
      if (system.enabled) {
        const start = performance.now();
        system.update(deltaTime);
        system.executionTimeMs = performance.now() - start;
        system.frameCount++;
      }
    }
  }

  public getSystems(): readonly System[] {
    return this.systems;
  }
}
