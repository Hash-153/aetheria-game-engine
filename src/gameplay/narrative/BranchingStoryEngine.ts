/**
 * BranchingStoryEngine.ts
 * Narrative Decision Engine managing moral alignments, faction standings, plot flags, and world endings.
 */

export interface FactionReputation {
  factionId: string;
  name: string;
  reputation: number; // [-100 (Hostile), +100 (Exalted)]
}

export class BranchingStoryEngine {
  public storyFlags = new Map<string, any>();
  public factions = new Map<string, FactionReputation>();
  public moralAlignment: number = 0; // [-100 (Chaotic Evil), +100 (Lawful Good)]

  constructor() {
    this.factions.set('order_of_light', { factionId: 'order_of_light', name: 'Order of Celestial Light', reputation: 0 });
    this.factions.set('void_stalkers', { factionId: 'void_stalkers', name: 'The Void Stalkers Guild', reputation: 25 });
    this.factions.set('iron_vanguard', { factionId: 'iron_vanguard', name: 'Iron Vanguard Military', reputation: 0 });
  }

  public setFlag(flag: string, value: any): void {
    this.storyFlags.set(flag, value);
  }

  public getFlag<T>(flag: string, defaultValue?: T): T {
    if (this.storyFlags.has(flag)) {
      return this.storyFlags.get(flag);
    }
    return defaultValue as T;
  }

  public modifyReputation(factionId: string, delta: number): number {
    const faction = this.factions.get(factionId);
    if (!faction) return 0;
    faction.reputation = Math.max(-100, Math.min(100, faction.reputation + delta));
    return faction.reputation;
  }

  public modifyAlignment(delta: number): number {
    this.moralAlignment = Math.max(-100, Math.min(100, this.moralAlignment + delta));
    return this.moralAlignment;
  }

  public evaluateEnding(): string {
    const voidRep = this.factions.get('void_stalkers')?.reputation || 0;
    const lightRep = this.factions.get('order_of_light')?.reputation || 0;

    if (voidRep > 75 && this.moralAlignment < -50) {
      return 'ENDING_VOID_ASCENDANCE: You subsume the cosmic rifts and rule as the new Sovereign of Darkness.';
    }
    if (lightRep > 75 && this.moralAlignment > 50) {
      return 'ENDING_RESTORATION: The world keystones are reassembled, purging all corruption from Aetheria.';
    }
    if (Math.abs(this.moralAlignment) < 25) {
      return 'ENDING_EQUILIBRIUM: You choose neutrality, maintaining eternal balance between void and light.';
    }
    return 'ENDING_ANARCHY: Continents drift apart in unending strife.';
  }
}
