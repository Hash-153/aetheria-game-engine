/**
 * MathUtils.ts
 * Comprehensive collection of mathematical utilities, easing functions, PRNG, and geometry helpers.
 */

export class MathUtils {
  public static readonly DEG2RAD = Math.PI / 180;
  public static readonly RAD2DEG = 180 / Math.PI;
  public static readonly TWO_PI = Math.PI * 2;
  public static readonly HALF_PI = Math.PI * 0.5;
  public static readonly EPSILON = 1e-6;

  /** Clamps value between min and max */
  public static clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  /** Linear interpolation */
  public static lerp(start: number, end: number, t: number): number {
    return start + (end - start) * t;
  }

  /** Inverse linear interpolation: returns parameter t such that lerp(start, end, t) === value */
  public static inverseLerp(start: number, end: number, value: number): number {
    if (Math.abs(end - start) < 1e-12) return 0;
    return (value - start) / (end - start);
  }

  /** Remaps a value from one range [inMin, inMax] to [outMin, outMax] */
  public static remap(
    value: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
  ): number {
    const t = MathUtils.inverseLerp(inMin, inMax, value);
    return MathUtils.lerp(outMin, outMax, t);
  }

  /** Hermite smoothstep interpolation (C1 continuous) */
  public static smoothstep(min: number, max: number, value: number): number {
    const x = MathUtils.clamp((value - min) / (max - min), 0, 1);
    return x * x * (3 - 2 * x);
  }

  /** Ken Perlin's smootherstep interpolation (C2 continuous) */
  public static smootherstep(min: number, max: number, value: number): number {
    const x = MathUtils.clamp((value - min) / (max - min), 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
  }

  /** Wraps angle to range [-PI, PI] */
  public static wrapAngle(radians: number): number {
    radians = (radians + Math.PI) % MathUtils.TWO_PI;
    if (radians < 0) radians += MathUtils.TWO_PI;
    return radians - Math.PI;
  }

  /** Shortest angular difference between two angles in radians */
  public static angleDifference(current: number, target: number): number {
    const diff = (target - current) % MathUtils.TWO_PI;
    return ((2 * diff) % MathUtils.TWO_PI) - diff;
  }

  /** Checks approximate floating point equality */
  public static approxEqual(a: number, b: number, epsilon: number = MathUtils.EPSILON): boolean {
    return Math.abs(a - b) <= epsilon;
  }

  /** Next power of 2 for buffer allocation and texture sizing */
  public static nextPowerOfTwo(value: number): number {
    value--;
    value |= value >> 1;
    value |= value >> 2;
    value |= value >> 4;
    value |= value >> 8;
    value |= value >> 16;
    value++;
    return value;
  }

  /** Random float in range [min, max) */
  public static randomRange(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }

  /** Random integer in range [min, max] inclusive */
  public static randomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /** Box-Muller transform for Gaussian / Normal distribution */
  public static randomGaussian(mean: number = 0, stdDev: number = 1): number {
    let u1 = 0, u2 = 0;
    while (u1 === 0) u1 = Math.random();
    while (u2 === 0) u2 = Math.random();
    const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(MathUtils.TWO_PI * u2);
    return mean + z0 * stdDev;
  }

  /** Exponential decay smoothing (frame-rate independent lerp) */
  public static damp(current: number, target: number, lambda: number, deltaTime: number): number {
    return MathUtils.lerp(current, target, 1 - Math.exp(-lambda * deltaTime));
  }

  /** Fast seedable pseudo-random number generator (Mulberry32) */
  public static createSeededPRNG(seed: number): () => number {
    let a = seed | 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
}
