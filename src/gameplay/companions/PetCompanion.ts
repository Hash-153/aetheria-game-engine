/**
 * PetCompanion.ts & PetSkillsCatalog.ts
 * Companion Pets with Affection Meters, Auto-Looting, and Passive Buff Auras.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Inventory } from '../inventory/Inventory';
import { ItemDefinition } from '../inventory/Item';

export interface PetConfig {
  id: string;
  name: string;
  species: 'Wolf' | 'Phoenix' | 'Dragon' | 'Familiar';
  passiveBuffStat: string;
  passiveBuffValue: number;
  autoLootRadius: number;
}

export class PetCompanion {
  public config: PetConfig;
  public level: number = 1;
  public experience: number = 0;
  public affection: number = 100; // [0, 100]
  public position: Vector2 = new Vector2();

  constructor(config: PetConfig) {
    this.config = config;
  }

  public feedTreat(): void {
    this.affection = Math.min(100, this.affection + 25);
  }

  public gainExperience(amount: number): boolean {
    this.experience += amount;
    if (this.experience >= this.level * 100) {
      this.experience -= this.level * 100;
      this.level++;
      return true; // Leveled up!
    }
    return false;
  }

  /** Automatically collects ground loot within auto-loot radius */
  public autoLoot(groundItems: Array<{ item: ItemDefinition; pos: Vector2 }>, inventory: Inventory): number {
    let collectedCount = 0;

    for (let i = groundItems.length - 1; i >= 0; i--) {
      const gItem = groundItems[i];
      if (this.position.distanceTo(gItem.pos) <= this.config.autoLootRadius) {
        inventory.addItem(gItem.item, 1);
        groundItems.splice(i, 1);
        collectedCount++;
      }
    }

    return collectedCount;
  }
}

export class PetSkillsCatalog {
  public static readonly PETS: PetConfig[] = [
    {
      id: 'pet_direwolf_pup',
      name: 'Shadowfang Wolf Pup',
      species: 'Wolf',
      passiveBuffStat: 'attack',
      passiveBuffValue: 15,
      autoLootRadius: 80.0
    },
    {
      id: 'pet_baby_phoenix',
      name: 'Solar Dawn Phoenix',
      species: 'Phoenix',
      passiveBuffStat: 'health',
      passiveBuffValue: 50,
      autoLootRadius: 100.0
    },
    {
      id: 'pet_arcane_familiar',
      name: 'Ethereal Sprite Familiar',
      species: 'Familiar',
      passiveBuffStat: 'mana',
      passiveBuffValue: 80,
      autoLootRadius: 120.0
    }
  ];
}
