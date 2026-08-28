/**
 * WorldDungeons.ts
 * Handcrafted and procedural dungeon layout blueprints, room sequences, encounter triggers, and loot chests.
 */

export interface DungeonBlueprint {
  id: string;
  name: string;
  floors: number;
  themeId: string;
  minLevel: number;
  bossId: string;
  guaranteedDrops: string[];
}

export class WorldDungeons {
  public static readonly DUNGEONS: DungeonBlueprint[] = [
    {
      id: 'dung_crypt_of_valen',
      name: 'The Crypt of Valen',
      floors: 3,
      themeId: 'theme_abyssal_crypt',
      minLevel: 1,
      bossId: 'mon_lich_archon',
      guaranteedDrops: ['wpn_steel_claymore', 'arm_knights_greathelm']
    },
    {
      id: 'dung_molten_core',
      name: 'Molten Core of Ignis',
      floors: 5,
      themeId: 'theme_molten_core',
      minLevel: 15,
      bossId: 'mon_pit_flamelord',
      guaranteedDrops: ['wpn_flameberge_infernus', 'mat_dragon_heartstring']
    },
    {
      id: 'dung_glacial_spire',
      name: 'Permafrost Spire of Boreas',
      floors: 6,
      themeId: 'theme_glacial_spire',
      minLevel: 30,
      bossId: 'mon_frost_golem',
      guaranteedDrops: ['wpn_glacial_spire_staff', 'mat_mithril_ingot']
    },
    {
      id: 'dung_void_sanctum',
      name: 'The Shattered Void Sanctum',
      floors: 10,
      themeId: 'theme_abyssal_crypt',
      minLevel: 50,
      bossId: 'mon_abyssal_behemoth',
      guaranteedDrops: ['wpn_astral_voidblade', 'mat_void_essence']
    }
  ];

  public static getDungeon(id: string): DungeonBlueprint | undefined {
    return this.DUNGEONS.find(d => d.id === id);
  }
}
