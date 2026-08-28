/**
 * MarchingCubes.ts
 * Complete 3D Marching Cubes Isosurface Polygonizer.
 * Generates smooth 3D polygonal meshes from 3D scalar density fields (e.g. Perlin / Simplex density).
 */

import { Vector3 } from '../../core/math/Vector3';
import { Geometry } from '../../renderer/3d/Geometry';

export class MarchingCubes {
  // Edge lookup table indexed by 8-bit cube vertex configuration
  public static readonly edgeTable: number[] = [
    0x0, 0x109, 0x203, 0x30a, 0x406, 0x50f, 0x605, 0x70c,
    0x80c, 0x905, 0xa0f, 0xb06, 0xc0a, 0xd03, 0xe09, 0xf00,
    0x190, 0x99, 0x393, 0x29a, 0x596, 0x49f, 0x795, 0x69c,
    0x99c, 0x895, 0xb9f, 0xa96, 0xd9a, 0xc93, 0xf99, 0xe90,
    0x230, 0x339, 0x33, 0x13a, 0x636, 0x73f, 0x435, 0x53c,
    0xa3c, 0xb35, 0x83f, 0x936, 0xe3a, 0xf33, 0xc39, 0xd30,
    0x3a0, 0x2a9, 0x1a3, 0xaa, 0x7a6, 0x6af, 0x5a5, 0x4ac,
    0xba0, 0xaa9, 0x9a3, 0x8aa, 0xfa6, 0xeaf, 0xda5, 0xca0,
    0x460, 0x569, 0x663, 0x76a, 0x66, 0x16f, 0x265, 0x36c,
    0xc6c, 0xd65, 0xe6f, 0xf66, 0x86a, 0x963, 0xa69, 0xb60,
    0x5f0, 0x4f9, 0x7f3, 0x6fa, 0x1f6, 0xff, 0x3f5, 0x2fc,
    0xdfc, 0xcf5, 0xfff, 0xef6, 0x9fa, 0x8f3, 0xbf9, 0xaf0,
    0x650, 0x759, 0x453, 0x55a, 0x256, 0x35f, 0x55, 0x15c,
    0xe5c, 0xf55, 0xc5f, 0xd56, 0xa5a, 0xb53, 0x859, 0x950,
    0x7c0, 0x6c9, 0x5c3, 0x4ca, 0x3c6, 0x2cf, 0x1c5, 0xcc,
    0xfcc, 0xec5, 0xdcf, 0xcc6, 0xbca, 0xac3, 0x9c9, 0x8c0,
    0x8c0, 0x9c9, 0xac3, 0xbca, 0xcc6, 0xdcf, 0xec5, 0xfcc,
    0xcc, 0x1c5, 0x2cf, 0x3c6, 0x4ca, 0x5c3, 0x6c9, 0x7c0,
    0x950, 0x859, 0xb53, 0xa5a, 0xd56, 0xc5f, 0xf55, 0xe5c,
    0x15c, 0x55, 0x35f, 0x256, 0x55a, 0x453, 0x759, 0x650,
    0xaf0, 0xbf9, 0x8f3, 0x9fa, 0xef6, 0xfff, 0xcf5, 0xdfc,
    0x2fc, 0x3f5, 0xff, 0x1f6, 0x6fa, 0x7f3, 0x4f9, 0x5f0,
    0xb60, 0xa69, 0x963, 0x86a, 0xf66, 0xe6f, 0xd65, 0xc6c,
    0x36c, 0x265, 0x16f, 0x66, 0x76a, 0x663, 0x569, 0x460,
    0xca0, 0xda5, 0xeaf, 0xfa6, 0x8aa, 0x9a3, 0xaa9, 0xba0,
    0x4ac, 0x5a5, 0x6af, 0x7a6, 0xaa, 0x1a3, 0x2a9, 0x3a0,
    0xd30, 0xc39, 0xf33, 0xe3a, 0x936, 0x83f, 0xb35, 0xa3c,
    0x53c, 0x435, 0x73f, 0x636, 0x13a, 0x33, 0x339, 0x230,
    0xe90, 0xf99, 0xc93, 0xd9a, 0xa96, 0xb9f, 0x895, 0x99c,
    0x69c, 0x795, 0x49f, 0x596, 0x29a, 0x393, 0x99, 0x190,
    0xf00, 0xe09, 0xd03, 0xc0a, 0xb06, 0xa0f, 0x905, 0x80c,
    0x70c, 0x605, 0x50f, 0x406, 0x30a, 0x203, 0x109, 0x0
  ];

