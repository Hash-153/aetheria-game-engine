/**
 * RunewordsAndSockets.test.ts & FishingAndGathering.test.ts
 * Tests for Runeword validation, Socket combination rules, Fishing tension physics, and Mining exhaustion.
 */

import { RunewordCatalog, RunewordValidator } from '../src/gameplay/content/runewords/RunewordCatalog';
import { FishingMinigame, MiningVeins } from '../src/gameplay/gathering/FishingMinigame';
import { ItemDefinition, ItemCategory } from '../src/gameplay/inventory/Item';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runRunewordAndGatheringTests(): void {
  console.log('--- Running Runewords, Sockets & Gathering Tests ---');

  // 1. Valid Runeword Enigma Test (Jah + Ith + Ber in Armor)
  const armorBase: ItemDefinition = {
    id: 'base_dusk_shroud',
    name: 'Dusk Shroud',
    description: '',
    category: ItemCategory.ARMOR,
    rarity: 'Common' as any,
    maxStack: 1,
    buyPrice: 100,
    sellPrice: 50,
    icon: '🥋'
  };
  const enigmaRw = RunewordValidator.validateRuneword(armorBase, ['rune_jah', 'rune_ith', 'rune_ber']);
  Assert.isTrue(enigmaRw !== null && enigmaRw.id === 'rw_enigma', 'Enigma runeword failed to validate');

  // 2. Illegal Category Runeword Rejection (Enigma in a Weapon)
  const swordBase: ItemDefinition = {
    id: 'base_crystal_sword',
    name: 'Crystal Sword',
    description: '',
    category: ItemCategory.WEAPON,
    rarity: 'Common' as any,
    maxStack: 1,
    buyPrice: 100,
    sellPrice: 50,
    icon: '🗡️'
  };
  const illegalRw = RunewordValidator.validateRuneword(swordBase, ['rune_jah', 'rune_ith', 'rune_ber']);
  Assert.isTrue(illegalRw === null, 'Runeword validator allowed armor runeword in a weapon');

  // 3. Fishing Tension Physics Test
  const fishGame = new FishingMinigame();
  fishGame.hookFish();
  const fishTick1 = fishGame.update(true, 0.5); // Reel for 0.5s
  Assert.isTrue(fishGame.lineTension > 50.0, 'Reeling failed to increase line tension');
  Assert.isTrue(fishGame.fishReelProgress > 20.0, 'Reeling failed to advance catch progress');

  // 4. Mining Vein Depletion Test
  const mining = new MiningVeins();
  const inv = new Inventory(10);
  const strike1 = mining.mineStrike(inv, 60);
  Assert.isTrue(!strike1.depleted, 'Vein should not deplete on first strike');
  const strike2 = mining.mineStrike(inv, 60);
  Assert.isTrue(strike2.depleted, 'Vein failed to deplete when health reached 0');
  Assert.isTrue(inv.getItemCount('mat_iron_ore') > 0, 'Mining failed to add iron ore to inventory');

  console.log('✓ All Runewords, Sockets & Gathering tests passed successfully.');
}
