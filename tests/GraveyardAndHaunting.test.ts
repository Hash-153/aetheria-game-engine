/**
 * GraveyardAndHaunting.test.ts & CulinaryFeastsAndBuffs.test.ts
 * Tests for Graveyard Headstone layouts, Haunting fog sanity drain, Culinary recipes, and Campfire cooking.
 */

import { GraveyardLayoutGenerator, HauntingFogMechanics } from '../src/procgen/graveyard/GraveyardLayoutGenerator';
import { CulinaryRecipesCatalog, CookingCampfire } from '../src/gameplay/content/cooking/CulinaryRecipesCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGraveyardAndCookingTests(): void {
  console.log('--- Running Graveyard & Culinary Tests ---');

  // 1. Graveyard Layout Generation Test
  const graveyard = GraveyardLayoutGenerator.generateGraveyard(3, 4, 10.0);
  Assert.isTrue(graveyard.headstones.length === 12, 'Graveyard headstone count mismatch');
  Assert.isTrue(graveyard.props.some(p => p.type === 'prop_stone_mausoleum'), 'Graveyard missing mausoleum crypt');

  // 2. Haunting Fog Sanity Drain Test
  Assert.isTrue(HauntingFogMechanics.SPECTRAL_FOG.sanityDrainPerSec === 2.5, 'Haunting fog sanity drain mismatch');

  // 3. Culinary Recipes & Cooking Campfire Test
  const ribsRecipe = CulinaryRecipesCatalog.RECIPES.find(r => r.id === 'food_dragon_ribs')!;
  const inv = new Inventory(10);

  // Attempt cooking without ingredients
  Assert.isTrue(!CookingCampfire.cookRecipe(ribsRecipe, inv), 'Cooking should fail when ingredients are missing');

  // Add required ingredients
  inv.addItem({ id: 'mat_dragon_meat', name: 'Dragon Meat', description: '', category: 3, rarity: 'Rare' as any, maxStack: 99, buyPrice: 10, sellPrice: 5, icon: '🥩' }, 2);
  inv.addItem({ id: 'mat_spicy_peppers', name: 'Spicy Peppers', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 5, sellPrice: 2, icon: '🌶️' }, 3);

  Assert.isTrue(CookingCampfire.cookRecipe(ribsRecipe, inv), 'Cooking failed with valid ingredients');
  Assert.isTrue(inv.getItemCount('con_dragon_ribs') === 1, 'Cooked dragon ribs not found in inventory');
  Assert.isTrue(inv.getItemCount('mat_dragon_meat') === 0, 'Ingredients were not consumed during cooking');

  console.log('✓ All Graveyard & Culinary tests passed successfully.');
}
