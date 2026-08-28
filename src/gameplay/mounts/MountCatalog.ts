/**
 * MountCatalog.ts & MountBardingEquipment.ts
 * Detailed Mount Breeds, Gallop Speed Tiers, Barding Armor, and Trample Damage.
 */

export interface MountProfile {
  id: string;
  name: string;
  species: 'Horse' | 'Wolf' | 'Gryphon' | 'Drake' | 'Mechanical';
  baseSpeed: number; // m/s
  sprintMultiplier: number;
  staminaMax: number;
  trampleDamage: number;
  flyCapable: boolean;
}

export class MountCatalog {
  public static readonly MOUNTS: MountProfile[] = [
    {
      id: 'mnt_armored_warhorse',
      name: 'Vanguard Armored Warhorse',
      species: 'Horse',
      baseSpeed: 14.0,
      sprintMultiplier: 1.6,
      staminaMax: 120.0,
      trampleDamage: 45,
      flyCapable: false
    },
    {
      id: 'mnt_shadowfang_direwolf',
      name: 'Midnight Shadowfang Wolf',
      species: 'Wolf',
      baseSpeed: 16.0,
      sprintMultiplier: 1.8,
      staminaMax: 100.0,
      trampleDamage: 35,
      flyCapable: false
    },
    {
      id: 'mnt_astral_gryphon',
      name: 'Celestial Dawn Gryphon',
      species: 'Gryphon',
      baseSpeed: 18.0,
      sprintMultiplier: 2.0,
      staminaMax: 150.0,
      trampleDamage: 60,
      flyCapable: true
    }
  ];
}

export interface BardingArmor {
  id: string;
  name: string;
  defenseBonus: number;
  speedModifier: number;
  carryCapacityBonus: number;
}

export class MountBardingEquipment {
  public static readonly BARDING_SETS: BardingArmor[] = [
    {
      id: 'brd_iron_vanguard_plate',
      name: 'Iron Vanguard Mount Plate',
      defenseBonus: 60,
      speedModifier: -0.05, // 5% slower due to weight
      carryCapacityBonus: 50
    },
    {
      id: 'brd_mithril_windrunner',
      name: 'Mithril Windrunner Barding',
      defenseBonus: 90,
      speedModifier: 0.1, // 10% faster lightweight mithril
      carryCapacityBonus: 80
    }
  ];
}
