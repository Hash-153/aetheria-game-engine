/**
 * LSystemFlora.ts
 * Stochastic 3D Lindenmayer-System (L-System) generator for procedural bushes, flowers, vines, and ferns.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';

export interface LSystemRule {
  predecessor: string;
  successors: string[];
}

export class LSystemFlora {
  public axiom: string = 'X';
  public rules: Map<string, string[]> = new Map();
  public angle: number = 25 * (Math.PI / 180);
  public stepSize: number = 0.5;

  constructor() {
    this.rules.set('X', ['F+[[X]-X]-F[-FX]+X', 'F-[[X]+X]+F[+FX]-X']);
    this.rules.set('F', ['FF']);
  }

  public expand(iterations: number = 4): string {
    let current = this.axiom;

    for (let i = 0; i < iterations; i++) {
      let next = '';
      for (let j = 0; j < current.length; j++) {
        const char = current[j];
        if (this.rules.has(char)) {
          const succs = this.rules.get(char)!;
          next += succs[Math.floor(Math.random() * succs.length)];
        } else {
          next += char;
        }
      }
      current = next;
    }

    return current;
  }

  public interpret3D(lString: string): Array<{ from: Vector3; to: Vector3 }> {
    const segments: Array<{ from: Vector3; to: Vector3 }> = [];
    const stack: Array<{ pos: Vector3; rot: Quaternion }> = [];

    let currentPos = new Vector3(0, 0, 0);
    let currentRot = new Quaternion().identity();

    const forward = new Vector3(0, 1, 0);

    for (let i = 0; i < lString.length; i++) {
      const char = lString[i];

      switch (char) {
        case 'F': {
          const dir = forward.clone().applyQuaternion(currentRot).normalize();
          const nextPos = currentPos.clone().addScaledVector(dir, this.stepSize);
          segments.push({ from: currentPos.clone(), to: nextPos.clone() });
          currentPos = nextPos;
          break;
        }

        case '+': {
          const q = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), this.angle);
          currentRot.multiply(q);
          break;
        }

        case '-': {
          const q = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -this.angle);
          currentRot.multiply(q);
          break;
        }

        case '&': {
          const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), this.angle);
          currentRot.multiply(q);
          break;
        }

        case '^': {
          const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -this.angle);
          currentRot.multiply(q);
          break;
        }

        case '[': {
          stack.push({ pos: currentPos.clone(), rot: currentRot.clone() });
          break;
        }

        case ']': {
          if (stack.length > 0) {
            const state = stack.pop()!;
            currentPos = state.pos;
            currentRot = state.rot;
          }
          break;
        }
      }
    }

    return segments;
  }
}
