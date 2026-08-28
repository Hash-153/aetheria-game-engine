/**
 * Consideration.ts & UtilityAction.ts
 * Atomic evaluations and utility-scored actions for Utility AI decision making.
 */

import { UtilityCurve } from './UtilityCurve';

export class Consideration<TContext = any> {
  public name: string;
  public curve: UtilityCurve;
  public inputGetter: (context: TContext) => number;

  constructor(name: string, curve: UtilityCurve, inputGetter: (context: TContext) => number) {
    this.name = name;
    this.curve = curve;
    this.inputGetter = inputGetter;
  }

  public evaluate(context: TContext): number {
    const rawInput = this.inputGetter(context);
    return this.curve.evaluate(rawInput);
  }
}

export class UtilityAction<TContext = any> {
  public name: string;
  public weight: number;
  public considerations: Consideration<TContext>[] = [];
  public execute: (context: TContext, deltaTime: number) => boolean;

  constructor(
    name: string,
    weight: number = 1.0,
    execute: (context: TContext, deltaTime: number) => boolean
  ) {
    this.name = name;
    this.weight = weight;
    this.execute = execute;
  }

  public addConsideration(consideration: Consideration<TContext>): this {
    this.considerations.push(consideration);
    return this;
  }

  /**
   * Calculates overall utility score using Dave Mark's Compensatory Geometric Mean
   * Score = weight * (c1 * c2 * ... * cn)^(1 - 1/n)
   */
  public evaluateScore(context: TContext): number {
    if (this.considerations.length === 0) return this.weight;

    let score = this.weight;
    const n = this.considerations.length;
    const modFactor = 1.0 - 1.0 / n;

    for (let i = 0; i < n; i++) {
      const cScore = this.considerations[i].evaluate(context);
      if (cScore <= 0) return 0; // Absolute veto

      const makeUpValue = (1.0 - cScore) * modFactor;
      const finalScore = cScore + makeUpValue * cScore;
      score *= finalScore;
    }

    return Math.max(0, Math.min(1, score));
  }
}
