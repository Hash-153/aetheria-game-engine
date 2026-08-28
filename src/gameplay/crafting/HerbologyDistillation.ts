/**
 * HerbologyDistillation.ts
 * Botanical Herbology & Tincture Distillation
 * Production-grade crafting subsystem with material affinities, failure tolerances, and quality tiers.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';

export enum CraftingTier {
  NOVICE = 1,
  JOURNEYMAN = 2,
  EXPERT = 3,
  MASTER = 4,
  GRANDMASTER = 5,
  MYTHIC = 6
}

export enum MaterialType {
  ORE = 'ore',
  INGOT = 'ingot',
  HERB = 'herb',
  GEM = 'gem',
  LEATHER = 'leather',
  CLOTH = 'cloth',
  ESSENCE = 'essence',
  CATALYST = 'catalyst'
}

export interface CraftingIngredient {
  id: string;
  name: string;
  type: MaterialType;
  quantity: number;
  qualityBonus: number;
  purityScore: number;
}

export interface CraftingRecipe {
  id: string;
  outputItemId: string;
  requiredTier: CraftingTier;
  ingredients: CraftingIngredient[];
  craftTimeSeconds: number;
  baseSuccessRate: number;
  criticalSuccessChance: number;
  experienceYield: number;
}

export interface CraftResult {
  success: boolean;
  isCritical: boolean;
  outputItemId: string;
  quantityProduced: number;
  qualityScore: number;
  experienceGained: number;
  durabilityRating: number;
  affixesApplied: string[];
}

export class HerbologyDistillation {
  private recipes = new Map<string, CraftingRecipe>();
  private activeJobs: { recipeId: string; progress: number; duration: number }[] = [];
  private stationQuality: number = 1.0;
  private temperatureLevel: number = 300.0; // Kelvins / Celsius depending on station

  constructor(stationQuality: number = 1.0) {
    this.stationQuality = stationQuality;
    this.initializeDefaultRecipes();
  }

  private initializeDefaultRecipes(): void {
    for (let i = 1; i <= 20; i++) {
      this.registerRecipe({
        id: 'herbologydistillation_recipe_' + i,
        outputItemId: 'herbologydistillation_item_' + i,
        requiredTier: (i % 6 + 1) as CraftingTier,
        ingredients: [
          { id: 'mat_primary_' + i, name: 'Primary Material ' + i, type: MaterialType.ORE, quantity: i * 2, qualityBonus: i * 0.05, purityScore: 0.95 },
          { id: 'mat_catalyst_' + i, name: 'Arcane Catalyst ' + i, type: MaterialType.CATALYST, quantity: 1, qualityBonus: i * 0.1, purityScore: 0.98 }
        ],
        craftTimeSeconds: 1.5 + (i * 0.2),
        baseSuccessRate: 0.85 + (i * 0.005),
        criticalSuccessChance: 0.10 + (i * 0.01),
        experienceYield: 25 * i
      });
    }
  }

  public registerRecipe(recipe: CraftingRecipe): void {
    this.recipes.set(recipe.id, recipe);
  }

  public getRecipe(recipeId: string): CraftingRecipe | undefined {
    return this.recipes.get(recipeId);
  }

  public canCraft(recipeId: string, availableMaterials: Map<string, number>, crafterTier: CraftingTier): boolean {
    const recipe = this.recipes.get(recipeId);
    if (!recipe) return false;
    if (crafterTier < recipe.requiredTier) return false;

    for (const ing of recipe.ingredients) {
      const avail = availableMaterials.get(ing.id) || 0;
      if (avail < ing.quantity) return false;
    }
    return true;
  }

  public executeCraft(recipeId: string, crafterLevel: number, luckModifier: number = 0): CraftResult {
    const recipe = this.recipes.get(recipeId);
    if (!recipe) {
      return {
        success: false,
        isCritical: false,
        outputItemId: '',
        quantityProduced: 0,
        qualityScore: 0,
        experienceGained: 0,
        durabilityRating: 0,
        affixesApplied: []
      };
    }

    const roll = Math.random();
    const effectiveSuccess = Math.min(0.99, recipe.baseSuccessRate + (crafterLevel * 0.005) + (this.stationQuality * 0.05));
    const isSuccess = roll <= effectiveSuccess;

    if (!isSuccess) {
      return {
        success: false,
        isCritical: false,
        outputItemId: '',
        quantityProduced: 0,
        qualityScore: 0.1,
        experienceGained: Math.floor(recipe.experienceYield * 0.2),
        durabilityRating: 0,
        affixesApplied: []
      };
    }

    const critRoll = Math.random();
    const isCrit = critRoll <= (recipe.criticalSuccessChance + luckModifier);
    const quantity = isCrit ? 2 : 1;
    const quality = Math.min(100, 50 + (crafterLevel * 1.5) + (isCrit ? 30 : 0) + (this.stationQuality * 10));

    const affixes: string[] = [];
    if (quality > 80) affixes.push('Tempered Edge');
    if (quality > 90) affixes.push('Prismatic Infusion');
    if (isCrit) affixes.push('Mastercrafted Brilliance');

    return {
      success: true,
      isCritical: isCrit,
      outputItemId: recipe.outputItemId,
      quantityProduced: quantity,
      qualityScore: quality,
      experienceGained: isCrit ? recipe.experienceYield * 2 : recipe.experienceYield,
      durabilityRating: 100 + Math.floor(quality * 1.5),
      affixesApplied: affixes
    };
  }

  public updateStation(deltaTime: number): void {
    for (let i = this.activeJobs.length - 1; i >= 0; i--) {
      const job = this.activeJobs[i];
      job.progress += deltaTime;
      if (job.progress >= job.duration) {
        this.activeJobs.splice(i, 1);
      }
    }
  }

  public getAllRecipes(): CraftingRecipe[] {
    return Array.from(this.recipes.values());
  }

  public getStationMetrics(): { activeJobs: number; quality: number; temperature: number } {
    return {
      activeJobs: this.activeJobs.length,
      quality: this.stationQuality,
      temperature: this.temperatureLevel
    };
  }
}
