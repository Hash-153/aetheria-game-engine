/**
 * QuarryMasterGrommashDialogue.ts & ArchitectIcarusDialogue.ts
 * Quarry Master Grommash and Master Architect Icarus Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class QuarryMasterGrommashDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('grommash_quarry_root');

    tree.addNode({
      id: 'grommash_quarry_root',
      speaker: 'Quarry Master Grommash of the Deep Bedrock',
      text: '[HEAVE... HO!] Keep that wooden sledge rolling! A thirty-ton granite keystone is bound for the High Capital fortress wall!',
      responses: [
        { text: 'How do you quarry solid granite without fracturing the block?', nextNodeId: 'grommash_splitting_teach' },
        { text: 'Teach me the Wooden Sledge Roller lubrication technique.', nextNodeId: 'grommash_sledge_teach' },
        { text: 'Keep hauling strong, Grommash.', nextNodeId: 'grommash_farewell' }
      ]
    });

    tree.addNode({
      id: 'grommash_splitting_teach',
      speaker: 'Quarry Master Grommash of the Deep Bedrock',
      text: 'Drill feather-and-wedge holes every six inches along the natural grain line. Tap each steel wedge lightly in sequence until the stone splits cleanly.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'grommash_quarry_root' }]
    });

    tree.addNode({
      id: 'grommash_sledge_teach',
      speaker: 'Quarry Master Grommash of the Deep Bedrock',
      text: 'Coat dried oak log rollers in tallow grease. Reduces rolling friction by 80%, allowing a team of four oxen to pull fifty tons with ease.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'grommash_quarry_root' }]
    });

    tree.addNode({
      id: 'grommash_farewell',
      speaker: 'Quarry Master Grommash of the Deep Bedrock',
      text: 'Stone by stone, we build kingdoms.',
      responses: []
    });

    return tree;
  }
}

export class ArchitectIcarusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('icarus_architect_root');

    tree.addNode({
      id: 'icarus_architect_root',
      speaker: 'Master Architect Icarus of the Grand Citadel',
      text: 'Examine the vault curvature! An arch requires no mortar if the central keystone is cut to precisely thirteen degrees of taper.',
      responses: [
        { text: 'Teach me the Keystone Load Distribution formula.', nextNodeId: 'icarus_keystone_teach' },
        { text: 'Sell me your Keystone of the Fortress Titan.', nextNodeId: 'icarus_keystone_buy' },
        { text: 'May your arches never crumble, Icarus.', nextNodeId: 'icarus_farewell' }
      ]
    });

    tree.addNode({
      id: 'icarus_keystone_teach',
      speaker: 'Master Architect Icarus of the Grand Citadel',
      text: 'Distribute lateral thrust down through outer buttress piers. The catenary curve maximizes compressive strength while eliminating tensile strain.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'icarus_architect_root' }]
    });

    tree.addNode({
      id: 'icarus_keystone_buy',
      speaker: 'Master Architect Icarus of the Grand Citadel',
      text: 'Chiseled from high-density sarsen granite. Fortifies any guild fortress gate, increasing gate hitpoints by +5,000. 3200 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'icarus_architect_root' }]
    });

    tree.addNode({
      id: 'icarus_farewell',
      speaker: 'Master Architect Icarus of the Grand Citadel',
      text: 'Form follows structure.',
      responses: []
    });

    return tree;
  }
}
