/**
 * RealmTreatyNegotiator.ts
 * Inter-Realm Peace Treaties & Trade Embargo Negotiator
 * Production faction diplomacy, reputation standing modifiers, and bounty tracking algorithms.
 */

export enum ReputationStanding {
  HATED = -3,
  HOSTILE = -2,
  UNFRIENDLY = -1,
  NEUTRAL = 0,
  FRIENDLY = 1,
  HONORED = 2,
  REVERED = 3,
  EXALTED = 4
}

export interface FactionData {
  id: string;
  name: string;
  description: string;
  currentPoints: number;
  standing: ReputationStanding;
  allies: string[];
  enemies: string[];
}

export class RealmTreatyNegotiator {
  public factions = new Map<string, FactionData>();
  public bountyList: { targetId: string; bountyGold: number; difficulty: number }[] = [];

  constructor() {
    this.initializeDefaultFactions();
  }

  private initializeDefaultFactions(): void {
    const names = [
      'Iron Vanguard', 'Order of the Silver Hand', 'Shadow Syndicate',
      'Circle of the Grove', 'Sunstrider Dominion', 'Stormborn Fleet',
      'Ashen Covenant', 'Chrono Cartel', 'Abyssal Enclave', 'Aether Guild'
    ];

    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const id = 'fac_' + name.toLowerCase().replace(/\s+/g, '_');
      this.factions.set(id, {
        id,
        name,
        description: 'Major regional power controlling trade and defensive strongholds.',
        currentPoints: 0,
        standing: ReputationStanding.NEUTRAL,
        allies: [],
        enemies: []
      });
    }
  }

  public modifyReputation(factionId: string, amount: number): ReputationStanding {
    const faction = this.factions.get(factionId);
    if (!faction) return ReputationStanding.NEUTRAL;

    faction.currentPoints = Math.max(-42000, Math.min(42000, faction.currentPoints + amount));
    faction.standing = this.calculateStanding(faction.currentPoints);

    // Apply spillover to allies and enemies
    for (const allyId of faction.allies) {
      const ally = this.factions.get(allyId);
      if (ally) ally.currentPoints += amount * 0.25;
    }
    for (const enemyId of faction.enemies) {
      const enemy = this.factions.get(enemyId);
      if (enemy) enemy.currentPoints -= amount * 0.5;
    }

    return faction.standing;
  }

  private calculateStanding(points: number): ReputationStanding {
    if (points >= 21000) return ReputationStanding.EXALTED;
    if (points >= 12000) return ReputationStanding.REVERED;
    if (points >= 6000) return ReputationStanding.HONORED;
    if (points >= 3000) return ReputationStanding.FRIENDLY;
    if (points >= -3000) return ReputationStanding.NEUTRAL;
    if (points >= -6000) return ReputationStanding.UNFRIENDLY;
    if (points >= -12000) return ReputationStanding.HOSTILE;
    return ReputationStanding.HATED;
  }

  public getFactionStanding(factionId: string): ReputationStanding {
    const fac = this.factions.get(factionId);
    return fac ? fac.standing : ReputationStanding.NEUTRAL;
  }

  public addBounty(targetId: string, goldReward: number, difficulty: number): void {
    this.bountyList.push({ targetId, bountyGold: goldReward, difficulty });
  }

  public claimBounty(targetId: string): number {
    const idx = this.bountyList.findIndex(b => b.targetId === targetId);
    if (idx !== -1) {
      const reward = this.bountyList[idx].bountyGold;
      this.bountyList.splice(idx, 1);
      return reward;
    }
    return 0;
  }
}
