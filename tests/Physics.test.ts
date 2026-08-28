/**
 * Physics2D.test.ts & Physics3D.test.ts
 * Unit tests for 2D Separating Axis Theorem (SAT) and 3D Gilbert-Johnson-Keerthi (GJK).
 */

import { Vector2 } from '../src/core/math/Vector2';
import { Vector3 } from '../src/core/math/Vector3';
import { BoxCollider2D } from '../src/physics/2d/BoxCollider2D';
import { CircleCollider2D } from '../src/physics/2d/CircleCollider2D';
import { SAT } from '../src/physics/2d/SAT';
import { SphereCollider3D } from '../src/physics/3d/SphereCollider3D';
import { BoxCollider3D } from '../src/physics/3d/BoxCollider3D';
import { GJK } from '../src/physics/3d/GJK';
import { Assert } from '../src/core/diagnostics/Assert';

export function runPhysicsTests(): void {
  console.log('--- Running Physics Tests ---');

  // 1. 2D SAT Box vs Box Collision
  const boxA = new BoxCollider2D(20, 20);
  const boxB = new BoxCollider2D(20, 20);

  const hit1 = SAT.testBoxVsBox(boxA, new Vector2(0, 0), boxB, new Vector2(10, 0));
  Assert.isTrue(hit1 !== null && hit1.hasCollision, '2D SAT Overlapping boxes failed to collide');

  const hit2 = SAT.testBoxVsBox(boxA, new Vector2(0, 0), boxB, new Vector2(50, 0));
  Assert.isTrue(hit2 === null || !hit2.hasCollision, '2D SAT Separated boxes falsely collided');

  // 2. 2D SAT Circle vs Circle Collision
  const circleA = new CircleCollider2D(10);
  const circleB = new CircleCollider2D(10);
  const hitCircle = SAT.testCircleVsCircle(circleA, new Vector2(0, 0), circleB, new Vector2(15, 0));
  Assert.isTrue(hitCircle !== null && hitCircle.hasCollision, '2D SAT Overlapping circles failed to collide');

  // 3. 3D GJK Sphere vs Sphere Collision
  const sphereA = new SphereCollider3D(5);
  const sphereB = new SphereCollider3D(5);
  const gjkHit1 = GJK.testIntersection(sphereA, new Vector3(0, 0, 0), sphereB, new Vector3(6, 0, 0));
  Assert.isTrue(gjkHit1.intersecting, '3D GJK Overlapping spheres failed to intersect');

  const gjkHit2 = GJK.testIntersection(sphereA, new Vector3(0, 0, 0), sphereB, new Vector3(20, 0, 0));
  Assert.isTrue(!gjkHit2.intersecting, '3D GJK Separated spheres falsely intersected');

  console.log('✓ All Physics tests passed successfully.');
}
