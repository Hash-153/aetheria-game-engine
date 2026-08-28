/**
 * IsometricTilemap.ts & IsometricWallSlicer.ts
 * 2.5D Diamond Isometric Coordinate Projections, Depth Sorting, and Dynamic Occlusion Wall Slicing.
 */

import { Vector2 } from '../../../core/math/Vector2';
import { Vector3 } from '../../../core/math/Vector3';

export class IsometricTilemap {
  public tileWidth: number = 64;
  public tileHeight: number = 32;

  /** Converts 2D grid coordinates (x, y) to Isometric Screen space (isoX, isoY) */
  public gridToScreen(gridX: number, gridY: number, heightZ: number = 0): Vector2 {
    const screenX = (gridX - gridY) * (this.tileWidth * 0.5);
    const screenY = (gridX + gridY) * (this.tileHeight * 0.5) - heightZ;
    return new Vector2(screenX, screenY);
  }

  /** Converts Isometric Screen space (screenX, screenY) back to 2D grid coordinates */
  public screenToGrid(screenX: number, screenY: number): Vector2 {
    const halfW = this.tileWidth * 0.5;
    const halfH = this.tileHeight * 0.5;
    const gridX = (screenX / halfW + screenY / halfH) * 0.5;
    const gridY = (screenY / halfH - screenX / halfW) * 0.5;
    return new Vector2(Math.floor(gridX), Math.floor(gridY));
  }

  /** Sorts renderable isometric entities by spatial depth key (gridX + gridY + heightZ) */
  public static sortDepth(entities: Array<{ gridPos: Vector3; id: string }>): void {
    entities.sort((a, b) => {
      const depthA = a.gridPos.x + a.gridPos.y + a.gridPos.z * 0.1;
      const depthB = b.gridPos.x + b.gridPos.y + b.gridPos.z * 0.1;
      return depthA - depthB;
    });
  }
}

export class IsometricWallSlicer {
  /** Computes wall transparency opacity when an actor stands behind a high obstruction */
  public static computeWallAlpha(wallGridPos: Vector2, playerGridPos: Vector2, maxRadius: number = 2.0): number {
    // If player is directly south-east / south-west of the wall, fade wall
    if (playerGridPos.x >= wallGridPos.x && playerGridPos.y >= wallGridPos.y) {
      const dist = Math.sqrt(
        Math.pow(playerGridPos.x - wallGridPos.x, 2) + Math.pow(playerGridPos.y - wallGridPos.y, 2)
      );
      if (dist <= maxRadius) {
        return Math.max(0.25, dist / maxRadius);
      }
    }
    return 1.0; // Fully opaque
  }
}
