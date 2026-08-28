/**
 * TalentManager.ts
 * Manages player talent points, active trees, and computes aggregate stat bonuses.
 */

import { TalentTreeGraph } from './TalentNode';

export class TalentManager {
  public unspentPoints: number = 0;
  public trees = new Map<string, TalentTreeGraph>();

  public registerTree(tree: TalentTreeGraph): void {
    this.trees.set(tree.name, tree);
  }

  public gainPoints(amount: number): void {
    this.unspentPoints += amount;
  }

  public spendPoint(treeName: string, nodeId: string): boolean {
    if (this.unspentPoints <= 0) return false;
    const tree = this.trees.get(treeName);
    if (!tree) return false;

    if (tree.invest(nodeId)) {
      this.unspentPoints--;
      return true;
    }

    return false;
  }

  public respecAll(): void {
    let refunded = 0;
    for (const tree of this.trees.values()) {
      refunded += tree.getTotalPointsSpent();
      tree.respec();
    }
    this.unspentPoints += refunded;
  }

  public getStatBonuses(): Record<string, number> {
    const stats: Record<string, number> = {};

    for (const tree of this.trees.values()) {
      for (const node of tree.nodes.values()) {
        if (node.currentRank > 0) {
          for (const bonus of node.bonuses) {
            stats[bonus.stat] = (stats[bonus.stat] || 0) + bonus.valuePerRank * node.currentRank;
          }
        }
      }
    }

    return stats;
  }
}
