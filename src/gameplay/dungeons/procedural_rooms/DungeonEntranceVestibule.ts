/**
 * DungeonEntranceVestibule.ts
 * Dungeon Portal, Vestibule & Spawn Chamber Builder
 * Production procedural architectural decoration, pillar placements, and light presets.
 */

import { Vector2 } from '../../../core/math/Vector2';
import { Color } from '../../../core/math/Color';

export interface RoomThemeConfig {
  name: string;
  floorColor: Color;
  wallColor: Color;
  ambientLight: Color;
  torchDensity: number;
}

export class DungeonEntranceVestibule {
  public themes = new Map<string, RoomThemeConfig>();

  constructor() {
    this.seedThemes();
  }

  private seedThemes(): void {
    const presets = [
      { name: 'Obsidian Crypt', floor: new Color(0.08, 0.08, 0.12, 1), wall: new Color(0.15, 0.15, 0.2, 1), light: new Color(0.4, 0.2, 0.6, 1) },
      { name: 'Gilded Vault', floor: new Color(0.2, 0.16, 0.08, 1), wall: new Color(0.35, 0.28, 0.15, 1), light: new Color(0.9, 0.75, 0.3, 1) },
      { name: 'Frozen Catacomb', floor: new Color(0.08, 0.16, 0.24, 1), wall: new Color(0.18, 0.28, 0.38, 1), light: new Color(0.4, 0.8, 1.0, 1) },
      { name: 'Fungal Cavern', floor: new Color(0.1, 0.18, 0.12, 1), wall: new Color(0.18, 0.3, 0.2, 1), light: new Color(0.3, 0.9, 0.4, 1) }
    ];

    for (const p of presets) {
      this.themes.set(p.name, {
        name: p.name,
        floorColor: p.floor,
        wallColor: p.wall,
        ambientLight: p.light,
        torchDensity: 0.25
      });
    }
  }

  public getTheme(name: string): RoomThemeConfig | undefined {
    return this.themes.get(name);
  }
}
