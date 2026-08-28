/**
 * CharacterTransferManager.ts
 * Cross-Realm Character Migration, Duplicate Name Disambiguation, and Barber Customization.
 */

export interface CharacterTransferPayload {
  playerId: string;
  sourceRealm: string;
  targetRealm: string;
  characterName: string;
  level: number;
  gold: number;
}

export class CharacterTransferManager {
  private existingNamesOnRealms = new Map<string, Set<string>>(); // realm -> Set of names

  constructor() {
    this.existingNamesOnRealms.set('Realm_Aetheria_East', new Set(['Arthur', 'Merlin', 'Lancelot']));
    this.existingNamesOnRealms.set('Realm_Aetheria_West', new Set(['Vane', 'Osiris', 'Lyra']));
  }

  public validateAndTransfer(payload: CharacterTransferPayload): { success: boolean; finalName: string; requiresRename: boolean } {
    if (!this.existingNamesOnRealms.has(payload.targetRealm)) {
      this.existingNamesOnRealms.set(payload.targetRealm, new Set());
    }

    const targetNames = this.existingNamesOnRealms.get(payload.targetRealm)!;

    if (targetNames.has(payload.characterName)) {
      // Conflict exists, require rename
      return { success: true, finalName: payload.characterName + '_Migrated', requiresRename: true };
    }

    targetNames.add(payload.characterName);
    return { success: true, finalName: payload.characterName, requiresRename: false };
  }
}
