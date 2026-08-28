/**
 * MagneticStormEventManager.ts
 * Realm-Wide Magnetic Inversion Events, Polarity Repulsion/Attraction Physics, and EMP Rifts.
 */

export interface PlayerMagneticPolarity {
  playerId: string;
  polarity: 'NORTH_POSITIVE' | 'SOUTH_NEGATIVE';
  hasMetallicArmor: boolean;
}

export class MagneticStormEventManager {
  public eventName: string = 'The Grand Geomagnetic Storm Inversion';
  public isStormActive: boolean = false;
  public players = new Map<string, PlayerMagneticPolarity>();

  public startMagneticStorm(): void {
    this.isStormActive = true;
  }

  public registerPlayer(id: string, polarity: 'NORTH_POSITIVE' | 'SOUTH_NEGATIVE', isMetallic: boolean = true): void {
    this.players.set(id, { playerId: id, polarity, hasMetallicArmor: isMetallic });
  }

  public computeInteractionForce(playerAId: string, playerBId: string): 'ATTRACT' | 'REPEL' | 'NEUTRAL' {
    if (!this.isStormActive) return 'NEUTRAL';

    const pA = this.players.get(playerAId);
    const pB = this.players.get(playerBId);
    if (!pA || !pB || !pA.hasMetallicArmor || !pB.hasMetallicArmor) return 'NEUTRAL';

    return pA.polarity === pB.polarity ? 'REPEL' : 'ATTRACT';
  }
}
