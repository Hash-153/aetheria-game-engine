/**
 * ChronomancerTalents.ts
 * Chronomancer Time Dilation & Temporal Rewind Talents
 * Implements hierarchical talent prerequisites, point allocations, and stat modifier scaling.
 */

export interface TalentNode {
  id: string;
  name: string;
  description: string;
  tier: number;
  maxRank: number;
  currentRank: number;
  requiredParentId: string | null;
  statBonusPerRank: { [statName: string]: number };
  unlockedSpellId?: string;
  iconCoord: [number, number];
}

export class ChronomancerTalents {
  public nodes = new Map<string, TalentNode>();
  public availableTalentPoints: number = 0;
  public totalSpentPoints: number = 0;

  constructor(startingPoints: number = 10) {
    this.availableTalentPoints = startingPoints;
    this.buildTree();
  }

  private buildTree(): void {
    for (let tier = 1; tier <= 7; tier++) {
      for (let branch = 1; branch <= 3; branch++) {
        const nodeId = 'chronomancertalents_t' + tier + '_b' + branch;
        const parentId = tier > 1 ? 'chronomancertalents_t' + (tier - 1) + '_b' + branch : null;

        this.nodes.set(nodeId, {
          id: nodeId,
          name: 'Chronomancer Time Dilation & Temporal Rewind Talents T' + tier + '.' + branch,
          description: 'Increases effectiveness and grants unique passive bonuses at tier ' + tier,
          tier,
          maxRank: tier === 7 ? 1 : 5,
          currentRank: 0,
          requiredParentId: parentId,
          statBonusPerRank: {
            damageMultiplier: 0.04 * tier,
            criticalChance: 0.015 * tier,
            resourceCostReduction: 0.02 * tier
          },
          unlockedSpellId: tier === 7 ? 'spell_ultimate_chronomancertalents' : undefined,
          iconCoord: [branch, tier]
        });
      }
    }
  }

  public allocatePoint(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node) return false;
    if (this.availableTalentPoints <= 0) return false;
    if (node.currentRank >= node.maxRank) return false;

    // Check parent requirement
    if (node.requiredParentId) {
      const parent = this.nodes.get(node.requiredParentId);
      if (!parent || parent.currentRank < parent.maxRank) {
        return false;
      }
    }

    node.currentRank++;
    this.availableTalentPoints--;
    this.totalSpentPoints++;
    return true;
  }

  public refundPoint(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node || node.currentRank <= 0) return false;

    // Check if any child depends on this node
    for (const other of this.nodes.values()) {
      if (other.requiredParentId === nodeId && other.currentRank > 0) {
        return false; // Cannot refund with active children
      }
    }

    node.currentRank--;
    this.availableTalentPoints++;
    this.totalSpentPoints--;
    return true;
  }

  public getAggregateStatModifiers(): { [stat: string]: number } {
    const totals: { [stat: string]: number } = {};
    for (const node of this.nodes.values()) {
      if (node.currentRank > 0) {
        for (const [stat, value] of Object.entries(node.statBonusPerRank)) {
          totals[stat] = (totals[stat] || 0) + (value * node.currentRank);
        }
      }
    }
    return totals;
  }

  public resetTree(): void {
    this.availableTalentPoints += this.totalSpentPoints;
    this.totalSpentPoints = 0;
    for (const node of this.nodes.values()) {
      node.currentRank = 0;
    }
  }
}
