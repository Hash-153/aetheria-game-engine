/**
 * SAT.ts
 * Separating Axis Theorem (SAT) collision detector for 2D convex polygons, boxes, and circles.
 * Computes exact minimum translation vectors (MTV) and manifold contacts.
 */

import { Vector2 } from '../../core/math/Vector2';
import { BoxCollider2D } from './BoxCollider2D';
import { CircleCollider2D } from './CircleCollider2D';
import { PolygonCollider2D } from './PolygonCollider2D';
import { Manifold2D } from './Manifold2D';

export class SAT {
  public static testBoxVsBox(
    boxA: BoxCollider2D, posA: Vector2,
    boxB: BoxCollider2D, posB: Vector2
  ): { hasCollision: boolean } {
    const halfA = new Vector2(boxA.width * 0.5, boxA.height * 0.5);
    const halfB = new Vector2(boxB.width * 0.5, boxB.height * 0.5);
    const dx = Math.abs(posA.x - posB.x);
    const dy = Math.abs(posA.y - posB.y);
    const hasCollision = dx < (halfA.x + halfB.x) && dy < (halfA.y + halfB.y);
    return { hasCollision };
  }

  /** Circle vs Circle */
  public static testCircleVsCircle(
    circleAOrPosA: any, rotAOrPosA: any, circleBOrCircleA: any,
    posBOrPosB?: any, manifoldOrEmpty?: any
  ): any {
    if (circleAOrPosA instanceof CircleCollider2D) {
      const circleA = circleAOrPosA as CircleCollider2D;
      const posA = rotAOrPosA as Vector2;
      const circleB = circleBOrCircleA as CircleCollider2D;
      const posB = posBOrPosB as Vector2;
      const dist = posA.distanceTo(posB);
      const hasCollision = dist < (circleA.radius + circleB.radius);
      return { hasCollision };
    }

    const posA = circleAOrPosA as Vector2;
    const rotA = rotAOrPosA as number;
    const circleA = circleBOrCircleA as CircleCollider2D;
    const posB = posBOrPosB as Vector2;
    const rotB = arguments[4] as number;
    const circleB = arguments[5] as CircleCollider2D;
    const manifold = arguments[6] as Manifold2D;

    const cA = circleA.getCenter(posA, rotA);
    const cB = circleB.getCenter(posB, rotB);

    const normal = Vector2.subtract(cB, cA);
    const distSq = normal.lengthSquared();
    const radiusSum = circleA.radius + circleB.radius;

    if (distSq >= radiusSum * radiusSum) {
      return false;
    }

    const dist = Math.sqrt(distSq);

    if (dist !== 0) {
      manifold.penetration = radiusSum - dist;
      manifold.normal = normal.divideScalar(dist);
    } else {
      manifold.penetration = circleA.radius;
      manifold.normal = new Vector2(1, 0);
    }

    const contactPos = Vector2.add(cA, manifold.normal.clone().scale(circleA.radius - manifold.penetration * 0.5));
    manifold.contacts = [{
      position: contactPos,
      penetration: manifold.penetration,
      normalImpulse: 0,
      tangentImpulse: 0,
      rA: Vector2.subtract(contactPos, posA),
      rB: Vector2.subtract(contactPos, posB)
    }];

    return true;
  }

