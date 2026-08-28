/**
 * FMOscillator.ts
 * 4-Operator Frequency Modulation (FM) Synthesizer Operator Matrix.
 * Synthesizes bells, metallic strikes, fat basslines, brass, and ambient pads.
 */

export interface FMOperatorConfig {
  ratio: number;       // Frequency multiplier
  detune: number;      // Detune in Hz
  amplitude: number;   // Modulation index [0, 1]
  attack: number;
  decay: number;
  sustain: number;
  release: number;
}

export class FMOscillator {
  public static sampleFM(
    t: number,
    baseFreq: number,
    operators: FMOperatorConfig[],
    algorithm: number = 0
  ): number {
    const twoPi = Math.PI * 2;

    // Evaluate Operator 4 (Modulator)
    const op4Freq = baseFreq * operators[3].ratio + operators[3].detune;
    const op4Val = Math.sin(twoPi * op4Freq * t) * operators[3].amplitude;

    // Operator 3 modulated by Op 4
    const op3Freq = baseFreq * operators[2].ratio + operators[2].detune;
    const op3Val = Math.sin(twoPi * op3Freq * t + op4Val) * operators[2].amplitude;

    // Operator 2 modulated by Op 3
    const op2Freq = baseFreq * operators[1].ratio + operators[1].detune;
    const op2Val = Math.sin(twoPi * op2Freq * t + op3Val) * operators[1].amplitude;

    // Operator 1 (Carrier) modulated by Op 2
    const op1Freq = baseFreq * operators[0].ratio + operators[0].detune;
    const op1Val = Math.sin(twoPi * op1Freq * t + op2Val) * operators[0].amplitude;

    return op1Val;
  }
}
