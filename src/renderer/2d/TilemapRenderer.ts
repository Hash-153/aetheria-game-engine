/**
 * TilemapRenderer.ts
 * Chunked 2D Tilemap renderer supporting multiple layers, collision flags, and viewport culling.
 */

import { SpriteBatch } from './SpriteBatch';
import { Camera2D } from './Camera2D';
import { Color } from '../../core/math/Color';
import { Vector2 } from '../../core/math/Vector2';

export interface TileLayer {
  name: string;
  data: number[];
  visible: boolean;
  opacity: number;
}

export class TilemapRenderer {
  public mapWidth: number;
  public mapHeight: number;
  public tileSize: number;
  public layers: TileLayer[] = [];

  constructor(mapWidth: number = 64, mapHeight: number = 64, tileSize: number = 32) {
    this.mapWidth = mapWidth;
    this.mapHeight = mapHeight;
    this.tileSize = tileSize;
  }

  public addLayer(name: string, data?: number[]): TileLayer {
    const layerData = data || new Array(this.mapWidth * this.mapHeight).fill(0);
    const layer: TileLayer = {
      name,
      data: layerData,
      visible: true,
      opacity: 1.0
    };
    this.layers.push(layer);
    return layer;
  }

  public getTile(layerIndex: number, tileX: number, tileY: number): number {
    if (tileX < 0 || tileX >= this.mapWidth || tileY < 0 || tileY >= this.mapHeight) {
      return 0;
    }
    const layer = this.layers[layerIndex];
    if (!layer) return 0;
    return layer.data[tileY * this.mapWidth + tileX];
  }

  public setTile(layerIndex: number, tileX: number, tileY: number, tileId: number): void {
    if (tileX < 0 || tileX >= this.mapWidth || tileY < 0 || tileY >= this.mapHeight) return;
    const layer = this.layers[layerIndex];
    if (layer) {
      layer.data[tileY * this.mapWidth + tileX] = tileId;
    }
  }

  public render(batch: SpriteBatch, camera: Camera2D): void {
    const screenMin = camera.screenToWorld(new Vector2(0, 0));
    const screenMax = camera.screenToWorld(new Vector2(camera.viewportWidth, camera.viewportHeight));

    const startX = Math.max(0, Math.floor(Math.min(screenMin.x, screenMax.x) / this.tileSize));
    const endX = Math.min(this.mapWidth - 1, Math.ceil(Math.max(screenMin.x, screenMax.x) / this.tileSize));
    const startY = Math.max(0, Math.floor(Math.min(screenMin.y, screenMax.y) / this.tileSize));
    const endY = Math.min(this.mapHeight - 1, Math.ceil(Math.max(screenMin.y, screenMax.y) / this.tileSize));

    const tileColor = new Color(1, 1, 1, 1);

    for (let l = 0; l < this.layers.length; l++) {
      const layer = this.layers[l];
      if (!layer.visible) continue;
      tileColor.a = layer.opacity;

      for (let y = startY; y <= endY; y++) {
        for (let x = startX; x <= endX; x++) {
          const tileId = layer.data[y * this.mapWidth + x];
          if (tileId <= 0) continue;

          // Compute color/theme based on tile ID
          if (tileId === 1) tileColor.set(0.2, 0.25, 0.3, layer.opacity); // Wall
          else if (tileId === 2) tileColor.set(0.12, 0.15, 0.18, layer.opacity); // Floor
          else if (tileId === 3) tileColor.set(0.1, 0.4, 0.2, layer.opacity); // Grass
          else if (tileId === 4) tileColor.set(0.15, 0.3, 0.5, layer.opacity); // Water
          else if (tileId === 5) tileColor.set(0.5, 0.3, 0.1, layer.opacity); // Wood
          else tileColor.set(0.3, 0.3, 0.3, layer.opacity);

          batch.drawSprite(
            x * this.tileSize,
            y * this.tileSize,
            this.tileSize,
            this.tileSize,
            0,
            0,
            0,
            0,
            0,
            1,
            1,
            tileColor
          );
        }
      }
    }
  }
}
