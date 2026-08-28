/**
 * ItemCatalog.ts
 * Massive encyclopedia of equipment, weapons, consumables, runes, and materials.
 * Includes complete item stat scaling, rarity tiers, sell values, and flavor lore.
 */

import { ItemDefinition, ItemCategory } from '../inventory/Item';
import { ItemRarity } from '../../procgen/LootTableGenerator';

export class ItemCatalog {
  public static readonly WEAPONS: ItemDefinition[] = [
    // Swords
    {
      id: 'wpn_rusted_shortsword',
      name: 'Rusted Shortsword',
      description: 'A weathered blade salvaged from the catacombs. Slightly dull but functional.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 20,
      sellPrice: 8,
      icon: '🗡️',
      stats: { attack: 12, speed: 5 }
    },
    {
      id: 'wpn_iron_broadsword',
      name: 'Iron Broadsword',
      description: 'Standard issue military broadsword forged from tempered high-carbon iron.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 60,
      sellPrice: 24,
      icon: '🗡️',
      stats: { attack: 22, defense: 4 }
    },
    {
      id: 'wpn_steel_claymore',
      name: 'Steel Claymore',
      description: 'A heavy two-handed greatsword capable of cleaving multiple foes in wide arcs.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.MAGIC,
      maxStack: 1,
      buyPrice: 150,
      sellPrice: 60,
      icon: '🗡️',
      stats: { attack: 45, critical: 8 }
    },
    {
      id: 'wpn_mithril_rapier',
      name: 'Mithril Rapier',
      description: 'Featherlight fencing blade that pierces heavy armor with blinding thrusts.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 380,
      sellPrice: 150,
      icon: '🤺',
      stats: { attack: 52, critical: 18, speed: 20 }
    },
    {
      id: 'wpn_flameberge_infernus',
      name: 'Flamberge of Infernus',
      description: 'A wavy zweihander radiating intense primordial magma heat.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 550,
      sellPrice: 220,
      icon: '🔥🗡️',
      stats: { attack: 72, critical: 12 }
    },
    {
      id: 'wpn_astral_voidblade',
      name: 'Astral Voidblade',
      description: 'Forged from a collapsed star core, its edge phases directly through physical matter.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1200,
      sellPrice: 600,
      icon: '✨🗡️',
      stats: { attack: 110, critical: 25, speed: 15 }
    },
    {
      id: 'wpn_apocalypse_edge',
      name: 'Edge of the Apocalypse',
      description: 'Mythical relic blade inscribed with the forbidden runes of world sundering.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 5000,
      sellPrice: 2500,
      icon: '⚡🗡️',
      stats: { attack: 185, critical: 35, speed: 30, health: 150 }
    },

    // Staves & Wands
    {
      id: 'wpn_apprentice_staff',
      name: "Apprentice's Oak Staff",
      description: 'A simple carved oak branch attuned to minor arcane flow.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 30,
      sellPrice: 12,
      icon: '🦯',
      stats: { attack: 8, mana: 30 }
    },
    {
      id: 'wpn_glacial_spire_staff',
      name: 'Glacial Spire Staff',
      description: 'Topped with an everlasting permafrost crystal from the northern tundra peaks.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 420,
      sellPrice: 180,
      icon: '❄️🦯',
      stats: { attack: 40, mana: 120, critical: 10 }
    },
    {
      id: 'wpn_archmages_chronostaff',
      name: "Archmage's Chronostaff",
      description: 'Manipulates local temporal dilation to hasten spellcasting cycles.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1400,
      sellPrice: 700,
      icon: '🔮🦯',
      stats: { attack: 95, mana: 250, speed: 25, critical: 20 }
    },

    // Bows & Crossbows
    {
      id: 'wpn_hunting_shortbow',
      name: 'Hunting Shortbow',
      description: 'Flexible yew wood bow used by forest rangers for quick encounters.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 45,
      sellPrice: 18,
      icon: '🏹',
      stats: { attack: 16, speed: 10 }
    },
    {
      id: 'wpn_windrunner_composite',
      name: 'Windrunner Composite Bow',
      description: 'Reinforced with dragon sinew to propel piercing arrows at supersonic speed.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 490,
      sellPrice: 200,
      icon: '🌪️🏹',
      stats: { attack: 64, critical: 22, speed: 25 }
    },

    // Daggers
    {
      id: 'wpn_shadow_stiletto',
      name: 'Shadow Stiletto',
      description: 'Tipped with concentrated belladonna extract to guarantee lethal precision strikes.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 350,
      sellPrice: 140,
      icon: '🗡️',
      stats: { attack: 38, critical: 30, speed: 35 }
    }
  ];

