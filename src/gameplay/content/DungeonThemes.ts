/**
 * DungeonThemes.ts
 * Procedural dungeon atmospheric themes, tile color palettes, hazard spawners, and soundtrack presets.
 */

import { Color } from '../../core/math/Color';

export interface DungeonThemeConfig {
  id: string;
  name: string;
  wallColor: Color;
  floorColor: Color;
  gridLineColor: Color;
  ambientLight: Color;
  torchLightColor: Color;
  commonMonsterIds: string[];
  bossId: string;
  bgmTrack: string;
}

export class DungeonThemes {
  public static readonly THEMES: DungeonThemeConfig[] = [
    {
      id: 'theme_abyssal_crypt',
      name: 'Abyssal Catacombs',
      wallColor: new Color(0.08, 0.1, 0.13, 1),
      floorColor: new Color(0.13, 0.16, 0.2, 1),
      gridLineColor: new Color(0.18, 0.22, 0.28, 1),
      ambientLight: new Color(0.05, 0.05, 0.08, 0.9),
      torchLightColor: new Color(0.4, 0.7, 1.0, 1), // Arcane blue torch
      commonMonsterIds: ['mon_skeleton_scout', 'mon_crypt_ghoul', 'mon_void_swarmer'],
      bossId: 'mon_lich_archon',
      bgmTrack: 'bgm_catacombs_ambient'
    },
    {
      id: 'theme_molten_core',
      name: 'Molten Brimstone Caverns',
      wallColor: new Color(0.18, 0.08, 0.06, 1),
      floorColor: new Color(0.25, 0.12, 0.1, 1),
      gridLineColor: new Color(0.35, 0.15, 0.1, 1),
      ambientLight: new Color(0.12, 0.04, 0.02, 0.8),
      torchLightColor: new Color(1.0, 0.6, 0.1, 1), // Blazing fire torch
      commonMonsterIds: ['mon_infernal_imp', 'mon_abyssal_behemoth'],
      bossId: 'mon_pit_flamelord',
      bgmTrack: 'bgm_molten_depths'
    },
    {
      id: 'theme_glacial_spire',
      name: 'Permafrost Glacial Spire',
      wallColor: new Color(0.1, 0.16, 0.22, 1),
      floorColor: new Color(0.18, 0.28, 0.38, 1),
      gridLineColor: new Color(0.3, 0.45, 0.6, 1),
      ambientLight: new Color(0.08, 0.12, 0.18, 0.85),
      torchLightColor: new Color(0.7, 0.9, 1.0, 1), // Frost crystal glow
      commonMonsterIds: ['mon_frost_golem', 'mon_storm_vortex'],
      bossId: 'mon_frost_golem',
      bgmTrack: 'bgm_glacial_echoes'
    }
  ];

  public static getThemeById(id: string): DungeonThemeConfig | undefined {
    return this.THEMES.find(t => t.id === id);
  }
}
