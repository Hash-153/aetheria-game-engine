/**
 * EnvironmentalHazardSystem.ts
 * Manages biome environmental hazard ticks, exposure buildup, and elemental resistances.
 */

export type WeatherHazardType = 'ACID_RAIN' | 'BLIZZARD' | 'MAGMA_SURGE' | 'SANDSTORM' | 'VOID_MIASMA';

export interface HazardProfile {
  type: WeatherHazardType;
  damagePerTick: number;
  tickIntervalSeconds: number;
  element: 'Physical' | 'Fire' | 'Ice' | 'Poison' | 'Void';
  statusDebuffId?: string;
  visibilityModifier: number; // 0.0 (blind) to 1.0 (clear)
}

export interface ProtectedShelterZone {
  id: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export interface HazardTargetEntity {
  id: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  elementalResistances: Record<string, number>; // 0.0 to 1.0 (damage reduction ratio)
  appliedDebuffs: string[];
}

export class EnvironmentalHazardSystem {
  private activeHazard: HazardProfile | null = null;
  private shelters: ProtectedShelterZone[] = [];
  private accumulatedTickTime: number = 0;

  public setWeatherHazard(hazard: HazardProfile | null): void {
    this.activeHazard = hazard;
    this.accumulatedTickTime = 0;
  }

  public getActiveHazard(): HazardProfile | null {
    return this.activeHazard;
  }

  public registerShelter(shelter: ProtectedShelterZone): void {
    this.shelters.push(shelter);
  }

  public isPositionSheltered(x: number, y: number): boolean {
    return this.shelters.some(
      s => x >= s.minX && x <= s.maxX && y >= s.minY && y <= s.maxY
    );
  }

  public update(deltaTime: number, entities: HazardTargetEntity[]): void {
    if (!this.activeHazard) return;

    this.accumulatedTickTime += deltaTime;
    if (this.accumulatedTickTime >= this.activeHazard.tickIntervalSeconds) {
      this.accumulatedTickTime -= this.activeHazard.tickIntervalSeconds;
      this.applyHazardTick(entities);
    }
  }

  private applyHazardTick(entities: HazardTargetEntity[]): void {
    if (!this.activeHazard) return;

    const { damagePerTick, element, statusDebuffId } = this.activeHazard;

    for (const entity of entities) {
      if (this.isPositionSheltered(entity.x, entity.y)) {
        continue;
      }

      const resistance = entity.elementalResistances[element] || 0.0;
      const effectiveDamage = Math.max(0, damagePerTick * (1.0 - resistance));

      entity.health = Math.max(0, entity.health - effectiveDamage);

      if (statusDebuffId && !entity.appliedDebuffs.includes(statusDebuffId)) {
        entity.appliedDebuffs.push(statusDebuffId);
      }
    }
  }

  public static readonly HAZARD_PRESETS: Record<WeatherHazardType, HazardProfile> = {
    ACID_RAIN: {
      type: 'ACID_RAIN',
      damagePerTick: 12,
      tickIntervalSeconds: 2.0,
      element: 'Poison',
      statusDebuffId: 'debuff_corrosion',
      visibilityModifier: 0.75,
    },
    BLIZZARD: {
      type: 'BLIZZARD',
      damagePerTick: 18,
      tickIntervalSeconds: 1.5,
      element: 'Ice',
      statusDebuffId: 'debuff_frostbite',
      visibilityModifier: 0.4,
    },
    MAGMA_SURGE: {
      type: 'MAGMA_SURGE',
      damagePerTick: 35,
      tickIntervalSeconds: 1.0,
      element: 'Fire',
      statusDebuffId: 'debuff_burn',
      visibilityModifier: 0.85,
    },
    SANDSTORM: {
      type: 'SANDSTORM',
      damagePerTick: 8,
      tickIntervalSeconds: 1.0,
      element: 'Physical',
      statusDebuffId: 'debuff_blinded',
      visibilityModifier: 0.3,
    },
    VOID_MIASMA: {
      type: 'VOID_MIASMA',
      damagePerTick: 25,
      tickIntervalSeconds: 1.0,
      element: 'Void',
      statusDebuffId: 'debuff_insanity',
      visibilityModifier: 0.5,
    },
  };
}
