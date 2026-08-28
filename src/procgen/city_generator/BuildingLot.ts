/**
 * BuildingLot.ts
 * Building plot parcel with zoning classification, setback boundaries, and procedural building height.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum ZoneType {
  RESIDENTIAL,
  COMMERCIAL,
  INDUSTRIAL,
  CITADEL,
  PARK
}

export class BuildingLot {
  public id: number;
  public vertices: Vector2[];
  public zone: ZoneType;
  public height: number; // Building story height
  public color: string;

  constructor(id: number, vertices: Vector2[], zone: ZoneType = ZoneType.RESIDENTIAL, height: number = 10) {
    this.id = id;
    this.vertices = vertices;
    this.zone = zone;
    this.height = height;

    switch (zone) {
      case ZoneType.RESIDENTIAL:
        this.color = '#388bfd';
        break;
      case ZoneType.COMMERCIAL:
        this.color = '#e3b341';
        break;
      case ZoneType.INDUSTRIAL:
        this.color = '#f85149';
        break;
      case ZoneType.CITADEL:
        this.color = '#bc8cff';
        break;
      case ZoneType.PARK:
        this.color = '#3fb950';
        break;
    }
  }

  public getCenter(): Vector2 {
    const center = new Vector2();
    for (const v of this.vertices) {
      center.add(v);
    }
    return center.divideScalar(this.vertices.length);
  }
}
