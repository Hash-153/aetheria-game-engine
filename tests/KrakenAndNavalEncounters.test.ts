/**
 * KrakenAndNavalEncounters.test.ts & PetCompanions.test.ts
 * Tests for Kraken boss tentacle mechanics, Whirlpool vector suction, and Pet auto-looting.
 */

import { KrakenBossMechanics } from '../src/gameplay/encounters/naval/KrakenBossMechanics';
import { PetCompanion, PetSkillsCatalog } from '../src/gameplay/companions/PetCompanion';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runKrakenAndPetTests(): void {
  console.log('--- Running Kraken Encounters & Pet Companion Tests ---');

  // 1. Kraken Boss Whirlpool & Tentacles Test
  const kraken = new KrakenBossMechanics(new Vector2(0, 0));
  Assert.isTrue(kraken.tentacles.length === 8, 'Kraken failed to spawn 8 surrounding tentacles');

  // Whirlpool inward suction
  const pull = kraken.computeWhirlpoolPull(new Vector2(30, 0));
  Assert.isTrue(pull.x < 0, 'Whirlpool pull force not directed towards center');

  // 2. Pet Companion Leveling & Affection Test
  const wolfConfig = PetSkillsCatalog.PETS.find(p => p.species === 'Wolf')!;
  const pet = new PetCompanion(wolfConfig);
  Assert.isTrue(pet.affection === 100, 'Initial pet affection mismatch');

  const leveled = pet.gainExperience(100);
  Assert.isTrue(leveled && pet.level === 2, 'Pet failed to level up from 100 experience');

  // 3. Pet Auto-Loot Test
  const inv = new Inventory(10);
  pet.position = new Vector2(50, 50);
  const groundItems = [
    { item: { id: 'coin', name: 'Gold Coin', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 1, sellPrice: 1, icon: '🪙' }, pos: new Vector2(55, 55) },
    { item: { id: 'rock', name: 'Far Rock', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 1, sellPrice: 1, icon: '🪨' }, pos: new Vector2(500, 500) }
  ];

  const looted = pet.autoLoot(groundItems, inv);
  Assert.isTrue(looted === 1, 'Pet failed to loot item in close range');
  Assert.isTrue(groundItems.length === 1 && groundItems[0].item.id === 'rock', 'Far item should remain unlooted');

  console.log('✓ All Kraken Encounters & Pet Companion tests passed successfully.');
}
