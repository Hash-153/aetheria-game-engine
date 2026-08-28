/**
 * LegendarySets.ts
 * Encyclopedia of Tiered Legendary and Mythic Armor Sets.
 * Implements 2-piece, 4-piece, and 6-piece set bonus triggers and passive effects.
 */

export interface SetBonus {
  piecesRequired: number;
  description: string;
  statBonus: Record<string, number>;
}

export interface LegendarySetDefinition {
  id: string;
  name: string;
  lore: string;
  itemIds: string[];
  bonuses: SetBonus[];
}

export class LegendarySets {
  public static readonly SETS: LegendarySetDefinition[] = [
    {
      id: 'set_apocalypse_avatar',
      name: 'Vestments of the Apocalypse Avatar',
      lore: 'Forged from the primordial cinder of the world fracture, these relic armor plates burn with ceaseless cosmic fire.',
      itemIds: [
        'arm_apoc_crown',
        'arm_apoc_chest',
        'arm_apoc_greaves',
        'arm_apoc_boots',
        'arm_apoc_ring',
        'wpn_apocalypse_edge'
      ],
      bonuses: [
        {
          piecesRequired: 2,
          description: '+50 Fire Damage and 10% Critical Strike Chance.',
          statBonus: { attack: 50, critical: 10 }
        },
        {
          piecesRequired: 4,
          description: 'Fire spells trigger a secondary lava explosion dealing 150% damage.',
          statBonus: { attack: 120, health: 250 }
        },
        {
          piecesRequired: 6,
          description: 'Transforms character into an Avatar of Infernus: +50% Movement Speed and immunity to crowd control.',
          statBonus: { attack: 300, health: 600, speed: 50 }
        }
      ]
    },
    {
      id: 'set_astral_shadow_walker',
      name: 'Regalia of the Astral Shadowalker',
      lore: 'Woven from celestial starlight and abyssal silk, allowing the wearer to slip between dimensions unnoticed.',
      itemIds: [
        'arm_shadow_cowl',
        'arm_shadow_tunic',
        'arm_shadow_pants',
        'arm_shadow_boots',
        'arm_shadow_band',
        'wpn_astral_voidblade'
      ],
      bonuses: [
        {
          piecesRequired: 2,
          description: '+25% Movement Speed and +15% Dodge Chance.',
          statBonus: { speed: 25, critical: 15 }
        },
        {
          piecesRequired: 4,
          description: 'Critical strikes reduce all active skill cooldowns by 1.0s.',
          statBonus: { attack: 100, critical: 25 }
        },
        {
          piecesRequired: 6,
          description: 'Shadow Step leaves an illusory duplicate that casts copies of your equipped abilities.',
          statBonus: { attack: 250, speed: 60, critical: 40 }
        }
      ]
    },
    {
      id: 'set_glacial_monolith',
      name: 'Plate of the Glacial Monolith',
      lore: 'Carved from an unbroken block of eternal permafrost from the world apex.',
      itemIds: [
        'arm_frost_helm',
        'arm_frost_carapace',
        'arm_frost_greaves',
        'arm_frost_boots',
        'arm_frost_sigil',
        'wpn_glacial_spire_staff'
      ],
      bonuses: [
        {
          piecesRequired: 2,
          description: '+100 Armor Defense and +200 Maximum Health.',
          statBonus: { defense: 100, health: 200 }
        },
        {
          piecesRequired: 4,
          description: 'Enemies striking you are slowed by 40% for 3 seconds.',
          statBonus: { defense: 250, health: 500 }
        },
        {
          piecesRequired: 6,
          description: 'Taking fatal damage triggers Ice Tomb: become invulnerable and regenerate 50% HP.',
          statBonus: { defense: 500, health: 1200 }
        }
      ]
    }
  ];

  public static getSetById(id: string): LegendarySetDefinition | undefined {
    return this.SETS.find(s => s.id === id);
  }
}
