/**
 * HUDView.ts
 * Main in-game Heads Up Display: Health Globe, Mana Globe, Stamina bar, XP bar, and Hotbars.
 */

import { UIElement } from './UIElement';
import { CharacterStats } from '../gameplay/stats/CharacterStats';
import { ExperienceSystem } from '../gameplay/stats/ExperienceSystem';
import { SpellCaster } from '../gameplay/skills/SpellCaster';

export class HUDView extends UIElement {
  public stats: CharacterStats | null = null;
  public exp: ExperienceSystem | null = null;
  public caster: SpellCaster | null = null;

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible || !this.stats) return;

    ctx.save();

    // 1. Health Globe (Bottom-Left)
    const hpRatio = Math.max(0, Math.min(1, this.stats.health / this.stats.maxHealth));
    ctx.fillStyle = '#161b22';
    ctx.beginPath();
    ctx.arc(60, 660, 45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#da3633';
    ctx.beginPath();
    ctx.arc(60, 660, 42 * hpRatio, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(this.stats.health)}/${this.stats.maxHealth}`, 60, 665);

    // 2. Mana Globe (Bottom-Right)
    const manaRatio = Math.max(0, Math.min(1, this.stats.mana / this.stats.maxMana));
    ctx.fillStyle = '#161b22';
    ctx.beginPath();
    ctx.arc(1220, 660, 45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#58a6ff';
    ctx.beginPath();
    ctx.arc(1220, 660, 42 * manaRatio, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${Math.round(this.stats.mana)}/${this.stats.maxMana}`, 1220, 665);

    // 3. Hotbar Skill Slots
    const hotbarX = 490;
    const hotbarY = 640;
    const icons = ['🔥', '🌪️', '❄️', '⚡'];

    for (let i = 0; i < 4; i++) {
      const slotX = hotbarX + i * 75;
      ctx.fillStyle = '#21262d';
      ctx.strokeStyle = '#30363d';
      ctx.lineWidth = 2;
      ctx.fillRect(slotX, hotbarY, 60, 60);
      ctx.strokeRect(slotX, hotbarY, 60, 60);

      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(icons[i], slotX + 30, hotbarY + 38);

      ctx.font = '10px monospace';
      ctx.fillStyle = '#8b949e';
      ctx.fillText(`[${i + 1}]`, slotX + 12, hotbarY + 14);
    }

    ctx.restore();
    super.render(ctx);
  }
}
