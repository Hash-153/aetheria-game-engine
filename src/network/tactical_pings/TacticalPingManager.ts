/**
 * TacticalPingManager.ts
 * Raid Leader Target Overheads, Ground World Marker Beacons, and Minimap Tactical Pings.
 */

import { Vector2 } from '../../core/math/Vector2';

export type RaidTargetMarker = 'SKULL' | 'CROSS' | 'STAR' | 'DIAMOND' | 'MOON' | 'TRIANGLE' | 'CIRCLE';
export type WorldBeaconType = 'BLUE_SQUARE' | 'GREEN_TRIANGLE' | 'PURPLE_DIAMOND' | 'RED_CROSS' | 'YELLOW_STAR';

export interface WorldBeacon {
  type: WorldBeaconType;
  position: Vector2;
  placedByPlayerId: string;
}

export class TacticalPingManager {
  private targetMarkers = new Map<string, RaidTargetMarker>(); // entityId -> Marker
  private worldBeacons = new Map<WorldBeaconType, WorldBeacon>();

  public setTargetMarker(entityId: string, marker: RaidTargetMarker | null): void {
    if (marker === null) {
      this.targetMarkers.delete(entityId);
    } else {
      this.targetMarkers.set(entityId, marker);
    }
  }

  public getTargetMarker(entityId: string): RaidTargetMarker | undefined {
    return this.targetMarkers.get(entityId);
  }

  public placeWorldBeacon(type: WorldBeaconType, pos: Vector2, playerId: string): void {
    this.worldBeacons.set(type, { type, position: pos.clone(), placedByPlayerId: playerId });
  }

  public removeWorldBeacon(type: WorldBeaconType): void {
    this.worldBeacons.delete(type);
  }

  public getAllBeacons(): WorldBeacon[] {
    return Array.from(this.worldBeacons.values());
  }
}
