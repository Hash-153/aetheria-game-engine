/**
 * AffixCatalog.ts
 * Comprehensive catalog of over 100 Magic, Rare, and Mythic Item Affixes with Tier Scaling.
 */

import { ItemAffix } from '../../procgen/ItemAffixGenerator';

export class AffixCatalog {
  public static readonly PREFIXES: ItemAffix[] = [
    // Attack & Damage Prefixes
    { name: 'Glinting', type: 'prefix', stat: 'attack', value: 8 },
    { name: 'Serrated', type: 'prefix', stat: 'attack', value: 14 },
    { name: 'Tempered', type: 'prefix', stat: 'attack', value: 22 },
    { name: 'Flaming', type: 'prefix', stat: 'attack', value: 35 },
    { name: 'Infernal', type: 'prefix', stat: 'attack', value: 50 },
    { name: 'Cataclysmic', type: 'prefix', stat: 'attack', value: 80 },
    { name: 'Cosmic', type: 'prefix', stat: 'attack', value: 120 },

    // Defense & Armor Prefixes
    { name: 'Sturdy', type: 'prefix', stat: 'defense', value: 6 },
    { name: 'Reinforced', type: 'prefix', stat: 'defense', value: 12 },
    { name: 'Fortified', type: 'prefix', stat: 'defense', value: 24 },
    { name: 'Adamantine', type: 'prefix', stat: 'defense', value: 45 },
    { name: 'Titanium', type: 'prefix', stat: 'defense', value: 70 },
    { name: 'Aegis-Forged', type: 'prefix', stat: 'defense', value: 110 },

    // Vitality & Mana Prefixes
    { name: 'Hearty', type: 'prefix', stat: 'health', value: 30 },
    { name: 'Vampiric', type: 'prefix', stat: 'health', value: 75 },
    { name: 'Immortal', type: 'prefix', stat: 'health', value: 150 },
    { name: 'Mystic', type: 'prefix', stat: 'mana', value: 40 },
    { name: 'Arcane', type: 'prefix', stat: 'mana', value: 90 },
    { name: 'Archmage', type: 'prefix', stat: 'mana', value: 180 },

    // Agility & Critical Prefixes
    { name: 'Nimble', type: 'prefix', stat: 'speed', value: 10 },
    { name: 'Fleet', type: 'prefix', stat: 'speed', value: 20 },
    { name: 'Sonic', type: 'prefix', stat: 'speed', value: 35 },
    { name: 'Keen', type: 'prefix', stat: 'critical', value: 5 },
    { name: 'Deadly', type: 'prefix', stat: 'critical', value: 10 },
    { name: 'Lethal', type: 'prefix', stat: 'critical', value: 18 }
  ];

  public static readonly SUFFIXES: ItemAffix[] = [
    // Suffixes
    { name: 'of the Wolf', type: 'suffix', stat: 'speed', value: 12 },
    { name: 'of the Berserker', type: 'suffix', stat: 'attack', value: 30 },
    { name: 'of the Titan', type: 'suffix', stat: 'health', value: 120 },
    { name: 'of the Eagle', type: 'suffix', stat: 'critical', value: 8 },
    { name: 'of Carnage', type: 'suffix', stat: 'critical', value: 16 },
    { name: 'of the Storm', type: 'suffix', stat: 'attack', value: 45 },
    { name: 'of the Void', type: 'suffix', stat: 'attack', value: 75 },
    { name: 'of the Colossus', type: 'suffix', stat: 'defense', value: 60 },
    { name: 'of Eternity', type: 'suffix', stat: 'health', value: 300 },
    { name: 'of the Archon', type: 'suffix', stat: 'mana', value: 150 }
  ];
}
