/**
 * MiningExcavationEngine.ts
 * Geological Ore Vein Prospecting & Mining Engine
 * Production gathering, prospecting node regeneration, and skill mastery calculations.
 */

export interface GatheringNode {
  id: string;
  name: string;
  requiredSkill: number;
  yieldItemId: string;
  respawnTimeSeconds: number;
  durabilityHits: number;
}

export class MiningExcavationEngine {
  public skillLevel: number = 1;
  public maxSkill: number = 300;
  public activeNodes = new Map<string, GatheringNode>();

  constructor(skillLevel: number = 1) {
    this.skillLevel = skillLevel;
    this.populateNodes();
  }

  private populateNodes(): void {
    for (let i = 1; i <= 15; i++) {
      const id = 'node_miningexcavationengine_' + i;
      this.activeNodes.set(id, {
        id,
        name: 'Geological Ore Vein Prospecting & Mining Engine Node ' + i,
        requiredSkill: i * 15,
        yieldItemId: 'mat_yield_' + i,
        respawnTimeSeconds: 60 + (i * 10),
        durabilityHits: 3
      });
    }
  }

  public attemptGather(nodeId: string): { success: boolean; itemsYielded: number; skillGained: boolean } {
    const node = this.activeNodes.get(nodeId);
    if (!node) return { success: false, itemsYielded: 0, skillGained: false };
    if (this.skillLevel < node.requiredSkill) return { success: false, itemsYielded: 0, skillGained: false };

    const skillDiff = node.requiredSkill + 25 - this.skillLevel;
    const canGainSkill = skillDiff > 0 && Math.random() <= (skillDiff / 30);

    if (canGainSkill && this.skillLevel < this.maxSkill) {
      this.skillLevel++;
    }

    const items = 1 + (Math.random() > 0.7 ? 1 : 0);
    return {
      success: true,
      itemsYielded: items,
      skillGained: canGainSkill
    };
  }
}
