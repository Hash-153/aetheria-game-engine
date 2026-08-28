/**
 * TalentNode.ts & TalentTreeGraph.ts
 * Deep Multi-Tiered Talent Tree Graph with prerequisites and passive point allocation.
 */

export interface TalentBonus {
  stat: string;
  valuePerRank: number;
}

export class TalentNode {
  public id: string;
  public name: string;
  public description: string;
  public tier: number;
  public currentRank: number = 0;
  public maxRank: number;
  public requiredPointsInTree: number;
  public prerequisiteNodeId?: string;
  public bonuses: TalentBonus[] = [];

  constructor(id: string, name: string, description: string, tier: number, maxRank: number = 3, reqPoints: number = 0) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.tier = tier;
    this.maxRank = maxRank;
    this.requiredPointsInTree = reqPoints;
  }

  public addBonus(stat: string, valuePerRank: number): this {
    this.bonuses.push({ stat, valuePerRank });
    return this;
  }
}

export class TalentTreeGraph {
  public name: string;
  public nodes = new Map<string, TalentNode>();

  constructor(name: string) {
    this.name = name;
  }

  public addNode(node: TalentNode): this {
    this.nodes.set(node.id, node);
    return this;
  }

  public getTotalPointsSpent(): number {
    let total = 0;
    for (const node of this.nodes.values()) {
      total += node.currentRank;
    }
    return total;
  }

  public canInvest(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node || node.currentRank >= node.maxRank) return false;

    if (this.getTotalPointsSpent() < node.requiredPointsInTree) return false;

    if (node.prerequisiteNodeId) {
      const prereq = this.nodes.get(node.prerequisiteNodeId);
      if (!prereq || prereq.currentRank < prereq.maxRank) return false;
    }

    return true;
  }

  public invest(nodeId: string): boolean {
    if (!this.canInvest(nodeId)) return false;
    const node = this.nodes.get(nodeId)!;
    node.currentRank++;
    return true;
  }

  public respec(): void {
    for (const node of this.nodes.values()) {
      node.currentRank = 0;
    }
  }
}
