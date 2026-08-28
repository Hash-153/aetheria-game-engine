/**
 * VolcanicEcosystem.ts & TundraEcosystem.ts
 * Extreme Environment Biome Spawners with dynamic hazard triggers.
 */

import { Vector2 } from '../../core/math/Vector2';
import { EcosystemSpawnPoint } from './ForestEcosystem';
import { MathUtils } from '../../core/math/MathUtils';

export class VolcanicEcosystem {
  public populate(boundsWidth: number, boundsHeight: number): EcosystemSpawnPoint[] {
    const spawns: EcosystemSpawnPoint[] = [];

    // Scatter Basalt Pillars & Lava Vents
    const ventCount = Math.floor(boundsWidth * boundsHeight * 0.0003);
    for (let i = 0; i < ventCount; i++) {
      spawns.push({
        position: new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight),
        entityType: 'hazard_lava_vent',
        scale: 1.0
      });
      spawns.push({
        position: new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight),
        entityType: 'dem_brimstone_imp',
        scale: 1.0
      });
    }

    return spawns;
  }
}

export class TundraEcosystem {
  public populate(boundsWidth: number, boundsHeight: number): EcosystemSpawnPoint[] {
    const spawns: EcosystemSpawnPoint[] = [];

    // Scatter Ice Spires & Frost Spirits
    const spireCount = Math.floor(boundsWidth * boundsHeight * 0.0004);
    for (let i = 0; i < spireCount; i++) {
      spawns.push({
        position: new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight),
        entityType: 'foliage_ice_spire',
        scale: MathUtils.randomRange(1.0, 2.0)
      });
      spawns.push({
        position: new Vector2(Math.random() * boundsWidth, Math.random() * boundsHeight),
        entityType: 'mon_frost_golem',
        scale: 1.0
      });
    }

    return spawns;
  }
}
