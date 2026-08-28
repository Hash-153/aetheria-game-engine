/**
 * DialogueTree.ts
 * Branching conversation trees with choices, player responses, and event triggers.
 */

export interface DialogueChoice {
  text: string;
  nextNodeId: string | null; // null ends conversation
  onSelect?: () => void;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  text: string;
  choices: DialogueChoice[];
}

export class DialogueTree {
  public rootNodeId: string;
  public nodes = new Map<string, DialogueNode>();

  constructor(rootNodeId: string) {
    this.rootNodeId = rootNodeId;
  }

  public addNode(node: DialogueNode): this {
    this.nodes.set(node.id, node);
    return this;
  }

  public getNode(id: string): DialogueNode | undefined {
    return this.nodes.get(id);
  }
}
