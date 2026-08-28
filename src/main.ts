/**
 * main.ts
 * Application Entry Point.
 */

import { GameApplication } from './app/GameApplication';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  if (!canvas) {
    console.error('Canvas element not found!');
    return;
  }

  const app = new GameApplication(canvas);
  app.run();

  console.log('Voidstalker Game Engine Initialized successfully.');
});