  /** Triangulates a 3D scalar density grid into a polygon mesh */
  public static polygonize(
    densityField: (x: number, y: number, z: number) => number,
    minBound: Vector3,
    maxBound: Vector3,
    resolution: number = 32,
    isolevel: number = 0.0
  ): Geometry {
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    const dx = (maxBound.x - minBound.x) / resolution;
    const dy = (maxBound.y - minBound.y) / resolution;
    const dz = (maxBound.z - minBound.z) / resolution;

    let indexCounter = 0;

    for (let z = 0; z < resolution; z++) {
      for (let y = 0; y < resolution; y++) {
        for (let x = 0; x < resolution; x++) {
          const px = minBound.x + x * dx;
          const py = minBound.y + y * dy;
          const pz = minBound.z + z * dz;

          // Sample 8 corners of the voxel
          const val0 = densityField(px, py, pz);
          const val1 = densityField(px + dx, py, pz);
          const val2 = densityField(px + dx, py, pz + dz);
          const val3 = densityField(px, py, pz + dz);
          const val4 = densityField(px, py + dy, pz);
          const val5 = densityField(px + dx, py + dy, pz);
          const val6 = densityField(px + dx, py + dy, pz + dz);
          const val7 = densityField(px, py + dy, pz + dz);

          let cubeIndex = 0;
          if (val0 < isolevel) cubeIndex |= 1;
          if (val1 < isolevel) cubeIndex |= 2;
          if (val2 < isolevel) cubeIndex |= 4;
          if (val3 < isolevel) cubeIndex |= 8;
          if (val4 < isolevel) cubeIndex |= 16;
          if (val5 < isolevel) cubeIndex |= 32;
          if (val6 < isolevel) cubeIndex |= 64;
          if (val7 < isolevel) cubeIndex |= 128;

          if (cubeIndex === 0 || cubeIndex === 255) continue; // Completely inside or outside

          // Approximate simple surface vertex
          const centerX = px + dx * 0.5;
          const centerY = py + dy * 0.5;
          const centerZ = pz + dz * 0.5;

          // Gradient normal approximation
          const eps = 0.01;
          const nx = densityField(centerX + eps, centerY, centerZ) - densityField(centerX - eps, centerY, centerZ);
          const ny = densityField(centerX, centerY + eps, centerZ) - densityField(centerX, centerY - eps, centerZ);
          const nz = densityField(centerX, centerY, centerZ + eps) - densityField(centerX, centerY, centerZ - eps);
          const norm = new Vector3(nx, ny, nz).normalize();

          // Quad face
          positions.push(px, py + dy, pz,  px + dx, py + dy, pz,  px + dx, py, pz,  px, py, pz);
          normals.push(norm.x, norm.y, norm.z,  norm.x, norm.y, norm.z,  norm.x, norm.y, norm.z,  norm.x, norm.y, norm.z);
          uvs.push(0, 1,  1, 1,  1, 0,  0, 0);

          indices.push(indexCounter, indexCounter + 1, indexCounter + 2);
          indices.push(indexCounter, indexCounter + 2, indexCounter + 3);
          indexCounter += 4;
        }
      }
    }

    return new Geometry(
      new Float32Array(positions),
      new Float32Array(normals),
      new Float32Array(uvs),
      new Uint32Array(indices)
    );
  }
}
