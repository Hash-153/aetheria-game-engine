/**
 * Scene.ts & SceneManager.ts
 * Game scene lifecycle management and transitions.
 */

import { GameEngine } from './GameEngine';

export abstract class Scene {
  public engine!: GameEngine;
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  public onEnter?(): void;
  public onUpdate?(deltaTime: number): void;
  public onRender?(ctx: CanvasRenderingContext2D): void;
  public onExit?(): void;
}

export class SceneManager {
  public engine: GameEngine;
  public currentScene: Scene | null = null;
  private scenes = new Map<string, Scene>();

  constructor(engine: GameEngine) {
    this.engine = engine;
  }

  public registerScene(scene: Scene): this {
    scene.engine = this.engine;
    this.scenes.set(scene.name, scene);
    return this;
  }

  public changeScene(name: string): boolean {
    const next = this.scenes.get(name);
    if (!next) return false;

    if (this.currentScene && this.currentScene.onExit) {
      this.currentScene.onExit();
    }

    this.currentScene = next;

    if (this.currentScene.onEnter) {
      this.currentScene.onEnter();
    }

    return true;
  }

  public update(deltaTime: number): void {
    if (this.currentScene && this.currentScene.onUpdate) {
      this.currentScene.onUpdate(deltaTime);
    }
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (this.currentScene && this.currentScene.onRender) {
      this.currentScene.onRender(ctx);
    }
  }
}
