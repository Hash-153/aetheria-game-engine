/**
 * OverworldBiomes.ts & OverworldRoadNetwork.ts
 * Whittaker-style Climate Biome Diagram and Minimum Spanning Tree Road Network.
 */

import { HexOverworldMap, HexCell } from './HexOverworldMap';
import { Vector2 } from '../../core/math/Vector2';

export class OverworldBiomes {
  /** Classifies biome based on temperature [0, 1] and moisture [0, 1] */
  public static getBiome(temperature: number, moisture: number, elevation: number): string {
    if (elevation < 0.2) return 'OCEAN';
    if (elevation < 0.25) return 'BEACH';
    if (elevation > 0.8) return 'SNOW_PEAK';
    if (elevation > 0.65) return 'MOUNTAIN';

    if (temperature < 0.2) return 'TUNDRA';
    if (temperature < 0.4) {
      return moisture > 0.5 ? 'TAIGA' : 'SHRUBLAND';
    }
    if (temperature < 0.7) {
      if (moisture > 0.6) return 'TEMPERATE_FOREST';
      if (moisture > 0.3) return 'GRASSLAND';
      return 'DESERT';
    }

    // High temperature
    if (moisture > 0.6) return 'TROPICAL_RAINFOREST';
    if (moisture > 0.3) return 'SAVANNAH';
    return 'DESERT';
  }
}

export class OverworldRoadNetwork {
  /** Connects a list of settlement points using Kruskal's Minimum Spanning Tree */
  public static computeRoadMST(points: Vector2[]): Array<{ from: Vector2; to: Vector2 }> {
    const edges: Array<{ from: Vector2; to: Vector2; dist: number }> = [];

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = points[i].distanceTo(points[j]);
        edges.push({ from: points[i], to: points[j], dist: d });
      }
    }

    edges.sort((a, b) => a.dist - b.dist);
    const mst: Array<{ from: Vector2; to: Vector2 }> = [];
    const parent = new Map<Vector2, Vector2>();

    const find = (v: Vector2): Vector2 => {
      if (!parent.has(v)) parent.set(v, v);
      if (parent.get(v) === v) return v;
      const root = find(parent.get(v)!);
      parent.set(v, root);
      return root;
    };

    for (const e of edges) {
      const root1 = find(e.from);
      const root2 = find(e.to);
      if (root1 !== root2) {
        parent.set(root1, root2);
        mst.push({ from: e.from, to: e.to });
      }
    }

    return mst;
  }
}
