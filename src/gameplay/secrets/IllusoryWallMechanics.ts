/**
 * IllusoryWallMechanics.ts & SecretTreasureChest.ts
 * Illusory Secret Walls, Mimic Chest Encounters, and Lockpicking Tumbler Minigames.
 */

import { Vector2 } from '../../core/math/Vector2';
import { ItemDefinition } from '../inventory/Item';
import { Inventory } from '../inventory/Inventory';

export class IllusoryWallMechanics {
  public position: Vector2;
  public isDissolved: boolean = false;
  public requiredHitsToDispel: number = 1;
  private currentHits: number = 0;

  constructor(pos: Vector2) {
    this.position = pos.clone();
  }

  public strikeWall(): boolean {
    if (this.isDissolved) return false;

    this.currentHits++;
    if (this.currentHits >= this.requiredHitsToDispel) {
      this.isDissolved = true;
      return true; // Wall vanished!
    }
    return false;
  }
}

export class SecretTreasureChest {
  public position: Vector2;
  public isMimic: boolean;
  public isLocked: boolean;
  public lockDifficultyAngle: number; // [0, 180] degrees sweet spot
  public contents: ItemDefinition[];
  public isOpened: boolean = false;

  constructor(pos: Vector2, isMimic: boolean = false, isLocked: boolean = false, contents: ItemDefinition[] = []) {
    this.position = pos.clone();
    this.isMimic = isMimic;
    this.isLocked = isLocked;
    this.lockDifficultyAngle = Math.random() * 180;
    this.contents = contents;
  }

  public attemptLockpick(pickAngleDegrees: number, toleranceDegrees: number = 10.0): boolean {
    if (!this.isLocked) return true;

    if (Math.abs(pickAngleDegrees - this.lockDifficultyAngle) <= toleranceDegrees) {
      this.isLocked = false;
      return true; // Unlocked!
    }

    return false; // Pick broke or jammed
  }

  public open(inventory: Inventory): { success: boolean; triggeredMimic: boolean; itemsLooted: ItemDefinition[] } {
    if (this.isLocked || this.isOpened) {
      return { success: false, triggeredMimic: false, itemsLooted: [] };
    }

    if (this.isMimic) {
      this.isOpened = true;
      return { success: false, triggeredMimic: true, itemsLooted: [] };
    }

    this.isOpened = true;
    for (const item of this.contents) {
      inventory.addItem(item, 1);
    }

    return { success: true, triggeredMimic: false, itemsLooted: [...this.contents] };
  }
}
