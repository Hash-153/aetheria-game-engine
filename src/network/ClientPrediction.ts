/**
 * ClientPrediction.ts
 * Client-side input prediction and server reconciliation replay buffer.
 */

import { Vector2 } from '../core/math/Vector2';

export interface PredictedInput {
  sequence: number;
  inputVector: Vector2;
  deltaTime: number;
}

export class ClientPrediction {
  private pendingInputs: PredictedInput[] = [];
  private currentSequence: number = 0;

  public predict(currentPos: Vector2, inputDir: Vector2, speed: number, deltaTime: number): { position: Vector2; sequence: number } {
    this.currentSequence++;
    const input: PredictedInput = {
      sequence: this.currentSequence,
      inputVector: inputDir.clone(),
      deltaTime
    };
    this.pendingInputs.push(input);

    const predictedPos = currentPos.clone().addScaledVector(inputDir.clone().normalize(), speed * deltaTime);
    return { position: predictedPos, sequence: this.currentSequence };
  }

  public reconcile(authoritativePos: Vector2, lastAckSequence: number, speed: number): Vector2 {
    // Drop all acknowledged inputs
    this.pendingInputs = this.pendingInputs.filter(i => i.sequence > lastAckSequence);

    // Replay unacknowledged inputs on top of authoritative server state
    let reconciledPos = authoritativePos.clone();
    for (const input of this.pendingInputs) {
      reconciledPos.addScaledVector(input.inputVector.clone().normalize(), speed * input.deltaTime);
    }

    return reconciledPos;
  }
}
