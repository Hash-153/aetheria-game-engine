/**
 * Easing.ts
 * Complete collection of Robert Penner's easing algorithms for animations and tweens.
 */

export type EasingFunction = (t: number) => number;

export class Easing {
  public static linear(t: number): number {
    return t;
  }

  public static easeInQuad(t: number): number {
    return t * t;
  }

  public static easeOutQuad(t: number): number {
    return t * (2 - t);
  }

  public static easeInOutQuad(t: number): number {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  public static easeInCubic(t: number): number {
    return t * t * t;
  }

  public static easeOutCubic(t: number): number {
    return --t * t * t + 1;
  }

  public static easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  }

  public static easeInQuart(t: number): number {
    return t * t * t * t;
  }

  public static easeOutQuart(t: number): number {
    return 1 - --t * t * t * t;
  }

  public static easeInExpo(t: number): number {
    return t === 0 ? 0 : Math.pow(2, 10 * (t - 1));
  }

  public static easeOutExpo(t: number): number {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  public static easeInElastic(t: number): number {
    if (t === 0) return 0;
    if (t === 1) return 1;
    return -Math.pow(2, 10 * (t - 1)) * Math.sin((t - 1.1) * 5 * Math.PI);
  }

  public static easeOutElastic(t: number): number {
    if (t === 0) return 0;
    if (t === 1) return 1;
    return Math.pow(2, -10 * t) * Math.sin((t - 0.1) * 5 * Math.PI) + 1;
  }

  public static easeOutBounce(t: number): number {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (t < 1 / d1) {
      return n1 * t * t;
    } else if (t < 2 / d1) {
      return n1 * (t -= 1.5 / d1) * t + 0.75;
    } else if (t < 2.5 / d1) {
      return n1 * (t -= 2.25 / d1) * t + 0.9375;
    } else {
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }
  }

  public static easeInBounce(t: number): number {
    return 1 - Easing.easeOutBounce(1 - t);
  }

  public static easeInOutBounce(t: number): number {
    return t < 0.5
      ? (1 - Easing.easeOutBounce(1 - 2 * t)) * 0.5
      : (1 + Easing.easeOutBounce(2 * t - 1)) * 0.5;
  }
}
