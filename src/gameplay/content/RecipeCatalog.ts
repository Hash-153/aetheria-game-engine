/**
 * RecipeCatalog.ts
 * Comprehensive crafting encyclopedia for Blacksmithing, Alchemy, Enchanting, and Inscription.
 */

import { CraftingRecipe } from '../inventory/CraftingSystem';
import { ItemCatalog } from './ItemCatalog';

export class RecipeCatalog {
  public static readonly RECIPES: CraftingRecipe[] = [
    // 1. Blacksmithing Weapons & Armor
    {
      id: 'rcp_forge_iron_sword',
      name: 'Forge: Iron Broadsword',
      resultItem: ItemCatalog.WEAPONS.find(w => w.id === 'wpn_iron_broadsword')!,
      resultQuantity: 1,
      requiredLevel: 1,
      ingredients: [
        { itemId: 'mat_iron_ore', quantity: 5 }
      ]
    },
    {
      id: 'rcp_forge_steel_claymore',
      name: 'Forge: Steel Claymore',
      resultItem: ItemCatalog.WEAPONS.find(w => w.id === 'wpn_steel_claymore')!,
      resultQuantity: 1,
      requiredLevel: 3,
      ingredients: [
        { itemId: 'mat_iron_ore', quantity: 12 },
        { itemId: 'mat_mithril_ingot', quantity: 2 }
      ]
    },
    {
      id: 'rcp_forge_flameberge',
      name: 'Forge: Flamberge of Infernus',
      resultItem: ItemCatalog.WEAPONS.find(w => w.id === 'wpn_flameberge_infernus')!,
      resultQuantity: 1,
      requiredLevel: 8,
      ingredients: [
        { itemId: 'mat_mithril_ingot', quantity: 8 },
        { itemId: 'mat_dragon_heartstring', quantity: 1 }
      ]
    },
    {
      id: 'rcp_forge_astral_blade',
      name: 'Forge: Astral Voidblade',
      resultItem: ItemCatalog.WEAPONS.find(w => w.id === 'wpn_astral_voidblade')!,
      resultQuantity: 1,
      requiredLevel: 15,
      ingredients: [
        { itemId: 'mat_mithril_ingot', quantity: 15 },
        { itemId: 'mat_void_essence', quantity: 3 }
      ]
    },

    // 2. Alchemy Potions
    {
      id: 'rcp_brew_minor_health',
      name: 'Brew: Minor Health Potion',
      resultItem: ItemCatalog.CONSUMABLES.find(c => c.id === 'con_minor_health_pot')!,
      resultQuantity: 2,
      requiredLevel: 1,
      ingredients: [
        { itemId: 'mat_iron_ore', quantity: 1 }
      ]
    },
    {
      id: 'rcp_brew_greater_health',
      name: 'Brew: Greater Health Potion',
      resultItem: ItemCatalog.CONSUMABLES.find(c => c.id === 'con_greater_health_pot')!,
      resultQuantity: 2,
      requiredLevel: 4,
      ingredients: [
        { itemId: 'mat_mithril_ingot', quantity: 1 }
      ]
    },
    {
      id: 'rcp_brew_elixir_fury',
      name: 'Brew: Elixir of Berserk Fury',
      resultItem: ItemCatalog.CONSUMABLES.find(c => c.id === 'con_elixir_of_fury')!,
      resultQuantity: 1,
      requiredLevel: 6,
      ingredients: [
        { itemId: 'mat_dragon_heartstring', quantity: 1 }
      ]
    }
  ];

  public static getRecipeById(id: string): CraftingRecipe | undefined {
    return this.RECIPES.find(r => r.id === id);
  }
}
