/**
 * CityGenerator.ts
 * Procedural Medieval / Fantasy City Generator with organic arterial roads, city walls, and zoned district parcels.
 */

import { Vector2 } from '../../core/math/Vector2';
import { BuildingLot, ZoneType } from './BuildingLot';
import { MathUtils } from '../../core/math/MathUtils';

export interface RoadSegment {
  start: Vector2;
  end: Vector2;
  width: number;
}

export class CityGenerator {
  public cityRadius: number = 400;
  public roads: RoadSegment[] = [];
  public lots: BuildingLot[] = [];
  public wallPoints: Vector2[] = [];

  public generate(seed: number = 101): void {
    this.roads = [];
    this.lots = [];
    this.wallPoints = [];

    // 1. Generate Outer Fortified City Walls (Circular with slight organic jitter)
    const wallSegments = 24;
    for (let i = 0; i < wallSegments; i++) {
      const angle = (i / wallSegments) * Math.PI * 2;
      const jitter = MathUtils.randomRange(-15, 15);
      const r = this.cityRadius + jitter;
      this.wallPoints.push(new Vector2(Math.cos(angle) * r, Math.sin(angle) * r));
    }

    // 2. Generate 4 Main Arterial Highways radiating from Center Plaza
    const gates = [0, 6, 12, 18]; // Cardinal gates
    for (const g of gates) {
      this.roads.push({
        start: new Vector2(0, 0),
        end: this.wallPoints[g].clone(),
        width: 8
      });
    }

    // 3. Generate Concentric Ring Roads
    const rings = [100, 200, 300];
    for (const r of rings) {
      for (let i = 0; i < 16; i++) {
        const a1 = (i / 16) * Math.PI * 2;
        const a2 = ((i + 1) / 16) * Math.PI * 2;
        this.roads.push({
          start: new Vector2(Math.cos(a1) * r, Math.sin(a1) * r),
          end: new Vector2(Math.cos(a2) * r, Math.sin(a2) * r),
          width: 4
        });
      }
    }

    // 4. Generate Zoned Lots
    let lotId = 0;
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = MathUtils.randomRange(30, this.cityRadius - 40);
      const cx = Math.cos(angle) * dist;
      const cy = Math.sin(angle) * dist;

      const size = MathUtils.randomRange(15, 30);
      const lotVerts = [
        new Vector2(cx - size, cy - size),
        new Vector2(cx + size, cy - size),
        new Vector2(cx + size, cy + size),
        new Vector2(cx - size, cy + size)
      ];

      let zone = ZoneType.RESIDENTIAL;
      if (dist < 80) zone = ZoneType.CITADEL;
      else if (dist < 180) zone = ZoneType.COMMERCIAL;
      else if (dist > 300) zone = ZoneType.INDUSTRIAL;

      this.lots.push(new BuildingLot(lotId++, lotVerts, zone, MathUtils.randomInt(2, 6)));
    }
  }
}
