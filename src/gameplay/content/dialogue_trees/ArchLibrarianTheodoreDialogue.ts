/**
 * ArchLibrarianTheodoreDialogue.ts & AstralProjectionScholarDialogue.ts
 * Grand Archivist Forbidden Tomes and Astral Projection Dreamwalking Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ArchLibrarianTheodoreDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('theodore_root');

    tree.addNode({
      id: 'theodore_root',
      speaker: 'Grand Archivist Theodore',
      text: 'Shhh! You stand within the Infinite Astral Archives. Ten million tomes of lost lore whisper among these shelves.',
      responses: [
        { text: 'How do I decipher the Codex of Eternity?', nextNodeId: 'theodore_codex_info' },
        { text: 'Where is the restricted forbidden vault?', nextNodeId: 'theodore_vault_warning' },
        { text: 'I shall tread quietly, Theodore.', nextNodeId: 'theodore_farewell' }
      ]
    });

    tree.addNode({
      id: 'theodore_codex_info',
      speaker: 'Grand Archivist Theodore',
      text: 'You must apply Astral Revealing Powder to the parchment while casting a True Sight incantation under starlight.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'theodore_root' }]
    });

    tree.addNode({
      id: 'theodore_vault_warning',
      speaker: 'Grand Archivist Theodore',
      text: 'Behind the floating marble bookcase on the northern dais. But beware: tomes there carry ancient soul-binding curses!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'theodore_root' }]
    });

    tree.addNode({
      id: 'theodore_farewell',
      speaker: 'Grand Archivist Theodore',
      text: 'Remember... knowledge is heavier than steel.',
      responses: []
    });

    return tree;
  }
}

export class AstralProjectionScholarDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('scholar_root');

    tree.addNode({
      id: 'scholar_root',
      speaker: 'Master Ren of the Silver Cord',
      text: 'The physical vessel is merely a temporary anchor. Have you ever felt your consciousness detach and float across the astral sea?',
      responses: [
        { text: 'Teach me the Astral Walk discipline.', nextNodeId: 'scholar_astral_walk' },
        { text: 'What happens if the silver cord snaps?', nextNodeId: 'scholar_silver_cord_lore' },
        { text: 'Peace be upon your spirit, Ren.', nextNodeId: 'scholar_farewell' }
      ]
    });

    tree.addNode({
      id: 'scholar_astral_walk',
      speaker: 'Master Ren of the Silver Cord',
      text: 'Enter deep meditation for 3 seconds. Your astral spirit projects forward, passing through solid walls for 12 seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'scholar_root' }]
    });

    tree.addNode({
      id: 'scholar_silver_cord_lore',
      speaker: 'Master Ren of the Silver Cord',
      text: 'The soul drifts into the timeless void, unable to return to flesh. You must always maintain spiritual focus.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'scholar_root' }]
    });

    tree.addNode({
      id: 'scholar_farewell',
      speaker: 'Master Ren of the Silver Cord',
      text: 'Walk lightly between the planes.',
      responses: []
    });

    return tree;
  }
}
