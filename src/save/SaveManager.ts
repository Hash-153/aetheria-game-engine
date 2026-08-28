/**
 * SaveManager.ts
 * Multi-slot Game State persistence system with CRC32 integrity validation.
 */

import { Checksum } from './Checksum';

export interface GameSaveData {
  version: number;
  timestamp: number;
  playerLevel: number;
  playerGold: number;
  playerHealth: number;
  currentZone: string;
  inventoryItemIds: string[];
}

export class SaveManager {
  private static STORAGE_PREFIX = 'voidstalker_save_slot_';

  public static saveGame(slotIndex: number, data: GameSaveData): boolean {
    try {
      const json = JSON.stringify(data);
      const checksum = Checksum.crc32(json);
      const payload = JSON.stringify({ checksum, data: json });
      localStorage.setItem(`${this.STORAGE_PREFIX}${slotIndex}`, payload);
      return true;
    } catch (err) {
      console.error('Failed to save game:', err);
      return false;
    }
  }

  public static loadGame(slotIndex: number): GameSaveData | null {
    try {
      const raw = localStorage.getItem(`${this.STORAGE_PREFIX}${slotIndex}`);
      if (!raw) return null;

      const payload = JSON.parse(raw);
      const computedChecksum = Checksum.crc32(payload.data);

      if (computedChecksum !== payload.checksum) {
        console.error('Save file checksum mismatch: File corrupted or modified!');
        return null;
      }

      return JSON.parse(payload.data) as GameSaveData;
    } catch (err) {
      console.error('Failed to load game:', err);
      return null;
    }
  }

  public static deleteSave(slotIndex: number): void {
    localStorage.removeItem(`${this.STORAGE_PREFIX}${slotIndex}`);
  }
}
