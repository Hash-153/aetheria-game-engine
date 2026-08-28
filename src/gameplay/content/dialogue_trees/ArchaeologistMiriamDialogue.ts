/**
 * ArchaeologistMiriamDialogue.ts & WarlockMalakorDialogue.ts
 * Royal Antiquarian Excavation Lore and Forbidden Blood Warlock Pacts.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ArchaeologistMiriamDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('miriam_root');

    tree.addNode({
      id: 'miriam_root',
      speaker: 'Doctor Miriam Vance',
      text: 'Fascinating! The hieroglyphic cartouches on this tomb wall describe an ancient solar deity that was sealed away millennia ago.',
      responses: [
        { text: 'Can you translate these runes for me?', nextNodeId: 'miriam_translate_runes' },
        { text: 'What artifacts have you excavated so far?', nextNodeId: 'miriam_relics_info' },
        { text: 'Safe excavations, Doctor.', nextNodeId: 'miriam_farewell' }
      ]
    });

    tree.addNode({
      id: 'miriam_translate_runes',
      speaker: 'Doctor Miriam Vance',
      text: 'It reads: "He who disturbs the Golden Scarab Altar shall invite the wrath of ten thousand creeping sun-eaters."',
      responses: [{ text: 'Back to topics.', nextNodeId: 'miriam_root' }]
    });

    tree.addNode({
      id: 'miriam_relics_info',
      speaker: 'Doctor Miriam Vance',
      text: 'We uncovered alabaster canopic jars, gold funerary masks, and an intact bronze astrolabe.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'miriam_root' }]
    });

    tree.addNode({
      id: 'miriam_farewell',
      speaker: 'Doctor Miriam Vance',
      text: 'Mind the crumbling floor slabs!',
      responses: []
    });

    return tree;
  }
}

export class WarlockMalakorDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('malakor_root');

    tree.addNode({
      id: 'malakor_root',
      speaker: 'Warlock Malakor the Soulweaver',
      text: 'Blood is power, essence is truth. Are you willing to sacrifice a portion of your vital essence to wield the fires of the Nether Void?',
      responses: [
        { text: 'Teach me the Dark Pact.', nextNodeId: 'malakor_dark_pact_info' },
        { text: 'How do I harvest Soul Shards?', nextNodeId: 'malakor_soul_harvest' },
        { text: 'I want no part in blood magic.', nextNodeId: 'malakor_farewell' }
      ]
    });

    tree.addNode({
      id: 'malakor_dark_pact_info',
      speaker: 'Warlock Malakor the Soulweaver',
      text: 'Sacrifice 20% of your maximum health, and your spell damage increases by 40% for the next 30 seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'malakor_root' }]
    });

    tree.addNode({
      id: 'malakor_soul_harvest',
      speaker: 'Warlock Malakor the Soulweaver',
      text: 'Strike the killing blow on an elite abomination with a Soul Dagger to trap its astral spirit inside a black soul gem.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'malakor_root' }]
    });

    tree.addNode({
      id: 'malakor_farewell',
      speaker: 'Warlock Malakor the Soulweaver',
      text: 'The shadows await your inevitable return.',
      responses: []
    });

    return tree;
  }
}
