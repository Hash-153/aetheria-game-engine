/**
 * CharacterTransferAndBarber.test.ts
 * Tests for Cross-Realm Character Transfers and Name Conflict Resolutions.
 */

import { CharacterTransferManager, CharacterTransferPayload } from '../src/network/character_transfer/CharacterTransferManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runTransferTests(): void {
  console.log('--- Running Character Transfer & Barber Tests ---');

  // 1. Successful Name Transfer Test (No Conflict)
  const transferMgr = new CharacterTransferManager();
  const payload1: CharacterTransferPayload = {
    playerId: 'p_101',
    sourceRealm: 'Realm_Aetheria_East',
    targetRealm: 'Realm_Aetheria_West',
    characterName: 'Galahad',
    level: 60,
    gold: 5000
  };

  const res1 = transferMgr.validateAndTransfer(payload1);
  Assert.isTrue(res1.success && !res1.requiresRename && res1.finalName === 'Galahad', 'Transfer failed for non-conflicting name');

  // 2. Name Conflict Transfer Test (Name already exists on target realm)
  const payloadConflict: CharacterTransferPayload = {
    playerId: 'p_102',
    sourceRealm: 'Realm_Aetheria_East',
    targetRealm: 'Realm_Aetheria_West',
    characterName: 'Osiris', // Already exists in Realm_Aetheria_West
    level: 60,
    gold: 3000
  };

  const resConflict = transferMgr.validateAndTransfer(payloadConflict);
  Assert.isTrue(resConflict.success && resConflict.requiresRename && resConflict.finalName.includes('Migrated'), 'Conflict resolution failed for duplicate character name');

  console.log('✓ All Character Transfer & Barber tests passed successfully.');
}
