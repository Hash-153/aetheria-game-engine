/**
 * FloatingSkyIslesBiome.ts
 * Aether Floating Archipelago & Cloud Bridge Biome
 * Procedural elevation generation, moisture mapping, temperature gradient simulation, and foliage scattering.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';

export interface BiomeTileData {
  elevation: number;
  temperature: number;
  moisture: number;
  vegetationDensity: number;
  primaryColor: Color;
  isWalkable: boolean;
  spawnWeight: number;
}

export class FloatingSkyIslesBiome {
  public biomeId: string;
  public baseTemperature: number;
  public baseMoisture: number;
  public tilePalette: Color[];

  constructor(biomeId: string = 'floatingskyislesbiome') {
    this.biomeId = biomeId;
    this.baseTemperature = 0.5;
    this.baseMoisture = 0.5;
    this.tilePalette = [
      new Color(0.12, 0.15, 0.18, 1),
      new Color(0.18, 0.22, 0.28, 1),
      new Color(0.24, 0.30, 0.38, 1),
      new Color(0.32, 0.40, 0.48, 1)
    ];
  }

  public evaluatePoint(x: number, y: number, seed: number = 1337): BiomeTileData {
    // Multi-octave pseudo-noise approximation
    const n1 = Math.sin((x + seed) * 0.05) * Math.cos((y + seed) * 0.05);
    const n2 = Math.sin((x * 0.1) + seed) * Math.sin((y * 0.1) + seed) * 0.5;
    const elevation = (n1 + n2 + 1.5) / 3.0;

    const temp = Math.max(0, Math.min(1, this.baseTemperature + (Math.sin(y * 0.02) * 0.2)));
    const moist = Math.max(0, Math.min(1, this.baseMoisture + (Math.cos(x * 0.02) * 0.2)));

    const colorIdx = Math.floor(elevation * (this.tilePalette.length - 1));
    const primaryColor = this.tilePalette[colorIdx] || this.tilePalette[0];

    return {
      elevation,
      temperature: temp,
      moisture: moist,
      vegetationDensity: moist * 0.8,
      primaryColor,
      isWalkable: elevation > 0.25 && elevation < 0.85,
      spawnWeight: elevation * moist
    };
  }

  public generateChunkGrid(chunkX: number, chunkY: number, size: number = 16): BiomeTileData[][] {
    const grid: BiomeTileData[][] = [];
    for (let y = 0; y < size; y++) {
      const row: BiomeTileData[] = [];
      for (let x = 0; x < size; x++) {
        row.push(this.evaluatePoint((chunkX * size) + x, (chunkY * size) + y));
      }
      grid.push(row);
    }
    return grid;
  }
}
