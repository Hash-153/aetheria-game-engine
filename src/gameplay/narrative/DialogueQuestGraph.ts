/**
 * DialogueQuestGraph.ts
 * Node-based branching dialogue trees interconnected with dynamic quest objective milestones.
 */

export interface DialogueOption {
  id: string;
  text: string;
  targetNodeId: string | null;
  prerequisites?: {
    minLevel?: number;
    requiredQuestState?: { questId: string; state: 'NOT_STARTED' | 'ACTIVE' | 'COMPLETED' };
    minFactionReputation?: { factionId: string; minRep: number };
  };
  onSelectAction?: (context: DialogueContext) => void;
}

export interface DialogueNode {
  id: string;
  speakerName: string;
  speechText: string;
  options: DialogueOption[];
}

export interface DialogueContext {
  playerLevel: number;
  questStates: Map<string, 'NOT_STARTED' | 'ACTIVE' | 'COMPLETED'>;
  factionReputations: Map<string, number>;
  activeDialogueNodeId: string | null;
  history: string[];
}

export class DialogueQuestGraph {
  private nodes: Map<string, DialogueNode> = new Map();
  private rootNodeId: string | null = null;

  public addNode(node: DialogueNode, isRoot: boolean = false): this {
    this.nodes.set(node.id, node);
    if (isRoot || !this.rootNodeId) {
      this.rootNodeId = node.id;
    }
    return this;
  }

  public getNode(nodeId: string): DialogueNode | undefined {
    return this.nodes.get(nodeId);
  }

  public getRootNodeId(): string | null {
    return this.rootNodeId;
  }

  public getAvailableOptions(nodeId: string, context: DialogueContext): DialogueOption[] {
    const node = this.nodes.get(nodeId);
    if (!node) return [];

    return node.options.filter(option => {
      if (!option.prerequisites) return true;

      const { minLevel, requiredQuestState, minFactionReputation } = option.prerequisites;

      if (minLevel !== undefined && context.playerLevel < minLevel) {
        return false;
      }

      if (requiredQuestState) {
        const state = context.questStates.get(requiredQuestState.questId) || 'NOT_STARTED';
        if (state !== requiredQuestState.state) {
          return false;
        }
      }

      if (minFactionReputation) {
        const rep = context.factionReputations.get(minFactionReputation.factionId) || 0;
        if (rep < minFactionReputation.minRep) {
          return false;
        }
      }

      return true;
    });
  }

  public selectOption(nodeId: string, optionId: string, context: DialogueContext): DialogueNode | null {
    const node = this.nodes.get(nodeId);
    if (!node) return null;

    const available = this.getAvailableOptions(nodeId, context);
    const option = available.find(opt => opt.id === optionId);
    if (!option) return null;

    context.history.push(node.id);

    if (option.onSelectAction) {
      option.onSelectAction(context);
    }

    if (option.targetNodeId && this.nodes.has(option.targetNodeId)) {
      context.activeDialogueNodeId = option.targetNodeId;
      return this.nodes.get(option.targetNodeId)!;
    }

    context.activeDialogueNodeId = null;
    return null;
  }
}
