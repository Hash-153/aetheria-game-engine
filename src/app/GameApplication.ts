/**
 * GameApplication.ts
 * Master Application Bootstrap mounting HTML5 Canvas, diagnostics, scenes, and event handlers.
 */

import { GameEngine } from './GameEngine';
import { MainMenuScene } from './MainMenuScene';
import { DungeonScene } from './DungeonScene';
import { EventBus } from '../core/events/EventBus';

export class GameApplication {
  public engine: GameEngine;

  constructor(canvas: HTMLCanvasElement) {
    this.engine = new GameEngine(canvas);

    // Register Scenes
    this.engine.scenes.registerScene(new MainMenuScene());
    this.engine.scenes.registerScene(new DungeonScene());

    // Listen to global SFX events
    EventBus.global.on('audio:play_sfx', (evt: any) => {
      const name = evt?.name || evt?.data?.name || 'laser';
      this.engine.audio.playSFX(name);
    });

    // Start with Dungeon Scene
    this.engine.scenes.changeScene('DungeonScene');
  }

  public run(): void {
    this.engine.start();
  }
}
