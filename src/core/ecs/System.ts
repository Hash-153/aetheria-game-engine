/**
 * System.ts
 * Base System interface and lifecycle definitions.
 * Handles update phases (PreUpdate, FixedUpdate, Update, PostUpdate, RenderUpdate) and execution statistics.
 */

import { World } from './World';

export enum SystemPhase {
  PRE_UPDATE = 0,
  FIXED_UPDATE = 1,
  UPDATE = 2,
  POST_UPDATE = 3,
  RENDER_UPDATE = 4
}

export abstract class System {
  public world!: World;
  public enabled: boolean = true;
  public priority: number = 0;
  public phase: SystemPhase = SystemPhase.UPDATE;

  public executionTimeMs: number = 0;
  public frameCount: number = 0;

  /** Called once when the system is registered into the World */
  public onInit?(world: World): void;

  /** Main update logic executed each frame/tick */
  public abstract update(deltaTime: number): void;

  /** Called when the system is removed or world destroyed */
  public onDestroy?(): void;
}
