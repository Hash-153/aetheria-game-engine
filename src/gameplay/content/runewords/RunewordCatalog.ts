/**
 * RunewordCatalog.ts & RunewordValidator.ts
 * Socketed Runeword Combination Engine and Base Item Compatibility Validator.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export interface RunewordDefinition {
  id: string;
  name: string;
  requiredItemCategory: ItemCategory;
  requiredSockets: number;
  runeSequence: string[]; // e.g. ['rune_jah', 'rune_ith', 'rune_ber']
  grantedStats: Record<string, number>;
  grantedSkills?: string[];
}

export class RunewordCatalog {
  public static readonly RUNEWORDS: RunewordDefinition[] = [
    {
      id: 'rw_enigma',
      name: 'Enigma',
      requiredItemCategory: ItemCategory.ARMOR,
      requiredSockets: 3,
      runeSequence: ['rune_jah', 'rune_ith', 'rune_ber'],
      grantedStats: { defense: 180, health: 150, speed: 45 },
      grantedSkills: ['art_shadow_step'] // Grants teleport
    },
    {
      id: 'rw_breath_of_dying',
      name: 'Breath of the Dying',
      requiredItemCategory: ItemCategory.WEAPON,
      requiredSockets: 6,
      runeSequence: ['rune_vex', 'rune_hel', 'rune_el', 'rune_eld', 'rune_zod', 'rune_eth'],
      grantedStats: { attack: 350, speed: 60, critical: 30 }
    },
    {
      id: 'rw_heart_of_oak',
      name: 'Heart of the Oak',
      requiredItemCategory: ItemCategory.WEAPON,
      requiredSockets: 4,
      runeSequence: ['rune_ko', 'rune_vex', 'rune_pul', 'rune_thul'],
      grantedStats: { mana: 300, attack: 80, defense: 40 }
    },
    {
      id: 'rw_grief',
      name: 'Grief',
      requiredItemCategory: ItemCategory.WEAPON,
      requiredSockets: 5,
      runeSequence: ['rune_eth', 'rune_tir', 'rune_lo', 'rune_mal', 'rune_ral'],
      grantedStats: { attack: 400, speed: 40, critical: 20 }
    }
  ];
}

export class RunewordValidator {
  public static validateRuneword(
    baseItem: ItemDefinition,
    insertedRunes: string[]
  ): RunewordDefinition | null {
    for (const rw of RunewordCatalog.RUNEWORDS) {
      if (baseItem.category !== rw.requiredItemCategory) continue;
      if (insertedRunes.length !== rw.requiredSockets) continue;

      let match = true;
      for (let i = 0; i < insertedRunes.length; i++) {
        if (insertedRunes[i] !== rw.runeSequence[i]) {
          match = false;
          break;
        }
      }

      if (match) return rw;
    }

    return null;
  }
}
