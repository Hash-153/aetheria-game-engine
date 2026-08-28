/**
 * ForestEcosystem.ts & DesertEcosystem.ts
 * Ecological Biome Spawners with foliage density, creature pack distributions, and weather parameters.
 */

import { Vector2 } from '../../core/math/Vector2';
import { MathUtils } from '../../core/math/MathUtils';

export interface EcosystemSpawnPoint {
  position: Vector2;
  entityType: string;
  scale: number;
}

export class ForestEcosystem {
  public treeDensity: number = 0.08; // Trees per square unit
  public shrubDensity: number = 0.15;
  public spawnPoints: EcosystemSpawnPoint[] = [];

  public populate(boundsWidth: number, boundsHeight: number): EcosystemSpawnPoint[] {
    this.spawnPoints = [];

    // 1. Scatter Ancient Oaks and Pines
    const treeCount = Math.floor(boundsWidth * boundsHeight * this.treeDensity * 0.01);
    for (let i = 0; i < treeCount; i++) {
      this.spawnPoints.push({
        position: new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight),
        entityType: Math.random() > 0.3 ? 'foliage_ancient_oak' : 'foliage_tall_pine',
        scale: MathUtils.randomRange(0.8, 1.4)
      });
    }

    // 2. Scatter Wild Dire Wolf Packs
    const packCount = Math.floor(boundsWidth * boundsHeight * 0.0002);
    for (let p = 0; p < packCount; p++) {
      const packCenter = new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight);
      const members = MathUtils.randomInt(3, 5);
      for (let m = 0; m < members; m++) {
        this.spawnPoints.push({
          position: packCenter.clone().add(new Vector2(MathUtils.randomRange(-40, 40), MathUtils.randomRange(-40, 40))),
          entityType: 'bst_dire_wolf',
          scale: 1.0
        });
      }
    }

    return this.spawnPoints;
  }
}

export class DesertEcosystem {
  public cactusDensity: number = 0.03;

  public populate(boundsWidth: number, boundsHeight: number): EcosystemSpawnPoint[] {
    const spawns: EcosystemSpawnPoint[] = [];

    // Scatter Saguaro Cacti
    const cactusCount = Math.floor(boundsWidth * boundsHeight * this.cactusDensity * 0.01);
    for (let i = 0; i < cactusCount; i++) {
      spawns.push({
        position: new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight),
        entityType: 'foliage_saguaro_cactus',
        scale: MathUtils.randomRange(0.6, 1.2)
      });
    }

    return spawns;
  }
}
