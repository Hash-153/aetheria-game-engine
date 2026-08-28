/**
 * GravekeeperMurchDialogue.ts & BansheeQueenDialogue.ts
 * Cemetery Gravekeeper Lore and Mournful Banshee Queen Parley.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class GravekeeperMurchDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('murch_root');

    tree.addNode({
      id: 'murch_root',
      speaker: 'Old Murch the Gravekeeper',
      text: '*Cough!* Watch where you step, stranger. The soil is fresh and the dead don’t take kindly to people trampling their plots.',
      responses: [
        { text: 'Why are the spirits so restless tonight?', nextNodeId: 'murch_restless_spirits' },
        { text: 'Can I purchase consecrated graveyard soil?', nextNodeId: 'murch_soil_buy' },
        { text: 'Keep digging, old man.', nextNodeId: 'murch_farewell' }
      ]
    });

    tree.addNode({
      id: 'murch_restless_spirits',
      speaker: 'Old Murch the Gravekeeper',
      text: 'Ever since the Necromancer’s eclipse, the silver wards on the family mausoleums have turned black as coal.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'murch_root' }]
    });

    tree.addNode({
      id: 'murch_soil_buy',
      speaker: 'Old Murch the Gravekeeper',
      text: 'Sprinkle this blessed earth around your campsite, and restless ghouls won’t come within 20 yards. 30 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'murch_root' }]
    });

    tree.addNode({
      id: 'murch_farewell',
      speaker: 'Old Murch the Gravekeeper',
      text: 'May you sleep peacefully in the earth when your time comes.',
      responses: []
    });

    return tree;
  }
}

export class BansheeQueenDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('banshee_root');

    tree.addNode({
      id: 'banshee_root',
      speaker: 'Lady Ysolde, The Weeping Banshee Queen',
      text: '*Sighs like weeping wind...* Four centuries of sorrow... mortal, do you bring the silver engagement ring stolen from my bridal bier?',
      responses: [
        { text: 'I have recovered your wedding ring, Queen Ysolde.', nextNodeId: 'banshee_ring_turnin' },
        { text: 'Why do your shrieks tear mortal minds apart?', nextNodeId: 'banshee_shriek_lore' },
        { text: 'Rest in peace, spirit.', nextNodeId: 'banshee_farewell' }
      ]
    });

    tree.addNode({
      id: 'banshee_ring_turnin',
      speaker: 'Lady Ysolde, The Weeping Banshee Queen',
      text: 'My eternal torment softens... take my spectral teardrop. It will grant you ethereal intangibility when near death.',
      responses: [{ text: 'Thank you, Lady Ysolde.', nextNodeId: 'banshee_farewell' }]
    });

    tree.addNode({
      id: 'banshee_shriek_lore',
      speaker: 'Lady Ysolde, The Weeping Banshee Queen',
      text: 'It is the resonance of a broken heart multiplied by eternity in the cold void.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'banshee_root' }]
    });

    tree.addNode({
      id: 'banshee_farewell',
      speaker: 'Lady Ysolde, The Weeping Banshee Queen',
      text: 'May you never know betrayal.',
      responses: []
    });

    return tree;
  }
}
