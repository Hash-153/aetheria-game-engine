/**
 * CubeSpherePlanet.ts
 * Spherified Cube Planetary Renderer with QuadTree Level-of-Detail (LOD).
 * Normalizes 6 cube faces into a perfect sphere and subdivides terrain quads dynamically based on camera altitude.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Geometry } from '../../renderer/3d/Geometry';
import { PerlinNoise } from '../../core/math/PerlinNoise';

export class PlanetTerrainQuad {
  public center: Vector3;
  public normal: Vector3;
  public size: number;
  public depth: number;
  public children: PlanetTerrainQuad[] = [];

  constructor(center: Vector3, normal: Vector3, size: number, depth: number) {
    this.center = center;
    this.normal = normal;
    this.size = size;
    this.depth = depth;
  }

  public updateLOD(cameraPos: Vector3, planetRadius: number, maxDepth: number = 6): void {
    const dist = this.center.distanceTo(cameraPos);
    const shouldSubdivide = dist < this.size * 2.5 && this.depth < maxDepth;

    if (shouldSubdivide && this.children.length === 0) {
      this.subdivide();
    } else if (!shouldSubdivide && this.children.length > 0) {
      this.children = [];
    }

    for (const child of this.children) {
      child.updateLOD(cameraPos, planetRadius, maxDepth);
    }
  }

  private subdivide(): void {
    const half = this.size * 0.5;
    const u = new Vector3(this.normal.y, this.normal.z, this.normal.x).normalize();
    const v = this.normal.clone().cross(u).normalize();

    const offsets = [
      u.clone().scale(-half * 0.5).addScaledVector(v, -half * 0.5),
      u.clone().scale(half * 0.5).addScaledVector(v, -half * 0.5),
      u.clone().scale(-half * 0.5).addScaledVector(v, half * 0.5),
      u.clone().scale(half * 0.5).addScaledVector(v, half * 0.5)
    ];

    for (const off of offsets) {
      const childCenter = this.center.clone().add(off);
      this.children.push(new PlanetTerrainQuad(childCenter, this.normal, half, this.depth + 1));
    }
  }
}

export class CubeSpherePlanet {
  public radius: number;
  public rootQuads: PlanetTerrainQuad[] = [];
  public noise: PerlinNoise;

  constructor(radius: number = 6371.0, seed: number = 42) {
    this.radius = radius;
    this.noise = new PerlinNoise(seed);

    // 6 Cardinal Faces of the Spherified Cube
    const faceNormals = [
      new Vector3(1, 0, 0),
      new Vector3(-1, 0, 0),
      new Vector3(0, 1, 0),
      new Vector3(0, -1, 0),
      new Vector3(0, 0, 1),
      new Vector3(0, 0, -1)
    ];

    for (const norm of faceNormals) {
      const center = norm.clone().scale(radius);
      this.rootQuads.push(new PlanetTerrainQuad(center, norm, radius * 2, 0));
    }
  }

  public update(cameraPosition: Vector3): void {
    for (const quad of this.rootQuads) {
      quad.updateLOD(cameraPosition, this.radius);
    }
  }

  /** Evaluates height elevation at a spherical point */
  public sampleElevation(unitDir: Vector3): number {
    const p = unitDir.clone().normalize();
    const e = this.noise.fbm3D(p.x * 2.0, p.y * 2.0, p.z * 2.0, 5);
    return this.radius + e * (this.radius * 0.05); // Up to 5% elevation variation (mountains)
  }
}
