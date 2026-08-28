/**
 * FishingMinigame.ts & MiningVeins.ts
 * Real-time Fishing Minigame Physics and Ore Vein Mining Gathering Mechanics.
 */

import { ItemDefinition, ItemCategory } from '../inventory/Item';
import { Inventory } from '../inventory/Inventory';

export class FishingMinigame {
  public lineTension: number = 50.0; // [0, 100] (0 = slack/escape, 100 = snap)
  public fishReelProgress: number = 0.0; // [0, 100] (100 = catch)
  public fishEscapeSpeed: number = 8.0;
  public reelPower: number = 15.0;
  public isFishHooked: boolean = false;

  public hookFish(): void {
    this.lineTension = 50.0;
    this.fishReelProgress = 20.0;
    this.isFishHooked = true;
  }

  public update(reeling: boolean, deltaTime: number): { caught: boolean; snapped: boolean; escaped: boolean } {
    if (!this.isFishHooked) return { caught: false, snapped: false, escaped: false };

    if (reeling) {
      this.lineTension = Math.min(100.0, this.lineTension + this.reelPower * deltaTime);
      this.fishReelProgress = Math.min(100.0, this.fishReelProgress + this.reelPower * 0.8 * deltaTime);
    } else {
      this.lineTension = Math.max(0.0, this.lineTension - 25.0 * deltaTime);
      this.fishReelProgress = Math.max(0.0, this.fishReelProgress - this.fishEscapeSpeed * deltaTime);
    }

    if (this.lineTension >= 100.0) {
      this.isFishHooked = false;
      return { caught: false, snapped: true, escaped: false };
    }

    if (this.fishReelProgress <= 0.0) {
      this.isFishHooked = false;
      return { caught: false, snapped: false, escaped: true };
    }

    if (this.fishReelProgress >= 100.0) {
      this.isFishHooked = false;
      return { caught: true, snapped: false, escaped: false };
    }

    return { caught: false, snapped: false, escaped: false };
  }
}

export class MiningVeins {
  public veinHealth: number = 100;
  public oreItemId: string = 'mat_iron_ore';
  public gemDropChance: number = 0.15;

  public mineStrike(inventory: Inventory, pickaxePower: number = 35): { minedOre: number; foundGem: boolean; depleted: boolean } {
    this.veinHealth = Math.max(0, this.veinHealth - pickaxePower);
    const oreYield = Math.floor(pickaxePower * 0.1);
    const foundGem = Math.random() < this.gemDropChance;

    inventory.addItem({
      id: this.oreItemId,
      name: 'Iron Ore',
      description: '',
      category: ItemCategory.MISC,
      rarity: 'Common' as any,
      maxStack: 99,
      buyPrice: 10,
      sellPrice: 5,
      icon: '🪨'
    }, oreYield);

    return { minedOre: oreYield, foundGem, depleted: this.veinHealth <= 0 };
  }
}
