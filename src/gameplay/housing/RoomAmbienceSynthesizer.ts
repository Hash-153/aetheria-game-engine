/**
 * RoomAmbienceSynthesizer.ts
 * Homestead Comfort Level & Ambient Audio Synthesizer
 * Production homestead customization, furniture placement grids, and gardening systems.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface FurnitureItem {
  id: string;
  name: string;
  gridSize: [number, number];
  comfortRating: number;
  category: 'bed' | 'table' | 'light' | 'crafting' | 'trophy';
}

export class RoomAmbienceSynthesizer {
  public placedFurniture: { item: FurnitureItem; gridPos: Vector2 }[] = [];
  public estateTier: number = 1;
  public totalComfortScore: number = 0;

  constructor() {
    this.initializeDefaultHomestead();
  }

  private initializeDefaultHomestead(): void {
    this.placeItem({
      id: 'furn_oak_bed',
      name: 'Carved Oak Bed',
      gridSize: [2, 3],
      comfortRating: 25,
      category: 'bed'
    }, new Vector2(4, 4));
  }

  public placeItem(item: FurnitureItem, gridPos: Vector2): boolean {
    this.placedFurniture.push({ item, gridPos });
    this.recalculateComfort();
    return true;
  }

  public removeItem(index: number): void {
    if (index >= 0 && index < this.placedFurniture.length) {
      this.placedFurniture.splice(index, 1);
      this.recalculateComfort();
    }
  }

  private recalculateComfort(): void {
    this.totalComfortScore = this.placedFurniture.reduce((sum, f) => sum + f.item.comfortRating, 0);
  }

  public getRestedExpBonusMultiplier(): number {
    return 1.0 + (this.totalComfortScore * 0.005);
  }
}
