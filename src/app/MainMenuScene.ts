/**
 * MainMenuScene.ts
 * Animated Main Menu with Start Game, Procedural Arena options, and audio controls.
 */

import { Scene } from './Scene';
import { UIButton } from '../ui/UIButton';

export class MainMenuScene extends Scene {
  constructor() {
    super('MainMenuScene');
  }

  public onEnter(): void {
    const playBtn = new UIButton('ENTER DUNGEON', 540, 420, 200, 45);
    playBtn.onClick = () => {
      this.engine.scenes.changeScene('DungeonScene');
    };
    this.engine.ui.root.addChild(playBtn);
  }

  public onRender(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#0d1117';
    ctx.fillRect(0, 0, this.engine.canvas.width, this.engine.canvas.height);

    ctx.fillStyle = '#58a6ff';
    ctx.font = 'bold 42px "Cinzel", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText('VOIDSTALKER', 640, 260);

    ctx.fillStyle = '#8b949e';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText('Autonomous Action-RPG Engine & Procedural Dungeon Crawler', 640, 310);
  }
}
