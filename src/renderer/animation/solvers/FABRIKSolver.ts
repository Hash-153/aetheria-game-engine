/**
 * FABRIKSolver.ts
 * Forward And Backward Reaching Inverse Kinematics (FABRIK) Solver.
 * Rapidly solves arbitrary N-joint kinematic chains with exact bone lengths.
 */

import { Vector3 } from '../../../core/math/Vector3';

export class FABRIKSolver {
  public static solve(
    joints: Vector3[],
    target: Vector3,
    maxIterations: number = 10,
    tolerance: number = 0.001
  ): Vector3[] {
    const n = joints.length;
    if (n < 2) return joints;

    // Calculate bone lengths
    const lengths: number[] = [];
    let totalLength = 0;
    for (let i = 0; i < n - 1; i++) {
      const len = joints[i].distanceTo(joints[i + 1]);
      lengths.push(len);
      totalLength += len;
    }

    const root = joints[0].clone();
    const distToTarget = root.distanceTo(target);

    // If target is out of reach, stretch chain completely toward target
    if (distToTarget > totalLength) {
      const dir = Vector3.subtract(target, root).normalize();
      for (let i = 0; i < n - 1; i++) {
        joints[i + 1] = joints[i].clone().addScaledVector(dir, lengths[i]);
      }
      return joints;
    }

    // Iterative FABRIK loop
    for (let iter = 0; iter < maxIterations; iter++) {
      // 1. Backward Reaching (End-effector to Root)
      joints[n - 1] = target.clone();
      for (let i = n - 2; i >= 0; i--) {
        const r = joints[i + 1].distanceTo(joints[i]);
        const lambda = lengths[i] / (r === 0 ? 0.001 : r);
        joints[i] = joints[i + 1].clone().scale(1 - lambda).add(joints[i].clone().scale(lambda));
      }

      // 2. Forward Reaching (Root to End-effector)
      joints[0] = root.clone();
      for (let i = 0; i < n - 1; i++) {
        const r = joints[i].distanceTo(joints[i + 1]);
        const lambda = lengths[i] / (r === 0 ? 0.001 : r);
        joints[i + 1] = joints[i].clone().scale(1 - lambda).add(joints[i + 1].clone().scale(lambda));
      }

      // Check convergence
      if (joints[n - 1].distanceTo(target) < tolerance) {
        break;
      }
    }

    return joints;
  }
}
