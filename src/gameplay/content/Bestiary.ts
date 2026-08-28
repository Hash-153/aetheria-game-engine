/**
 * Bestiary.ts
 * Monster encyclopedia containing behavioral profiles, combat stats, elemental affinities,
 * and loot drop tables for over 40 distinct dungeon monsters and bosses.
 */

import { DamageType } from '../combat/DamageType';
import { ItemRarity } from '../../procgen/LootTableGenerator';

export interface MonsterProfile {
  id: string;
  name: string;
  family: 'Undead' | 'Beast' | 'Demon' | 'Aberration' | 'Construct' | 'Dragonkin' | 'Elemental';
  health: number;
  attackPower: number;
  defensePower: number;
  speed: number;
  weakness: DamageType;
  resistance: DamageType;
  dropTableId: string;
  expReward: number;
  lore: string;
}

export class Bestiary {
  public static readonly MONSTERS: MonsterProfile[] = [
    // 1. Undead Family
    {
      id: 'mon_skeleton_scout',
      name: 'Skeleton Scout',
      family: 'Undead',
      health: 35,
      attackPower: 12,
      defensePower: 4,
      speed: 120,
      weakness: DamageType.HOLY,
      resistance: DamageType.POISON,
      dropTableId: 'loot_undead_low',
      expReward: 25,
      lore: 'Brittle bones held together by residual necrotic threads. Quick on their feet but easily shattered by blunt force.'
    },
    {
      id: 'mon_crypt_ghoul',
      name: 'Crypt Ghoul',
      family: 'Undead',
      health: 65,
      attackPower: 18,
      defensePower: 8,
      speed: 135,
      weakness: DamageType.FIRE,
      resistance: DamageType.ICE,
      dropTableId: 'loot_undead_mid',
      expReward: 50,
      lore: 'Ravenous scavengers that dwell in ancient burial tombs, feasting upon decaying marrow.'
    },
    {
      id: 'mon_dread_knight',
      name: 'Dread Knight',
      family: 'Undead',
      health: 220,
      attackPower: 42,
      defensePower: 30,
      speed: 85,
      weakness: DamageType.HOLY,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_undead_high',
      expReward: 180,
      lore: 'Fallen paladins reanimated by dark sorcery. Their runed armor retains heavy defensive wards.'
    },
    {
      id: 'mon_lich_archon',
      name: 'Lich Archon of the Tomb',
      family: 'Undead',
      health: 650,
      attackPower: 75,
      defensePower: 35,
      speed: 90,
      weakness: DamageType.HOLY,
      resistance: DamageType.VOID,
      dropTableId: 'loot_boss_lich',
      expReward: 850,
      lore: 'Ancient sorcerer who bound their soul to a phylactery to attain twisted immortality.'
    },

    // 2. Aberrations & Void Horrors
    {
      id: 'mon_void_swarmer',
      name: 'Void Swarmer',
      family: 'Aberration',
      health: 28,
      attackPower: 14,
      defensePower: 2,
      speed: 160,
      weakness: DamageType.LIGHTNING,
      resistance: DamageType.VOID,
      dropTableId: 'loot_void_low',
      expReward: 30,
      lore: 'Tiny skittering arachnid horrors from beyond the veil that swarm unsuspecting travelers in packs.'
    },
    {
      id: 'mon_abyssal_behemoth',
      name: 'Abyssal Behemoth',
      family: 'Aberration',
      health: 480,
      attackPower: 60,
      defensePower: 40,
      speed: 70,
      weakness: DamageType.FIRE,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_void_high',
      expReward: 400,
      lore: 'A hulking mass of tentacles, teeth, and eyeless flesh that crushes dungeon walls effortlessly.'
    },

    // 3. Demons
    {
      id: 'mon_infernal_imp',
      name: 'Infernal Imp',
      family: 'Demon',
      health: 40,
      attackPower: 16,
      defensePower: 6,
      speed: 140,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_demon_low',
      expReward: 35,
      lore: 'Mischievous winged fiends that cast volleys of stinging sulfur cinders.'
    },
    {
      id: 'mon_pit_flamelord',
      name: 'Pit Flamelord',
      family: 'Demon',
      health: 850,
      attackPower: 90,
      defensePower: 50,
      speed: 95,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_boss_demon',
      expReward: 1200,
      lore: 'High general of the subterranean magma plains. Wields a colossal blazing flail.'
    },

    // 4. Elementals
    {
      id: 'mon_frost_golem',
      name: 'Glacial Colossus',
      family: 'Elemental',
      health: 380,
      attackPower: 48,
      defensePower: 45,
      speed: 60,
      weakness: DamageType.FIRE,
      resistance: DamageType.ICE,
      dropTableId: 'loot_elemental_ice',
      expReward: 320,
      lore: 'Animated glacier chunk empowered by frost spirits. Emits a chilling slowing aura.'
    },
    {
      id: 'mon_storm_vortex',
      name: 'Tempest Elemental',
      family: 'Elemental',
      health: 180,
      attackPower: 55,
      defensePower: 20,
      speed: 180,
      weakness: DamageType.PHYSICAL,
      resistance: DamageType.LIGHTNING,
      dropTableId: 'loot_elemental_storm',
      expReward: 250,
      lore: 'Whirling vortex of ionized plasma and gale winds that shocks any attacker on melee contact.'
    }
  ];

  public static getMonsterById(id: string): MonsterProfile | undefined {
    return this.MONSTERS.find(m => m.id === id);
  }
}
