/**
 * ArchDruidYggdrasilDialogue.ts & SylphidSporeQueenDialogue.ts
 * Archdruid of the World Tree and Fae Sylphid Spore Queen Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ArchDruidYggdrasilDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('yggdrasil_druid_root');

    tree.addNode({
      id: 'yggdrasil_druid_root',
      speaker: 'Archdruid Thorne of the Great Roots',
      text: 'You stand three hundred cubits above the earth upon the living boughs of Yggdrasil. The heartwood pulses with primordial vital energy.',
      responses: [
        { text: 'How do we heal the corrupted blight branches?', nextNodeId: 'thorne_blight_cure' },
        { text: 'Can mortal flesh drink the Golden Tree Sap?', nextNodeId: 'thorne_sap_lore' },
        { text: 'May the roots run deep, Thorne.', nextNodeId: 'thorne_farewell' }
      ]
    });

    tree.addNode({
      id: 'thorne_blight_cure',
      speaker: 'Archdruid Thorne of the Great Roots',
      text: 'Anoint the withered bark with Pure Sunwater and sing the Harmony of the Four Winds. The dark mold shall transform into radiant green leaves.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'yggdrasil_druid_root' }]
    });

    tree.addNode({
      id: 'thorne_sap_lore',
      speaker: 'Archdruid Thorne of the Great Roots',
      text: 'A single drop of the golden resin extends a mortal lifespan by a century and cures all magical poisons. Guard it with your life.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'yggdrasil_druid_root' }]
    });

    tree.addNode({
      id: 'thorne_farewell',
      speaker: 'Archdruid Thorne of the Great Roots',
      text: 'Walk in harmony with the forest.',
      responses: []
    });

    return tree;
  }
}

export class SylphidSporeQueenDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('spore_queen_root');

    tree.addNode({
      id: 'spore_queen_root',
      speaker: 'Queen Gossamer of the Spore Canopy',
      text: 'Tee-hee! Big clumsy grounded folk climbing into our fairy hollows! Do you wish to dance upon the floating spore clouds?',
      responses: [
        { text: 'Teach me how to glide using Fae Spore Dust.', nextNodeId: 'gossamer_glider_teach' },
        { text: 'Sell me your bioluminescent glowing lantern mushrooms.', nextNodeId: 'gossamer_mushrooms_buy' },
        { text: 'Keep twinkling, Queen Gossamer.', nextNodeId: 'gossamer_farewell' }
      ]
    });

    tree.addNode({
      id: 'gossamer_glider_teach',
      speaker: 'Queen Gossamer of the Spore Canopy',
      text: 'Scatter the golden spore pollen over your cloak! You can float gently down from any height without taking a single scratch of falling damage.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'spore_queen_root' }]
    });

    tree.addNode({
      id: 'gossamer_mushrooms_buy',
      speaker: 'Queen Gossamer of the Spore Canopy',
      text: 'These cute mushrooms glow with soft violet starlight for months without burning oil! 30 gold coins a basket.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'spore_queen_root' }]
    });

    tree.addNode({
      id: 'gossamer_farewell',
      speaker: 'Queen Gossamer of the Spore Canopy',
      text: 'Fly softly on the breeze!',
      responses: []
    });

    return tree;
  }
}
