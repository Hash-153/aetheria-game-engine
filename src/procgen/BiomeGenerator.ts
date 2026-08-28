/**
 * BiomeGenerator.ts
 * Multi-layer procedural biome generator using Perlin Noise elevation and moisture maps.
 */

import { PerlinNoise } from '../core/math/PerlinNoise';

export enum BiomeType {
  OCEAN = 0,
  BEACH = 1,
  PLAINS = 2,
  FOREST = 3,
  DESERT = 4,
  MOUNTAIN = 5,
  SNOW = 6,
  SWAMP = 7,
  VOLCANIC = 8
}

export class BiomeGenerator {
  private elevationNoise: PerlinNoise;
  private moistureNoise: PerlinNoise;
  private temperatureNoise: PerlinNoise;

  constructor(seed: number = 42) {
    this.elevationNoise = new PerlinNoise(seed);
    this.moistureNoise = new PerlinNoise(seed + 100);
    this.temperatureNoise = new PerlinNoise(seed + 200);
  }

  public getBiome(worldX: number, worldY: number, scale: number = 0.01): BiomeType {
    const e = (this.elevationNoise.fbm2D(worldX * scale, worldY * scale, 4) + 1) * 0.5;
    const m = (this.moistureNoise.fbm2D(worldX * scale, worldY * scale, 3) + 1) * 0.5;
    const t = (this.temperatureNoise.fbm2D(worldX * scale, worldY * scale, 3) + 1) * 0.5;

    // Water level
    if (e < 0.25) return BiomeType.OCEAN;
    if (e < 0.3) return BiomeType.BEACH;

    // High elevation
    if (e > 0.75) {
      return t < 0.4 ? BiomeType.SNOW : BiomeType.MOUNTAIN;
    }

    // Mid elevation (Land)
    if (t > 0.65 && m < 0.3) return BiomeType.DESERT;
    if (t > 0.7 && e > 0.6) return BiomeType.VOLCANIC;
    if (m > 0.7 && t > 0.4) return BiomeType.SWAMP;
    if (m > 0.45) return BiomeType.FOREST;

    return BiomeType.PLAINS;
  }
}
