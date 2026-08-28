/**
 * PlayerHouse.ts & FurnitureCatalog.ts
 * Player Housing Customization, Furniture Placement, and Aesthetic Tier Upgrades.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum HouseTier {
  THATCH_COTTAG = 1,
  STONE_MANOR = 2,
  CASTLE_ESTATE = 3
}

export interface PlacedFurniture {
  id: string;
  furnitureId: string;
  position: Vector2;
  rotation: number; // 0, 90, 180, 270 degrees
}

export interface FurnitureDefinition {
  id: string;
  name: string;
  category: 'BED' | 'TABLE' | 'LIGHTING' | 'STORAGE' | 'TROPHY';
  comfortBonus: number;
  width: number;
  height: number;
}

export class PlayerHouse {
  public ownerId: string;
  public tier: HouseTier = HouseTier.THATCH_COTTAG;
  public furniture: PlacedFurniture[] = [];
  public wallpaperTheme: string = 'rustic_wood';
  public flooringTheme: string = 'cobblestone';

  constructor(ownerId: string) {
    this.ownerId = ownerId;
  }

  public placeFurniture(furnitureId: string, pos: Vector2, rot: number = 0): PlacedFurniture | null {
    // Check max items limit based on house tier
    const maxItems = this.tier === HouseTier.CASTLE_ESTATE ? 100 : this.tier === HouseTier.STONE_MANOR ? 50 : 20;
    if (this.furniture.length >= maxItems) return null;

    const item: PlacedFurniture = {
      id: 'furn_' + Math.random().toString(36).substr(2, 9),
      furnitureId,
      position: pos.clone(),
      rotation: rot
    };

    this.furniture.push(item);
    return item;
  }

  public removeFurniture(instanceId: string): boolean {
    const before = this.furniture.length;
    this.furniture = this.furniture.filter(f => f.id !== instanceId);
    return this.furniture.length < before;
  }
}

export class FurnitureCatalog {
  public static readonly ITEMS: FurnitureDefinition[] = [
    { id: 'fn_velvet_bed', name: 'Four-Poster Velvet Bed', category: 'BED', comfortBonus: 25, width: 2, height: 3 },
    { id: 'fn_oak_table', name: 'Grand Oak Banquet Table', category: 'TABLE', comfortBonus: 15, width: 4, height: 2 },
    { id: 'fn_chandelier', name: 'Crystal Chandelier', category: 'LIGHTING', comfortBonus: 20, width: 2, height: 2 },
    { id: 'fn_dragon_head', name: 'Mounted Dragon Head Trophy', category: 'TROPHY', comfortBonus: 35, width: 2, height: 1 }
  ];
}
