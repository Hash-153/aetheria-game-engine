/**
 * BlacksmithingBlueprints.ts & AlchemyFormulas.ts
 * Deep Crafting Recipes, Material Requirements, and Forge Temperature Specifications.
 */

import { CraftingRecipe } from '../../inventory/CraftingSystem';

export class BlacksmithingBlueprints {
  public static readonly RECIPES: CraftingRecipe[] = [
    {
      id: 'crf_iron_arming_sword',
      name: 'Forged Iron Arming Sword',
      ingredients: [
        { itemId: 'mat_iron_ore', quantity: 5 },
        { itemId: 'mat_hardwood_plank', quantity: 2 }
      ],
      resultItemId: 'swd_tempered_arming_sword',
      resultQuantity: 1,
      goldCost: 20
    },
    {
      id: 'crf_adamant_greathelm',
      name: 'Adamantine Greathelm',
      ingredients: [
        { itemId: 'mat_mithril_ingot', quantity: 8 },
        { itemId: 'mat_iron_ore', quantity: 15 }
      ],
      resultItemId: 'arm_adamant_greathelm',
      resultQuantity: 1,
      goldCost: 150
    },
    {
      id: 'crf_flameberge_infernus',
      name: 'Flamberge of Infernus',
      ingredients: [
        { itemId: 'mat_dragon_heartstring', quantity: 1 },
        { itemId: 'mat_mithril_ingot', quantity: 10 },
        { itemId: 'mat_iron_ore', quantity: 20 }
      ],
      resultItemId: 'wpn_flameberge_infernus',
      resultQuantity: 1,
      goldCost: 500
    }
  ];
}

export class AlchemyFormulas {
  public static readonly RECIPES: CraftingRecipe[] = [
    {
      id: 'crf_minor_health_potion',
      name: 'Minor Health Potion',
      ingredients: [
        { itemId: 'mat_dragonroot_leaf', quantity: 2 },
        { itemId: 'mat_clean_water', quantity: 1 }
      ],
      resultItemId: 'con_minor_health_pot',
      resultQuantity: 1,
      goldCost: 5
    },
    {
      id: 'crf_greater_health_potion',
      name: 'Greater Health Potion',
      ingredients: [
        { itemId: 'mat_dragonroot_leaf', quantity: 4 },
        { itemId: 'mat_sunbloom_flower', quantity: 2 },
        { itemId: 'mat_clean_water', quantity: 1 }
      ],
      resultItemId: 'con_greater_health_pot',
      resultQuantity: 1,
      goldCost: 25
    },
    {
      id: 'crf_elixir_of_fury',
      name: 'Berserker Elixir of Fury',
      ingredients: [
        { itemId: 'mat_dragon_heartstring', quantity: 1 },
        { itemId: 'mat_dragonroot_leaf', quantity: 5 }
      ],
      resultItemId: 'con_elixir_of_fury',
      resultQuantity: 1,
      goldCost: 100
    }
  ];
}
