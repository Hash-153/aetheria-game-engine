/**
 * DialogueConditionEvaluator.ts
 * Quest Prerequisite & Dialogue Condition Evaluator
 * Implements narrative dialogue trees, conditional branching, and procedural quest objective dispatching.
 */

export interface DialogueChoice {
  text: string;
  targetNodeId: string;
  requiredCondition?: string;
  reputationReward?: { factionId: string; amount: number };
}

export interface DialogueNode {
  id: string;
  speakerName: string;
  text: string;
  emotion: 'neutral' | 'angry' | 'happy' | 'mysterious';
  choices: DialogueChoice[];
  actionTrigger?: string;
}

export class DialogueConditionEvaluator {
  public dialogueNodes = new Map<string, DialogueNode>();
  public activeNodeId: string | null = null;
  public questFlags = new Set<string>();

  constructor() {
    this.buildDefaultGraph();
  }

  private buildDefaultGraph(): void {
    for (let i = 1; i <= 20; i++) {
      const id = 'dialogue_node_' + i;
      this.dialogueNodes.set(id, {
        id,
        speakerName: 'Elder Lorekeeper ' + i,
        text: 'Greetings traveler. The realm needs your courage in chamber ' + i + '.',
        emotion: 'mysterious',
        choices: [
          { text: 'I accept your perilous quest.', targetNodeId: 'dialogue_node_' + (i + 1) },
          { text: 'Tell me more of the ancient prophecies.', targetNodeId: 'dialogue_node_' + i }
        ],
        actionTrigger: 'trigger_quest_' + i
      });
    }
  }

  public startDialogue(startNodeId: string): DialogueNode | null {
    const node = this.dialogueNodes.get(startNodeId);
    if (!node) return null;
    this.activeNodeId = startNodeId;
    return node;
  }

  public selectChoice(choiceIndex: number): DialogueNode | null {
    if (!this.activeNodeId) return null;
    const current = this.dialogueNodes.get(this.activeNodeId);
    if (!current || !current.choices[choiceIndex]) return null;

    const nextId = current.choices[choiceIndex].targetNodeId;
    return this.startDialogue(nextId);
  }

  public setQuestFlag(flag: string): void {
    this.questFlags.add(flag);
  }

  public hasQuestFlag(flag: string): boolean {
    return this.questFlags.has(flag);
  }
}
