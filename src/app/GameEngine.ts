/**
 * GameEngine.ts
 * Master Game Engine coordinating Clock, Fixed Timestep Physics, Input, ECS World, Audio, and Renderer.
 */

import { Clock } from '../core/time/Clock';
import { TimeStep } from '../core/time/TimeStep';
import { InputManager } from '../core/input/InputManager';
import { World } from '../core/ecs/World';
import { PhysicsWorld2D } from '../physics/2d/PhysicsWorld2D';
import { AudioEngine } from '../audio/AudioEngine';
import { UIManager } from '../ui/UIManager';
import { SceneManager } from './Scene';
import { Stats } from '../core/diagnostics/Stats';

export class GameEngine {
  public canvas: HTMLCanvasElement;
  public ctx: CanvasRenderingContext2D;
  public clock = new Clock();
  public timeStep = new TimeStep(1 / 60);
  public input: InputManager;
  public ecsWorld = new World();
  public physics2D = new PhysicsWorld2D();
  public audio = new AudioEngine();
  public ui = new UIManager();
  public scenes: SceneManager;
  public stats = new Stats();

  public isRunning: boolean = false;
  private animationFrameId: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to get 2D canvas context.');
    this.ctx = ctx;

    this.input = new InputManager(canvas);
    this.scenes = new SceneManager(this);
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.clock.start();

    const loop = () => {
      if (!this.isRunning) return;
      this.tick();
      this.animationFrameId = requestAnimationFrame(loop);
    };

    this.animationFrameId = requestAnimationFrame(loop);
  }

  public stop(): void {
    this.isRunning = false;
    cancelAnimationFrame(this.animationFrameId);
  }

  private tick(): void {
    this.clock.tick();
    this.stats.beginFrame();

    const deltaTime = this.clock.deltaTime;

    // Fixed timestep physics update
    this.timeStep.update(deltaTime, (fixedDt) => {
      this.physics2D.step(fixedDt);
    });

    // Update input and scenes
    this.scenes.update(deltaTime);
    this.ecsWorld.update(deltaTime);
    this.ui.update(deltaTime, this.input.mouse);
    this.input.update();

    // Render Background
    this.ctx.fillStyle = '#0a0e14';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Render active scene
    this.scenes.render(this.ctx);

    // Update Live Engine Stats
    this.stats.entityCount = this.ecsWorld.entityCount;
    this.stats.bodyCount = this.physics2D.bodies.length;
    this.stats.endFrame();
  }
}
