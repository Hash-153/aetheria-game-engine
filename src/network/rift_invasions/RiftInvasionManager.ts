/**
 * RiftInvasionManager.ts
 * Cross-Server Dimensional Void/Demonic Rift Invasions, Zone Defense Milestones, and Containment Seals.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface DimensionalRift {
  riftId: string;
  zoneName: string;
  position: Vector2;
  riftType: 'VOID' | 'DEMONIC' | 'CHAOS_FIRE';
  currentSealingHealth: number;
  maxSealingHealth: number;
  isClosed: boolean;
  spawnedMonsterCount: number;
}

export class RiftInvasionManager {
  private activeRifts = new Map<string, DimensionalRift>();

  public spawnRift(riftId: string, zone: string, pos: Vector2, type: 'VOID' | 'DEMONIC' | 'CHAOS_FIRE'): DimensionalRift {
    const rift: DimensionalRift = {
      riftId,
      zoneName: zone,
      position: pos.clone(),
      riftType: type,
      currentSealingHealth: 5000,
      maxSealingHealth: 5000,
      isClosed: false,
      spawnedMonsterCount: 20
    };

    this.activeRifts.set(riftId, rift);
    return rift;
  }

  public applySealingDamage(riftId: string, amount: number): { isSealed: boolean; remainingHealth: number } {
    const rift = this.activeRifts.get(riftId);
    if (!rift || rift.isClosed) return { isSealed: true, remainingHealth: 0 };

    rift.currentSealingHealth = Math.max(0, rift.currentSealingHealth - amount);
    if (rift.currentSealingHealth <= 0) {
      rift.isClosed = true;
      return { isSealed: true, remainingHealth: 0 };
    }

    return { isSealed: false, remainingHealth: rift.currentSealingHealth };
  }
}
