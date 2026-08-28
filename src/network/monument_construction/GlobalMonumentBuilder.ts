/**
 * GlobalMonumentBuilder.ts
 * Server-Wide Cooperative World Monument Construction and Realm-Wide Celebration Buffs.
 */

export class GlobalMonumentBuilder {
  public monumentName: string = 'Colossus of the Sunken Titans';
  public currentStoneContributed: number = 0;
  public targetStoneRequired: number = 100000;
  public currentIronContributed: number = 0;
  public targetIronRequired: number = 50000;
  public isMonumentCompleted: boolean = false;
  public contributors = new Map<string, number>(); // playerId -> total contribution points

  public contributeMaterials(playerId: string, stoneCount: number, ironCount: number): { completed: boolean; currentPct: number } {
    if (this.isMonumentCompleted) return { completed: true, currentPct: 100.0 };

    this.currentStoneContributed = Math.min(this.targetStoneRequired, this.currentStoneContributed + stoneCount);
    this.currentIronContributed = Math.min(this.targetIronRequired, this.currentIronContributed + ironCount);

    const points = stoneCount * 1 + ironCount * 2;
    const cur = this.contributors.get(playerId) || 0;
    this.contributors.set(playerId, cur + points);

    const stonePct = (this.currentStoneContributed / this.targetStoneRequired) * 0.5;
    const ironPct = (this.currentIronContributed / this.targetIronRequired) * 0.5;
    const totalPct = Math.round((stonePct + ironPct) * 1000) / 10;

    if (this.currentStoneContributed >= this.targetStoneRequired && this.currentIronContributed >= this.targetIronRequired) {
      this.isMonumentCompleted = true;
      return { completed: true, currentPct: 100.0 };
    }

    return { completed: false, currentPct: totalPct };
  }
}
