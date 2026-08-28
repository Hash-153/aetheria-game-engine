/**
 * PerlinNoise.ts
 * Coherent multi-octave Gradient Noise generator (Ken Perlin's improved noise algorithm)
 * Supports 1D, 2D, and 3D noise sampling, fractal Brownian motion (fBm), turbulence, and ridge generation.
 */

export class PerlinNoise {
  private permutation: Uint8Array;
  private p: Uint8Array;

  constructor(seed: number = 1337) {
    this.permutation = new Uint8Array(256);
    this.p = new Uint8Array(512);
    this.reseed(seed);
  }

  public reseed(seed: number): void {
    for (let i = 0; i < 256; i++) {
      this.permutation[i] = i;
    }

    // Shuffle using seeded linear congruential generator
    let s = seed;
    for (let i = 255; i > 0; i--) {
      s = (s * 1664525 + 1013904223) & 0xffffffff;
      const j = Math.abs(s) % (i + 1);
      const temp = this.permutation[i];
      this.permutation[i] = this.permutation[j];
      this.permutation[j] = temp;
    }

    for (let i = 0; i < 512; i++) {
      this.p[i] = this.permutation[i & 255];
    }
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private lerp(t: number, a: number, b: number): number {
    return a + t * (b - a);
  }

  private grad(hash: number, x: number, y: number, z: number): number {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }

  /** 2D Perlin Noise in range [-1, 1] */
  public sample2D(x: number, y: number): number {
    return this.sample3D(x, y, 0);
  }

  public noise2D(x: number, y: number): number {
    return this.sample2D(x, y);
  }

  public noise3D(x: number, y: number, z: number): number {
    return this.sample3D(x, y, z);
  }

  public fbm3D(x: number, y: number, z: number, octaves: number = 4, lacunarity: number = 2.0, gain: number = 0.5): number {
    let sum = 0, amp = 1, freq = 1, maxVal = 0;
    for (let i = 0; i < octaves; i++) {
      sum += this.sample3D(x * freq, y * freq, z * freq) * amp;
      maxVal += amp;
      freq *= lacunarity;
      amp *= gain;
    }
    return sum / maxVal;
  }

  /** 3D Perlin Noise in range [-1, 1] */
  public sample3D(x: number, y: number, z: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;

    x -= Math.floor(x);
    y -= Math.floor(y);
    z -= Math.floor(z);

    const u = this.fade(x);
    const v = this.fade(y);
    const w = this.fade(z);

    const A  = this.p[X] + Y;
    const AA = this.p[A] + Z;
    const AB = this.p[A + 1] + Z;
    const B  = this.p[X + 1] + Y;
    const BA = this.p[B] + Z;
    const BB = this.p[B + 1] + Z;

    return this.lerp(
      w,
      this.lerp(
        v,
        this.lerp(u, this.grad(this.p[AA], x, y, z), this.grad(this.p[BA], x - 1, y, z)),
        this.lerp(u, this.grad(this.p[AB], x, y - 1, z), this.grad(this.p[BB], x - 1, y - 1, z))
      ),
      this.lerp(
        v,
        this.lerp(u, this.grad(this.p[AA + 1], x, y, z - 1), this.grad(this.p[BA + 1], x - 1, y, z - 1)),
        this.lerp(u, this.grad(this.p[AB + 1], x, y - 1, z - 1), this.grad(this.p[BB + 1], x - 1, y - 1, z - 1))
      )
    );
  }

  /** Fractal Brownian Motion (fBm) with multiple octaves */
  public fbm2D(
    x: number,
    y: number,
    octaves: number = 4,
    lacunarity: number = 2.0,
    gain: number = 0.5
  ): number {
    let sum = 0;
    let amplitude = 1;
    let frequency = 1;
    let maxValue = 0;

    for (let i = 0; i < octaves; i++) {
      sum += this.sample2D(x * frequency, y * frequency) * amplitude;
      maxValue += amplitude;
      frequency *= lacunarity;
      amplitude *= gain;
    }

    return sum / maxValue;
  }

  /** Turbulence (absolute value fractal noise for clouds and fire) */
  public turbulence2D(
    x: number,
    y: number,
    octaves: number = 4,
    lacunarity: number = 2.0,
    gain: number = 0.5
  ): number {
    let sum = 0;
    let amplitude = 1;
    let frequency = 1;
    let maxValue = 0;

    for (let i = 0; i < octaves; i++) {
      sum += Math.abs(this.sample2D(x * frequency, y * frequency)) * amplitude;
      maxValue += amplitude;
      frequency *= lacunarity;
      amplitude *= gain;
    }

    return sum / maxValue;
  }

  /** Ridged Multifractal Noise (mountain ridges and canyons) */
  public ridged2D(
    x: number,
    y: number,
    octaves: number = 4,
    lacunarity: number = 2.0,
    gain: number = 0.5
  ): number {
    let sum = 0;
    let amplitude = 1;
    let frequency = 1;
    let maxValue = 0;

    for (let i = 0; i < octaves; i++) {
      let n = 1.0 - Math.abs(this.sample2D(x * frequency, y * frequency));
      n = n * n;
      sum += n * amplitude;
      maxValue += amplitude;
      frequency *= lacunarity;
      amplitude *= gain;
    }

    return sum / maxValue;
  }
}
