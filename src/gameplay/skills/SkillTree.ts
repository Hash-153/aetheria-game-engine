/**
 * SkillTree.ts
 * RPG Class talent tree with node unlock requirements and passive modifiers.
 */

import { Skill } from './Skill';

export interface TalentNode {
  id: string;
  name: string;
  description: string;
  cost: number;
  unlocked: boolean;
  prerequisites: string[];
  grantedSkill?: Skill;
  passiveBonus?: { stat: string; value: number };
}

export class SkillTree {
  public className: string;
  public nodes: Map<string, TalentNode> = new Map();

  constructor(className: string) {
    this.className = className;
  }

  public addNode(node: TalentNode): this {
    this.nodes.set(node.id, node);
    return this;
  }

  public unlockNode(nodeId: string, availableSkillPoints: number): { success: boolean; remainingPoints: number } {
    const node = this.nodes.get(nodeId);
    if (!node || node.unlocked) return { success: false, remainingPoints: availableSkillPoints };
    if (availableSkillPoints < node.cost) return { success: false, remainingPoints: availableSkillPoints };

    // Check prerequisites
    for (const prereqId of node.prerequisites) {
      const prereq = this.nodes.get(prereqId);
      if (!prereq || !prereq.unlocked) {
        return { success: false, remainingPoints: availableSkillPoints };
      }
    }

    node.unlocked = true;
    return { success: true, remainingPoints: availableSkillPoints - node.cost };
  }
}
