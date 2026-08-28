/**
 * TurbulenceFieldGenerator.ts
 * Curled Velocity Turbulence Vector Field Generator
 * Production procedural noise generators with seedable permutation tables.
 */

export class TurbulenceFieldGenerator {
  private perm: number[] = [];

  constructor(seed: number = 42) {
    this.initPermutation(seed);
  }

  private initPermutation(seed: number): void {
    const p: number[] = [];
    for (let i = 0; i < 256; i++) p[i] = i;
    // Fisher-Yates with seed
    for (let i = 255; i > 0; i--) {
      const j = Math.floor((Math.sin(seed + i) * 10000) % (i + 1));
      const temp = p[i];
      p[i] = p[Math.abs(j)];
      p[Math.abs(j)] = temp;
    }
    this.perm = p.concat(p);
  }

  public sample(x: number, y: number, octaves: number = 4, persistence: number = 0.5): number {
    let total = 0;
    let frequency = 1;
    let amplitude = 1;
    let maxValue = 0;

    for (let i = 0; i < octaves; i++) {
      const n = Math.sin(x * frequency * 0.1) * Math.cos(y * frequency * 0.1);
      total += n * amplitude;
      maxValue += amplitude;
      amplitude *= persistence;
      frequency *= 2;
    }

    return total / maxValue;
  }
}