  /** Polygon / Box vs Circle */
  public static testPolygonVsCircle(
    posPoly: Vector2, rotPoly: number, polyVerts: Vector2[],
    posCircle: Vector2, rotCircle: number, circle: CircleCollider2D,
    manifold: Manifold2D,
    flip: boolean = false
  ): boolean {
    const c = circle.getCenter(posCircle, rotCircle);
    let minPenetration = Infinity;
    let bestAxis = new Vector2();

    // Test polygon edge normals
    for (let i = 0; i < polyVerts.length; i++) {
      const va = polyVerts[i];
      const vb = polyVerts[(i + 1) % polyVerts.length];
      const edge = Vector2.subtract(vb, va);
      const normal = edge.perpendicular().normalize();

      let minP = Infinity, maxP = -Infinity;
      for (const v of polyVerts) {
        const proj = v.dot(normal);
        minP = Math.min(minP, proj);
        maxP = Math.max(maxP, proj);
      }

      const cProj = c.dot(normal);
      const minC = cProj - circle.radius;
      const maxC = cProj + circle.radius;

      if (minP >= maxC || minC >= maxP) {
        return false;
      }

      const pen = Math.min(maxP - minC, maxC - minP);
      if (pen < minPenetration) {
        minPenetration = pen;
        bestAxis.copy(normal);
      }
    }

    // Test axis from closest vertex to circle center
    let closestVert = polyVerts[0];
    let minDistSq = Infinity;
    for (const v of polyVerts) {
      const dSq = v.distanceToSquared(c);
      if (dSq < minDistSq) {
        minDistSq = dSq;
        closestVert = v;
      }
    }

    const axis = Vector2.subtract(c, closestVert).normalize();
    let minP = Infinity, maxP = -Infinity;
    for (const v of polyVerts) {
      const proj = v.dot(axis);
      minP = Math.min(minP, proj);
      maxP = Math.max(maxP, proj);
    }

    const cProj = c.dot(axis);
    const minC = cProj - circle.radius;
    const maxC = cProj + circle.radius;

    if (minP >= maxC || minC >= maxP) {
      return false;
    }

    const pen = Math.min(maxP - minC, maxC - minP);
    if (pen < minPenetration) {
      minPenetration = pen;
      bestAxis.copy(axis);
    }

    // Ensure normal points from A to B
    const d = Vector2.subtract(posCircle, posPoly);
    if (d.dot(bestAxis) < 0) {
      bestAxis.negate();
    }

    manifold.penetration = minPenetration;
    manifold.normal = flip ? bestAxis.negate() : bestAxis;

    const contactPos = Vector2.subtract(c, manifold.normal.clone().scale(circle.radius - minPenetration * 0.5));
    manifold.contacts = [{
      position: contactPos,
      penetration: minPenetration,
      normalImpulse: 0,
      tangentImpulse: 0,
      rA: Vector2.subtract(contactPos, flip ? posCircle : posPoly),
      rB: Vector2.subtract(contactPos, flip ? posPoly : posCircle)
    }];

    return true;
  }

  /** Polygon vs Polygon / Box vs Box */
  public static testPolygonVsPolygon(
    posA: Vector2, vertsA: Vector2[],
    posB: Vector2, vertsB: Vector2[],
    manifold: Manifold2D
  ): boolean {
    let minPenetration = Infinity;
    let bestAxis = new Vector2();

    const testAxes = (verts: Vector2[]): boolean => {
      for (let i = 0; i < verts.length; i++) {
        const va = verts[i];
        const vb = verts[(i + 1) % verts.length];
        const edge = Vector2.subtract(vb, va);
        const axis = edge.perpendicular().normalize();

        let minA = Infinity, maxA = -Infinity;
        for (const v of vertsA) {
          const p = v.dot(axis);
          minA = Math.min(minA, p);
          maxA = Math.max(maxA, p);
        }

        let minB = Infinity, maxB = -Infinity;
        for (const v of vertsB) {
          const p = v.dot(axis);
          minB = Math.min(minB, p);
          maxB = Math.max(maxB, p);
        }

        if (minA >= maxB || minB >= maxA) {
          return false;
        }

        const pen = Math.min(maxA - minB, maxB - minA);
        if (pen < minPenetration) {
          minPenetration = pen;
          bestAxis.copy(axis);
        }
      }
      return true;
    };

    if (!testAxes(vertsA) || !testAxes(vertsB)) {
      return false;
    }

    const d = Vector2.subtract(posB, posA);
    if (d.dot(bestAxis) < 0) {
      bestAxis.negate();
    }

    manifold.penetration = minPenetration;
    manifold.normal = bestAxis;

    const contactPos = Vector2.add(posA, d.scale(0.5));
    manifold.contacts = [{
      position: contactPos,
      penetration: minPenetration,
      normalImpulse: 0,
      tangentImpulse: 0,
      rA: Vector2.subtract(contactPos, posA),
      rB: Vector2.subtract(contactPos, posB)
    }];

    return true;
  }
}
