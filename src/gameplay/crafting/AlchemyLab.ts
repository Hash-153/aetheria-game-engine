/**
 * AlchemyLab.ts
 * Deep Alchemical Brewing Simulation Engine.
 * Features temperature maintenance, herb purity ratings, brewing timers, and failure explosion risks.
 */

import { ItemDefinition } from '../inventory/Item';
import { Inventory } from '../inventory/Inventory';
import { MathUtils } from '../../core/math/MathUtils';

export interface AlchemicalIngredient {
  itemId: string;
  purity: number; // [0.5, 1.5]
}

export class AlchemyLab {
  public cauldronTemperature: number = 20.0; // In Celsius
  public targetTemperature: number = 100.0;
  public stability: number = 100.0; // Stability [0, 100]

  public heatCauldron(amount: number): void {
    this.cauldronTemperature += amount;
    this.checkStability();
  }

  public coolCauldron(amount: number): void {
    this.cauldronTemperature = Math.max(20.0, this.cauldronTemperature - amount);
    this.checkStability();
  }

  private checkStability(): void {
    const tempDiff = Math.abs(this.cauldronTemperature - this.targetTemperature);
    if (tempDiff > 40.0) {
      this.stability = Math.max(0, this.stability - 15.0);
    } else {
      this.stability = Math.min(100.0, this.stability + 5.0);
    }
  }

  public brew(
    ingredients: AlchemicalIngredient[],
    inventory: Inventory,
    outputPotion: ItemDefinition
  ): { success: boolean; outputQuantity: number; exploded: boolean } {
    if (this.stability <= 0) {
      return { success: false, outputQuantity: 0, exploded: true };
    }

    // Calculate total purity score
    let avgPurity = 0;
    for (const ing of ingredients) {
      avgPurity += ing.purity;
    }
    avgPurity /= Math.max(1, ingredients.length);

    const successRoll = (this.stability / 100.0) * avgPurity;
    if (successRoll >= 0.6) {
      const quantity = avgPurity > 1.2 ? 2 : 1;
      inventory.addItem(outputPotion, quantity);
      return { success: true, outputQuantity: quantity, exploded: false };
    }

    return { success: false, outputQuantity: 0, exploded: false };
  }
}
