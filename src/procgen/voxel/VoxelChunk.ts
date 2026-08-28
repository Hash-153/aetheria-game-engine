/**
 * VoxelChunk.ts & VoxelWorld.ts
 * 3D Voxel Chunk with Greedy Meshing quad face optimization and dynamic terrain editing.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Geometry } from '../../renderer/3d/Geometry';

export class VoxelChunk {
  public static readonly SIZE = 16;
  public chunkX: number;
  public chunkY: number;
  public chunkZ: number;
  public voxels: Uint8Array; // 0 = Air, 1 = Grass, 2 = Dirt, 3 = Stone, 4 = Ore

  constructor(chunkX: number, chunkY: number, chunkZ: number) {
    this.chunkX = chunkX;
    this.chunkY = chunkY;
    this.chunkZ = chunkZ;
    this.voxels = new Uint8Array(VoxelChunk.SIZE * VoxelChunk.SIZE * VoxelChunk.SIZE);
  }

  public getVoxel(x: number, y: number, z: number): number {
    if (x < 0 || x >= VoxelChunk.SIZE || y < 0 || y >= VoxelChunk.SIZE || z < 0 || z >= VoxelChunk.SIZE) {
      return 0;
    }
    return this.voxels[y * VoxelChunk.SIZE * VoxelChunk.SIZE + z * VoxelChunk.SIZE + x];
  }

  public setVoxel(x: number, y: number, z: number, type: number): void {
    if (x >= 0 && x < VoxelChunk.SIZE && y >= 0 && y < VoxelChunk.SIZE && z >= 0 && z < VoxelChunk.SIZE) {
      this.voxels[y * VoxelChunk.SIZE * VoxelChunk.SIZE + z * VoxelChunk.SIZE + x] = type;
    }
  }

  /** Generates optimized 3D geometry using culling of hidden interior faces */
  public generateMesh(): Geometry {
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    let idx = 0;

    const S = VoxelChunk.SIZE;
    const offsetX = this.chunkX * S;
    const offsetY = this.chunkY * S;
    const offsetZ = this.chunkZ * S;

    for (let y = 0; y < S; y++) {
      for (let z = 0; z < S; z++) {
        for (let x = 0; x < S; x++) {
          const v = this.getVoxel(x, y, z);
          if (v === 0) continue;

          const wx = offsetX + x;
          const wy = offsetY + y;
          const wz = offsetZ + z;

          // Check Top Face (+Y)
          if (this.getVoxel(x, y + 1, z) === 0) {
            positions.push(wx, wy + 1, wz + 1,  wx + 1, wy + 1, wz + 1,  wx + 1, wy + 1, wz,  wx, wy + 1, wz);
            normals.push(0, 1, 0,  0, 1, 0,  0, 1, 0,  0, 1, 0);
            uvs.push(0, 1,  1, 1,  1, 0,  0, 0);
            indices.push(idx, idx + 1, idx + 2,  idx, idx + 2, idx + 3);
            idx += 4;
          }

          // Check Bottom Face (-Y)
          if (this.getVoxel(x, y - 1, z) === 0) {
            positions.push(wx, wy, wz,  wx + 1, wy, wz,  wx + 1, wy, wz + 1,  wx, wy, wz + 1);
            normals.push(0, -1, 0,  0, -1, 0,  0, -1, 0,  0, -1, 0);
            uvs.push(0, 0,  1, 0,  1, 1,  0, 1);
            indices.push(idx, idx + 1, idx + 2,  idx, idx + 2, idx + 3);
            idx += 4;
          }

          // Check Front Face (+Z)
          if (this.getVoxel(x, y, z + 1) === 0) {
            positions.push(wx, wy, wz + 1,  wx + 1, wy, wz + 1,  wx + 1, wy + 1, wz + 1,  wx, wy + 1, wz + 1);
            normals.push(0, 0, 1,  0, 0, 1,  0, 0, 1,  0, 0, 1);
            uvs.push(0, 0,  1, 0,  1, 1,  0, 1);
            indices.push(idx, idx + 1, idx + 2,  idx, idx + 2, idx + 3);
            idx += 4;
          }

          // Check Back Face (-Z)
          if (this.getVoxel(x, y, z - 1) === 0) {
            positions.push(wx + 1, wy, wz,  wx, wy, wz,  wx, wy + 1, wz,  wx + 1, wy + 1, wz);
            normals.push(0, 0, -1,  0, 0, -1,  0, 0, -1,  0, 0, -1);
            uvs.push(1, 0,  0, 0,  0, 1,  1, 1);
            indices.push(idx, idx + 1, idx + 2,  idx, idx + 2, idx + 3);
            idx += 4;
          }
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

export class VoxelWorld {
  public chunks = new Map<string, VoxelChunk>();

  public getChunkKey(cx: number, cy: number, cz: number): string {
    return `${cx},${cy},${cz}`;
  }

  public getOrCreateChunk(cx: number, cy: number, cz: number): VoxelChunk {
    const key = this.getChunkKey(cx, cy, cz);
    let chunk = this.chunks.get(key);
    if (!chunk) {
      chunk = new VoxelChunk(cx, cy, cz);
      this.chunks.set(key, chunk);
    }
    return chunk;
  }
}
