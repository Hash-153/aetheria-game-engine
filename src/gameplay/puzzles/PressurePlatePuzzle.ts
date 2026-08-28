/**
 * PressurePlatePuzzle.ts & RotatingMirrorPuzzle.ts
 * Procedural Dungeon Logic Puzzles: Stepped Floor Sequences and Laser Optics Mirror Reflections.
 */

import { Vector2 } from '../../core/math/Vector2';

export class PressurePlatePuzzle {
  public sequence: number[];
  public currentStep: number = 0;
  public isSolved: boolean = false;
  public isTriggeredTrap: boolean = false;

  constructor(sequence: number[] = [2, 0, 3, 1]) {
    this.sequence = sequence;
  }

  public stepOnPlate(plateIndex: number): boolean {
    if (this.isSolved) return true;

    if (plateIndex === this.sequence[this.currentStep]) {
      this.currentStep++;
      if (this.currentStep >= this.sequence.length) {
        this.isSolved = true;
      }
      return true;
    } else {
      // Wrong plate: reset and trigger dart trap
      this.currentStep = 0;
      this.isTriggeredTrap = true;
      return false;
    }
  }
}

export interface RotatingMirror {
  position: Vector2;
  angle: number; // 0, 45, 90, 135, 180... in degrees
}

export class RotatingMirrorPuzzle {
  public mirrors: RotatingMirror[] = [];
  public targetReceptor: Vector2;
  public isActivated: boolean = false;

  constructor(target: Vector2) {
    this.targetReceptor = target.clone();
  }

  public addMirror(pos: Vector2, initialAngle: number): void {
    this.mirrors.push({ position: pos.clone(), angle: initialAngle });
  }

  public rotateMirror(index: number): void {
    if (index >= 0 && index < this.mirrors.length) {
      this.mirrors[index].angle = (this.mirrors[index].angle + 45) % 360;
    }
  }

  /** Traces light ray reflecting off angled mirrors */
  public traceRay(startPos: Vector2, startDir: Vector2): Vector2[] {
    const rayPoints: Vector2[] = [startPos.clone()];
    let curPos = startPos.clone();
    let curDir = startDir.clone().normalize();

    for (let bounce = 0; bounce < 5; bounce++) {
      let hitMirror: RotatingMirror | null = null;
      let closestDist = Infinity;

      for (const m of this.mirrors) {
        const toMirror = Vector2.subtract(m.position, curPos);
        const dot = toMirror.dot(curDir);
        if (dot > 0 && curPos.distanceTo(m.position) < closestDist) {
          closestDist = curPos.distanceTo(m.position);
          hitMirror = m;
        }
      }

      if (hitMirror) {
        curPos = hitMirror.position.clone();
        rayPoints.push(curPos.clone());
        // Reflect direction based on mirror angle
        const mirrorRad = (hitMirror.angle * Math.PI) / 180;
        const mirrorNorm = new Vector2(-Math.sin(mirrorRad), Math.cos(mirrorRad));
        curDir = curDir.clone().subtract(mirrorNorm.clone().scale(2 * curDir.dot(mirrorNorm))).normalize();
      } else {
        // Ray reaches infinity or hits receptor
        curPos.addScaledVector(curDir, 200);
        rayPoints.push(curPos.clone());
        break;
      }
    }

    // Check if final ray hits target receptor
    if (curPos.distanceTo(this.targetReceptor) <= 20.0) {
      this.isActivated = true;
    }

    return rayPoints;
  }
}
