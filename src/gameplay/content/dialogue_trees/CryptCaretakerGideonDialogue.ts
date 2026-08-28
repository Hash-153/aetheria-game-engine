/**
 * CryptCaretakerGideonDialogue.ts & NecroAlchemistVandemarDialogue.ts
 * Ossuary Monk Gideon and Bone Marrow Alchemist Vandemar Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class CryptCaretakerGideonDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('gideon_root');

    tree.addNode({
      id: 'gideon_root',
      speaker: 'Brother Gideon, Caretaker of the Bone Niches',
      text: 'Speak in hushed tones... the bones of five generations of holy knights rest peacefully within these limestone niches.',
      responses: [
        { text: 'How do you prevent vengeful spirit manifestations?', nextNodeId: 'gideon_spirit_ward' },
        { text: 'Sell me your blessed silver censer incense.', nextNodeId: 'gideon_incense_buy' },
        { text: 'May the departed rest in holy grace.', nextNodeId: 'gideon_farewell' }
      ]
    });

    tree.addNode({
      id: 'gideon_spirit_ward',
      speaker: 'Brother Gideon, Caretaker of the Bone Niches',
      text: 'Burn myrrh and frankincense at each bone archway twice daily while reciting the Litany of Eternal Slumber.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'gideon_root' }]
    });

    tree.addNode({
      id: 'gideon_incense_buy',
      speaker: 'Brother Gideon, Caretaker of the Bone Niches',
      text: 'This incense pacifies all undead within 30 meters, rendering them non-hostile for 20 minutes. 70 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'gideon_root' }]
    });

    tree.addNode({
      id: 'gideon_farewell',
      speaker: 'Brother Gideon, Caretaker of the Bone Niches',
      text: 'Peace be with your soul.',
      responses: []
    });

    return tree;
  }
}

export class NecroAlchemistVandemarDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vandemar_root');

    tree.addNode({
      id: 'vandemar_root',
      speaker: 'Doctor Vandemar, Marrow Alchemist',
      text: 'Fascinating biological specimens! Bone is not dead stone; it is rich with calcium matrices and latent necromantic marrow!',
      responses: [
        { text: 'Teach me the Iron Skeleton calcification formula.', nextNodeId: 'vandemar_marrow_formula' },
        { text: 'Is harvesting bone marrow dark sorcery?', nextNodeId: 'vandemar_ethics_debate' },
        { text: 'Continue your research, Doctor.', nextNodeId: 'vandemar_farewell' }
      ]
    });

    tree.addNode({
      id: 'vandemar_marrow_formula',
      speaker: 'Doctor Vandemar, Marrow Alchemist',
      text: 'Spin dragon bone marrow at 4,000 RPM in the centrifuge. Infuse it with silver nitrate. Increases skeleton bone density by 300%!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vandemar_root' }]
    });

    tree.addNode({
      id: 'vandemar_ethics_debate',
      speaker: 'Doctor Vandemar, Marrow Alchemist',
      text: 'Bah! Ignorant superstition! Understanding the physiological architecture of mortality is pure medical science!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vandemar_root' }]
    });

    tree.addNode({
      id: 'vandemar_farewell',
      speaker: 'Doctor Vandemar, Marrow Alchemist',
      text: 'Observe and experiment.',
      responses: []
    });

    return tree;
  }
}
