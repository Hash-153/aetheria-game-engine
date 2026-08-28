/**
 * Assert.ts
 * Runtime verification assertions for debug builds.
 */

export class Assert {
  public static isTrue(condition: boolean, message: string = 'Assertion failed'): asserts condition {
    if (!condition) {
      throw new Error(`[ASSERTION FAILED]: ${message}`);
    }
  }

  public static isDefined<T>(val: T | null | undefined, message: string = 'Expected value to be defined'): asserts val is T {
    if (val === null || val === undefined) {
      throw new Error(`[ASSERTION FAILED]: ${message}`);
    }
  }

  public static isNumber(val: any, message: string = 'Expected numeric value'): asserts val is number {
    if (typeof val !== 'number' || isNaN(val)) {
      throw new Error(`[ASSERTION FAILED]: ${message} (Received: ${val})`);
    }
  }
}
