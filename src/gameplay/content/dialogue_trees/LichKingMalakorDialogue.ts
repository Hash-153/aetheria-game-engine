/**
 * LichKingMalakorDialogue.ts & SoulReaperThanatosDialogue.ts
 * Ascended Lich Sovereign Malakor and Psychopomp Soul Reaper Thanatos Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class LichKingMalakorDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('malakor_lich_root');

    tree.addNode({
      id: 'malakor_lich_root',
      speaker: 'Lord Malakor, Sovereign of the Cold Grave',
      text: 'Mortal heartbeat... how loud, how fragile, how fleeting. Why do you cling to a body that withers and rots?',
      responses: [
        { text: 'How do you bind a soul into an obsidian phylactery?', nextNodeId: 'malakor_phylactery_rite' },
        { text: 'Surrender your reign over the bone catacombs!', nextNodeId: 'malakor_defiance_response' },
        { text: 'I walk away from the grave, Malakor.', nextNodeId: 'malakor_farewell' }
      ]
    });

    tree.addNode({
      id: 'malakor_phylactery_rite',
      speaker: 'Lord Malakor, Sovereign of the Cold Grave',
      text: 'Extract the spiritual essence in a circle of void ice. As long as the vessel remains unblemished, death has no dominion over you.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'malakor_lich_root' }]
    });

    tree.addNode({
      id: 'malakor_defiance_response',
      speaker: 'Lord Malakor, Sovereign of the Cold Grave',
      text: 'Hahaha! Countless heroes before you have made the same boast. Their skeletons now serve as pillars in my throne room!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'malakor_lich_root' }]
    });

    tree.addNode({
      id: 'malakor_farewell',
      speaker: 'Lord Malakor, Sovereign of the Cold Grave',
      text: 'We all meet in the end...',
      responses: []
    });

    return tree;
  }
}

export class SoulReaperThanatosDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('thanatos_root');

    tree.addNode({
      id: 'thanatos_root',
      speaker: 'Thanatos, Warden of the Veil',
      text: 'The bell tolls for all who draw breath. I guide lost spirits across the river of shadows to their eternal rest.',
      responses: [
        { text: 'Teach me the Scythe Reap strike.', nextNodeId: 'thanatos_reap_teach' },
        { text: 'Can a deceased companion be recalled from the Veil?', nextNodeId: 'thanatos_recall_lore' },
        { text: 'May the crossing be peaceful, Reaper.', nextNodeId: 'thanatos_farewell' }
      ]
    });

    tree.addNode({
      id: 'thanatos_reap_teach',
      speaker: 'Thanatos, Warden of the Veil',
      text: 'Sweep the spectral blade through mortal flesh. Foes below 15% health are instantly executed, restoring 20% of your maximum health.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thanatos_root' }]
    });

    tree.addNode({
      id: 'thanatos_recall_lore',
      speaker: 'Thanatos, Warden of the Veil',
      text: 'Only with the Phoenix Feather of Rebirth and a token of pure love or sacrifice. Otherwise, the balance is broken.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thanatos_root' }]
    });

    tree.addNode({
      id: 'thanatos_farewell',
      speaker: 'Thanatos, Warden of the Veil',
      text: 'Until your thread is spun.',
      responses: []
    });

    return tree;
  }
}
