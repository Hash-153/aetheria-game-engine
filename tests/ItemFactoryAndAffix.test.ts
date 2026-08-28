/**
 * ItemFactoryAndAffix.test.ts
 * Tests for Procedural Item Factory generation, Affix application, and Reforging rerolls.
 */

import { ProceduralItemFactory } from '../src/gameplay/crafting/synthesis/ProceduralItemFactory';
import { ReforgingStation } from '../src/gameplay/crafting/synthesis/ReforgingStation';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runItemFactoryTests(): void {
  console.log('--- Running Procedural Item Factory Tests ---');

  // 1. Procedural Weapon Roll Test
  const weapon = ProceduralItemFactory.createWeapon(20);
  Assert.isTrue(weapon.stats !== undefined && weapon.stats.attack !== undefined && weapon.stats.attack > 50, 'Procedural weapon stat attack below scaling threshold');

  // 2. Procedural Armor Roll Test
  const armor = ProceduralItemFactory.createArmor(20);
  Assert.isTrue(armor.stats !== undefined && armor.stats.defense !== undefined && armor.stats.defense > 40, 'Procedural armor stat defense below scaling threshold');

  // 3. Reforging Station Stat Reroll Test
  const inv = new Inventory(20);
  inv.gold = 500;
  const initialAtk = weapon.stats!.attack;
  const rerollOk = ReforgingStation.rerollStats(weapon, inv, 100);
  Assert.isTrue(rerollOk, 'Reforging station failed to reroll stats');
  Assert.isTrue(inv.gold === 400, 'Reforging station failed to deduct gold cost');

  console.log('✓ All Procedural Item Factory tests passed successfully.');
}
