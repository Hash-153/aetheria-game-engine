/**
 * FactionDiplomacyManager.ts
 * Dynamic Realm Faction Treaties, Non-Aggression Pacts, War Declarations, and Sanctuary Zones.
 */

export type FactionId = 'VALOR_KINGDOM' | 'SHADOW_SYNDICATE' | 'ASTRAL_CONCLAVE';
export type DiplomacyStatus = 'ALLIED' | 'NEUTRAL' | 'AT_WAR';

export class FactionDiplomacyManager {
  private relations = new Map<string, DiplomacyStatus>();
  private warDeclarationCooldowns = new Map<string, number>();

  constructor() {
    this.setRelation('VALOR_KINGDOM', 'SHADOW_SYNDICATE', 'AT_WAR');
    this.setRelation('VALOR_KINGDOM', 'ASTRAL_CONCLAVE', 'ALLIED');
    this.setRelation('SHADOW_SYNDICATE', 'ASTRAL_CONCLAVE', 'NEUTRAL');
  }

  private getKey(f1: FactionId, f2: FactionId): string {
    return [f1, f2].sort().join('_vs_');
  }

  public getRelation(f1: FactionId, f2: FactionId): DiplomacyStatus {
    if (f1 === f2) return 'ALLIED';
    return this.relations.get(this.getKey(f1, f2)) || 'NEUTRAL';
  }

  public setRelation(f1: FactionId, f2: FactionId, status: DiplomacyStatus): void {
    this.relations.set(this.getKey(f1, f2), status);
  }

  public declareWar(f1: FactionId, f2: FactionId): { success: boolean; errorReason?: string } {
    const key = this.getKey(f1, f2);
    const cd = this.warDeclarationCooldowns.get(key) || 0;
    if (Date.now() < cd) {
      return { success: false, errorReason: 'WAR_DECLARATION_ON_COOLDOWN' };
    }

    this.setRelation(f1, f2, 'AT_WAR');
    this.warDeclarationCooldowns.set(key, Date.now() + 24 * 60 * 60 * 1000); // 24hr cooldown
    return { success: true };
  }
}
