/**
 * Math.test.ts
 * Comprehensive unit test suite for Core Math vectors, matrices, quaternions, and noise.
 */

import { Vector2 } from '../src/core/math/Vector2';
import { Vector3 } from '../src/core/math/Vector3';
import { Vector4 } from '../src/core/math/Vector4';
import { Matrix3 } from '../src/core/math/Matrix3';
import { Matrix4 } from '../src/core/math/Matrix4';
import { Quaternion } from '../src/core/math/Quaternion';
import { PerlinNoise } from '../src/core/math/PerlinNoise';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMathTests(): void {
  console.log('--- Running Math Tests ---');

  // 1. Vector2 Tests
  const v1 = new Vector2(3, 4);
  Assert.isTrue(Math.abs(v1.length() - 5) < 0.001, 'Vector2 length calculation failed');
  v1.normalize();
  Assert.isTrue(Math.abs(v1.length() - 1) < 0.001, 'Vector2 normalize failed');

  // 2. Vector3 & Dot/Cross
  const a = new Vector3(1, 0, 0);
  const b = new Vector3(0, 1, 0);
  const cross = a.clone().cross(b);
  Assert.isTrue(cross.x === 0 && cross.y === 0 && cross.z === 1, 'Vector3 cross product failed');

  // 3. Matrix4 Identity & Multiply
  const m1 = new Matrix4();
  const m2 = new Matrix4().makeTranslation(10, 20, 30);
  const vPos = new Vector3(0, 0, 0).applyMatrix4(m2);
  Assert.isTrue(vPos.x === 10 && vPos.y === 20 && vPos.z === 30, 'Matrix4 translation transform failed');

  // 4. Quaternion Rotation
  const q = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2);
  const rotatedVec = new Vector3(1, 0, 0).applyQuaternion(q);
  Assert.isTrue(Math.abs(rotatedVec.z - (-1)) < 0.001, 'Quaternion rotation transform failed');

  // 5. Perlin Noise
  const perlin = new PerlinNoise(1337);
  const noiseVal = perlin.noise2D(10.5, 20.5);
  Assert.isTrue(noiseVal >= -1 && noiseVal <= 1, 'Perlin noise out of range [-1, 1]');

  console.log('✓ All Math tests passed successfully.');
}
