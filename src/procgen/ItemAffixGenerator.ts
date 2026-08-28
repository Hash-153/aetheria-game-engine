/**
 * ItemAffixGenerator.ts
 * Procedural prefix and suffix stat modifiers for RPG equipment.
 */

export interface ItemAffix {
  name: string;
  type: 'prefix' | 'suffix';
  stat: 'attack' | 'defense' | 'critical' | 'health' | 'speed' | 'mana';
  value: number;
}

export class ItemAffixGenerator {
  private static prefixes: ItemAffix[] = [
    { name: 'Flaming', type: 'prefix', stat: 'attack', value: 15 },
    { name: 'Fortified', type: 'prefix', stat: 'defense', value: 20 },
    { name: 'Vampiric', type: 'prefix', stat: 'health', value: 50 },
    { name: 'Swift', type: 'prefix', stat: 'speed', value: 10 },
    { name: 'Mystic', type: 'prefix', stat: 'mana', value: 40 },
    { name: 'Deadly', type: 'prefix', stat: 'critical', value: 8 }
  ];

  private static suffixes: ItemAffix[] = [
    { name: 'of the Berserker', type: 'suffix', stat: 'attack', value: 25 },
    { name: 'of the Titan', type: 'suffix', stat: 'health', value: 100 },
    { name: 'of the Wind', type: 'suffix', stat: 'speed', value: 15 },
    { name: 'of Carnage', type: 'suffix', stat: 'critical', value: 12 },
    { name: 'of the Archmage', type: 'suffix', stat: 'mana', value: 60 }
  ];

  public static rollPrefix(): ItemAffix {
    return this.prefixes[Math.floor(Math.random() * this.prefixes.length)];
  }

  public static rollSuffix(): ItemAffix {
    return this.suffixes[Math.floor(Math.random() * this.suffixes.length)];
  }
}
