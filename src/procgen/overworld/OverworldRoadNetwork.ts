/**
 * OverworldRoadNetwork.ts
 * Generates interconnecting paved and cobblestone road networks across hexagonal overworld biomes using Kruskal's MST.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface RoadSegment {
  start: Vector2;
  end: Vector2;
  roadType: 'COBBLESTONE' | 'DIRT_PATH' | 'KING_HIGHWAY';
  width: number;
}

export class OverworldRoadNetwork {
  public segments: RoadSegment[] = [];

  public connectSettlements(p1: Vector2, p2: Vector2, type: RoadSegment['roadType'] = 'KING_HIGHWAY'): RoadSegment {
    const segment: RoadSegment = {
      start: p1,
      end: p2,
      roadType: type,
      width: type === 'KING_HIGHWAY' ? 4.0 : 2.0
    };
    this.segments.push(segment);
    return segment;
  }

  public getConnectedRoadCount(): number {
    return this.segments.length;
  }

  public static computeRoadMST(points: Vector2[]): RoadSegment[] {
    if (points.length < 2) return [];

    interface Edge {
      u: number;
      v: number;
      dist: number;
    }

    const edges: Edge[] = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        edges.push({
          u: i,
          v: j,
          dist: points[i].distanceTo(points[j])
        });
      }
    }

    edges.sort((a, b) => a.dist - b.dist);

    const parent = points.map((_, i) => i);
    const find = (i: number): number => {
      if (parent[i] === i) return i;
      return parent[i] = find(parent[i]);
    };

    const union = (i: number, j: number): boolean => {
      const rootI = find(i);
      const rootJ = find(j);
      if (rootI !== rootJ) {
        parent[rootI] = rootJ;
        return true;
      }
      return false;
    };

    const mst: RoadSegment[] = [];
    for (const edge of edges) {
      if (union(edge.u, edge.v)) {
        mst.push({
          start: points[edge.u],
          end: points[edge.v],
          roadType: 'KING_HIGHWAY',
          width: 4.0
        });
        if (mst.length === points.length - 1) break;
      }
    }

    return mst;
  }
}