  public static readonly ARMOR: ItemDefinition[] = [
    // Helmets
    {
      id: 'arm_leather_cap',
      name: 'Leather Cap',
      description: 'Tanned cowhide cap providing basic head protection.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 25,
      sellPrice: 10,
      icon: '🧢',
      stats: { defense: 6, health: 15 }
    },
    {
      id: 'arm_knights_greathelm',
      name: "Knight's Greathelm",
      description: 'Heavy steel helmet with a cross slit visor.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MAGIC,
      maxStack: 1,
      buyPrice: 120,
      sellPrice: 48,
      icon: '🪖',
      stats: { defense: 22, health: 40 }
    },
    {
      id: 'arm_crown_of_tempests',
      name: 'Crown of the Tempest God',
      description: 'Electrified circlet crackling with contained lightning bolts.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 950,
      sellPrice: 475,
      icon: '👑',
      stats: { defense: 45, mana: 150, critical: 15 }
    },

    // Chestplates
    {
      id: 'arm_padded_tunic',
      name: 'Padded Linen Tunic',
      description: 'Multiple quilted layers of sturdy linen.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 35,
      sellPrice: 14,
      icon: '🥋',
      stats: { defense: 10, speed: 5 }
    },
    {
      id: 'arm_dragonscale_hauberk',
      name: 'Dragonscale Hauberk',
      description: 'Woven from molted crimson dragon scales, immune to mundane heat.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 620,
      sellPrice: 280,
      icon: '🛡️',
      stats: { defense: 58, health: 120 }
    },
    {
      id: 'arm_void_carapace',
      name: 'Aegis of the Void Carapace',
      description: 'Living abyssal chitin that absorbs incoming kinetic shocks.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 4500,
      sellPrice: 2200,
      icon: '🌌🛡️',
      stats: { defense: 125, health: 300, mana: 100 }
    },

    // Boots
    {
      id: 'arm_leather_boots',
      name: 'Traveler Boots',
      description: 'Comfortable boots designed for trekking through marshland.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 30,
      sellPrice: 12,
      icon: '🥾',
      stats: { defense: 5, speed: 12 }
    },
    {
      id: 'arm_seven_league_striders',
      name: 'Seven-League Striders',
      description: 'Enchanted winged greaves that grant extraordinary movement speed.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 850,
      sellPrice: 420,
      icon: '🪽🥾',
      stats: { defense: 28, speed: 50, critical: 10 }
    }
  ];

  public static readonly CONSUMABLES: ItemDefinition[] = [
    {
      id: 'con_minor_health_pot',
      name: 'Minor Health Potion',
      description: 'Restores 40 Health.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.COMMON,
      maxStack: 20,
      buyPrice: 15,
      sellPrice: 6,
      icon: '🧪',
      stats: { health: 40 }
    },
    {
      id: 'con_greater_health_pot',
      name: 'Greater Health Potion',
      description: 'Restores 120 Health.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.MAGIC,
      maxStack: 20,
      buyPrice: 50,
      sellPrice: 20,
      icon: '🧪',
      stats: { health: 120 }
    },
    {
      id: 'con_elixir_of_fury',
      name: 'Elixir of Berserk Fury',
      description: 'Increases Attack Power by 35% for 30 seconds.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.RARE,
      maxStack: 10,
      buyPrice: 100,
      sellPrice: 40,
      icon: '🍷',
      stats: { attack: 35 }
    }
  ];

  public static readonly MATERIALS: ItemDefinition[] = [
    {
      id: 'mat_iron_ore',
      name: 'Iron Ore',
      description: 'Raw unrefined iron mined from cavern walls.',
      category: ItemCategory.MATERIAL,
      rarity: ItemRarity.COMMON,
      maxStack: 99,
      buyPrice: 5,
      sellPrice: 2,
      icon: '🪨'
    },
    {
      id: 'mat_mithril_ingot',
      name: 'Mithril Ingot',
      description: 'Refined magical silver metal prized by elven blacksmiths.',
      category: ItemCategory.MATERIAL,
      rarity: ItemRarity.RARE,
      maxStack: 99,
      buyPrice: 60,
      sellPrice: 25,
      icon: '🪙'
    },
    {
      id: 'mat_dragon_heartstring',
      name: 'Dragon Heartstring',
      description: 'Pulsing tendon containing intense draconic pyro-mana.',
      category: ItemCategory.MATERIAL,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 99,
      buyPrice: 350,
      sellPrice: 150,
      icon: '🫀'
    },
    {
      id: 'mat_void_essence',
      name: 'Void Essence',
      description: 'Coalesced dark energy collected from rift rifts.',
      category: ItemCategory.MATERIAL,
      rarity: ItemRarity.MYTHIC,
      maxStack: 99,
      buyPrice: 1000,
      sellPrice: 450,
      icon: '🔮'
    }
  ];

  public static getAllItems(): ItemDefinition[] {
    return [
      ...this.WEAPONS,
      ...this.ARMOR,
      ...this.CONSUMABLES,
      ...this.MATERIALS
    ];
  }
}
