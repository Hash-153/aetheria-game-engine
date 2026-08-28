/**
 * HexOverworldMap.ts
 * Hexagonal Grid Coordinate System (Axial q, r and Cube x, y, z) for Overland World Exploration.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface HexCell {
  q: number;
  r: number;
  biome: string;
  elevation: number;
  moisture: number;
  temperature: number;
  hasRiver: boolean;
  hasRoad: boolean;
  settlementId?: string;
}

export class HexOverworldMap {
  public hexes = new Map<string, HexCell>();
  public hexRadius: number = 24.0;

  public static axialKey(q: number, r: number): string {
    return `${q},${r}`;
  }

  public getHex(q: number, r: number): HexCell | undefined {
    return this.hexes.get(HexOverworldMap.axialKey(q, r));
  }

  public setHex(q: number, r: number, cell: HexCell): void {
    this.hexes.set(HexOverworldMap.axialKey(q, r), cell);
  }

  /** Converts axial hex (q, r) to 2D pixel world coordinates */
  public hexToPixel(q: number, r: number): Vector2 {
    const x = this.hexRadius * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r);
    const y = this.hexRadius * ((3 / 2) * r);
    return new Vector2(x, y);
  }

  /** Calculates hex grid distance between two axial coordinates */
  public static hexDistance(q1: number, r1: number, q2: number, r2: number): number {
    return (Math.abs(q1 - q2) + Math.abs(q1 + r1 - q2 - r2) + Math.abs(r1 - r2)) / 2;
  }

  /** Returns all 6 neighboring axial coordinates */
  public static getNeighbors(q: number, r: number): Array<{ q: number; r: number }> {
    return [
      { q: q + 1, r: r },
      { q: q + 1, r: r - 1 },
      { q: q, r: r - 1 },
      { q: q - 1, r: r },
      { q: q - 1, r: r + 1 },
      { q: q, r: r + 1 }
    ];
  }
}
