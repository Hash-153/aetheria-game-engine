/**
 * UtilityCurve.ts
 * Response curves for converting raw inputs to normalized [0, 1] utility scores.
 */

export enum CurveType {
  LINEAR,
  POLYNOMIAL,
  LOGISTIC,
  EXPONENTIAL
}

export class UtilityCurve {
  public type: CurveType;
  public slope: number;
  public exponent: number;
  public xShift: number;
  public yShift: number;

  constructor(type: CurveType = CurveType.LINEAR, slope: number = 1.0, exponent: number = 1.0, xShift: number = 0.0, yShift: number = 0.0) {
    this.type = type;
    this.slope = slope;
    this.exponent = exponent;
    this.xShift = xShift;
    this.yShift = yShift;
  }

  public evaluate(x: number): number {
    const clampedX = Math.max(0, Math.min(1, x));
    let y = 0;

    switch (this.type) {
      case CurveType.LINEAR:
        y = this.slope * (clampedX - this.xShift) + this.yShift;
        break;

      case CurveType.POLYNOMIAL:
        y = this.slope * Math.pow(clampedX - this.xShift, this.exponent) + this.yShift;
        break;

      case CurveType.LOGISTIC:
        const k = this.slope * 10;
        y = (1.0 / (1.0 + Math.exp(-k * (clampedX - this.xShift - 0.5)))) + this.yShift;
        break;

      case CurveType.EXPONENTIAL:
        y = Math.exp(this.slope * (clampedX - this.xShift)) - 1.0 + this.yShift;
        break;
    }

    return Math.max(0, Math.min(1, y));
  }
}
