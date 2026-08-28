/**
 * ComputationalGeometry.test.ts
 * Tests for QuickHull 3D, Half-Edge Mesh Topology, Delaunay 2D, and Bicubic B-Spline Surfaces.
 */

import { QuickHull3D } from '../src/core/math/geometry/QuickHull3D';
import { HalfEdgeMesh } from '../src/core/math/geometry/HalfEdge';
import { Delaunay2D } from '../src/core/math/geometry/Delaunay2D';
import { BSplineSurface } from '../src/core/math/geometry/BSplineSurface';
import { Vector3 } from '../src/core/math/Vector3';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGeometryTests(): void {
  console.log('--- Running Computational Geometry Tests ---');

  // 1. QuickHull 3D Test
  const pointCloud = [
    new Vector3(-1, -1, -1),
    new Vector3(1, -1, -1),
    new Vector3(1, 1, -1),
    new Vector3(-1, 1, -1),
    new Vector3(0, 0, 2)
  ];
  const hull = QuickHull3D.computeHull(pointCloud);
  Assert.isTrue(hull.faces.length >= 4, 'QuickHull failed to produce 3D convex hull faces');

  // 2. Half-Edge Mesh Topology Test
  const heMesh = new HalfEdgeMesh();
  const v0 = heMesh.addVertex(new Vector3(0, 0, 0));
  const v1 = heMesh.addVertex(new Vector3(1, 0, 0));
  const v2 = heMesh.addVertex(new Vector3(0, 1, 0));
  const face = heMesh.addTriangle(v0, v1, v2);

  Assert.isTrue(heMesh.faces.length === 1 && face.normal.z === 1, 'HalfEdge triangle normal calculation failed');

  // 3. Delaunay 2D Triangulation Test
  const pts2D = [
    new Vector2(0, 0),
    new Vector2(10, 0),
    new Vector2(0, 10),
    new Vector2(10, 10)
  ];
  const triangles = Delaunay2D.triangulate(pts2D);
  Assert.isTrue(triangles.length === 2, 'Delaunay 2D failed to triangulate quad into 2 triangles');

  // 4. Bicubic B-Spline Surface Test
  const cps: Vector3[][] = Array.from({ length: 4 }, (_, i) =>
    Array.from({ length: 4 }, (_, j) => new Vector3(i, j, Math.sin(i + j)))
  );
  const evalPt = BSplineSurface.evaluate(cps, 0.5, 0.5);
  Assert.isTrue(evalPt.position !== undefined && evalPt.normal.length() > 0.9, 'B-Spline surface patch evaluation failed');

  console.log('✓ All Computational Geometry tests passed successfully.');
}
