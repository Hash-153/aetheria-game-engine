/**
 * BlizzardSurgeEventManager.ts
 * Realm-Wide Extreme Blizzard Storm Surges, Hypothermia Tickers, and Guild Campfire Safe Zones.
 */

import { Vector3 } from '../../core/math/Vector3';

export interface CampfireSafeZone {
  fireId: string;
  position: Vector3;
  heatRadiusMeters: number;
  woodFuelSecondsRemaining: number;
}

export class BlizzardSurgeEventManager {
  public eventName: string = 'The Absolute Zero Blizzard Surge';
  public isBlizzardActive: boolean = false;
  public ambientTempCelsius: number = 0;
  public campfires = new Map<string, CampfireSafeZone>();

  public startBlizzard(): void {
    this.isBlizzardActive = true;
    this.ambientTempCelsius = -45.0; // Extreme freezing cold
  }

  public placeCampfire(id: string, pos: Vector3, radius: number = 15.0, fuelSeconds: number = 600): CampfireSafeZone {
    const fire: CampfireSafeZone = {
      fireId: id,
      position: pos.clone(),
      heatRadiusMeters: radius,
      woodFuelSecondsRemaining: fuelSeconds
    };

    this.campfires.set(id, fire);
    return fire;
  }

  public isPlayerSafeFromFreezing(playerPos: Vector3): boolean {
    if (!this.isBlizzardActive) return true;

    for (const fire of this.campfires.values()) {
      if (fire.woodFuelSecondsRemaining <= 0) continue;
      const dist = Math.sqrt(Math.pow(playerPos.x - fire.position.x, 2) + Math.pow(playerPos.z - fire.position.z, 2));
      if (dist <= fire.heatRadiusMeters) {
        return true;
      }
    }

    return false;
  }
}
