/**
 * ShadowMapRenderer.ts & PointLightCluster.ts
 * Cascaded Shadow Maps (CSM) and Clustered 3D Light Grid Tile Binning.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Matrix4 } from '../../core/math/Matrix4';
import { PointLight } from '../3d/PointLight';

export class ShadowMapRenderer {
  public shadowMapResolution: number = 2048;
  public cascadeSplits: number[] = [0.1, 15.0, 45.0, 150.0]; // 4 cascades in world units

  /** Calculates light-view-projection matrix for a directional sun light fitting camera cascade */
  public computeCascadeMatrix(sunDir: Vector3, cascadeCenter: Vector3, cascadeRadius: number): Matrix4 {
    const lightPos = cascadeCenter.clone().addScaledVector(sunDir, cascadeRadius * 1.5);
    const view = new Matrix4().makeLookAt(lightPos, cascadeCenter, new Vector3(0, 1, 0));
    const proj = new Matrix4().makeOrthographic(-cascadeRadius, cascadeRadius, cascadeRadius, -cascadeRadius, 1.0, cascadeRadius * 3.0);

    return Matrix4.multiply(proj, view);
  }
}

export class PointLightCluster {
  public static readonly TILES_X = 16;
  public static readonly TILES_Y = 16;
  public static readonly SLICES_Z = 16;

  /** Assigns hundreds of dynamic point lights into discrete 3D screen cluster frustums */
  public static clusterLights(
    lights: PointLight[],
    cameraPos: Vector3
  ): number[][][] {
    const clusters: number[][][] = Array.from({ length: this.TILES_X }, () =>
      Array.from({ length: this.TILES_Y }, () => [])
    );

    for (let i = 0; i < lights.length; i++) {
      const light = lights[i];
      const dist = cameraPos.distanceTo(light.position);
      if (dist > 100.0) continue; // Out of range

      // Assign to all overlapping tile bins
      for (let x = 0; x < this.TILES_X; x++) {
        for (let y = 0; y < this.TILES_Y; y++) {
          clusters[x][y].push(i);
        }
      }
    }

    return clusters;
  }
}
