/**
 * CatacombVaultAndTombTraps.test.ts & PlayerHousingAndFurniture.test.ts
 * Tests for Catacomb Sarcophagi layout, Scarab Swarm traps, and Player Housing Furniture placement.
 */

import { CatacombVaultGenerator, MummyCurseTrap } from '../src/procgen/crypt_interiors/CatacombVaultGenerator';
import { PlayerHouse, HouseTier, FurnitureCatalog } from '../src/gameplay/housing/PlayerHouse';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCatacombAndHousingTests(): void {
  console.log('--- Running Catacombs & Player Housing Tests ---');

  // 1. Catacomb Vault Layout Test
  const vaultProps = CatacombVaultGenerator.generateVault(12, 16);
  Assert.isTrue(vaultProps.length > 5, 'Catacomb vault generator produced too few props');
  Assert.isTrue(vaultProps.some(p => p.type === 'prop_ornate_sarcophagus'), 'Vault missing pharaoh sarcophagus');
  Assert.isTrue(vaultProps.some(p => p.type === 'prop_canopic_urn'), 'Vault missing canopic urns');

  // 2. Mummy Scarab Swarm Trap Test
  Assert.isTrue(MummyCurseTrap.SCARAB_SWARM.swarmSize === 12, 'Scarab swarm size mismatch');

  // 3. Player Housing & Furniture Placement Test
  const house = new PlayerHouse('player_hero_1');
  Assert.isTrue(house.tier === HouseTier.THATCH_COTTAG, 'Initial house tier mismatch');

  const placed = house.placeFurniture('fn_velvet_bed', new Vector2(4, 4), 90);
  Assert.isTrue(placed !== null && house.furniture.length === 1, 'Failed to place velvet bed');

  const removed = house.removeFurniture(placed.id);
  Assert.isTrue(removed && house.furniture.length === 0, 'Failed to remove furniture');

  // 4. Furniture Catalog Item Test
  const bedDef = FurnitureCatalog.ITEMS.find(f => f.id === 'fn_velvet_bed');
  Assert.isTrue(bedDef !== undefined && bedDef.comfortBonus === 25, 'Velvet bed comfort stats mismatch');

  console.log('✓ All Catacombs & Player Housing tests passed successfully.');
}
