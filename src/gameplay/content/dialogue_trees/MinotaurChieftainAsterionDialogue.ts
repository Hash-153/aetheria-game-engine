/**
 * MinotaurChieftainAsterionDialogue.ts & BrambleDryadFaunaDialogue.ts
 * Minotaur Labyrinth Guardian Asterion and Enchanted Bramble Dryad Fauna Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class MinotaurChieftainAsterionDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('asterion_root');

    tree.addNode({
      id: 'asterion_root',
      speaker: 'Asterion, Lord of the Shifting Maze',
      text: '[SNORT] The stone corridors shift behind you! No mortal escapes the labyrinth without paying the toll of blood or wit.',
      responses: [
        { text: 'I hold the Golden Thread of Ariadne.', nextNodeId: 'asterion_thread_acknowledge' },
        { text: 'Teach me the Bull Charge Berserker stance.', nextNodeId: 'asterion_charge_teach' },
        { text: 'I shall find my own way out, Asterion.', nextNodeId: 'asterion_farewell' }
      ]
    });

    tree.addNode({
      id: 'asterion_thread_acknowledge',
      speaker: 'Asterion, Lord of the Shifting Maze',
      text: 'Ah! The sacred thread glows through the fog. The shifting hedge walls shall part before your steps.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'asterion_root' }]
    });

    tree.addNode({
      id: 'asterion_charge_teach',
      speaker: 'Asterion, Lord of the Shifting Maze',
      text: 'Lower your horns—or your shield—and charge straight forward! Any foe caught in your path is knocked airborne and stunned for 2 seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'asterion_root' }]
    });

    tree.addNode({
      id: 'asterion_farewell',
      speaker: 'Asterion, Lord of the Shifting Maze',
      text: 'May you never lose your direction in the dark.',
      responses: []
    });

    return tree;
  }
}

export class BrambleDryadFaunaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('fauna_root');

    tree.addNode({
      id: 'fauna_root',
      speaker: 'Fauna the Bramble Dryad',
      text: 'Hush... the rose thorns whisper when the evening wind blows. Do you bring sunlight to our shadowed grove?',
      responses: [
        { text: 'How do I pass through the thorn walls without injury?', nextNodeId: 'fauna_thorn_charm' },
        { text: 'Sell me your healing silver rose petals.', nextNodeId: 'fauna_petals_buy' },
        { text: 'May the grove flourish, Fauna.', nextNodeId: 'fauna_farewell' }
      ]
    });

    tree.addNode({
      id: 'fauna_thorn_charm',
      speaker: 'Fauna the Bramble Dryad',
      text: 'Wear a wreath of blooming honeysuckle. The thorny briars will part like velvet curtains for you.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'fauna_root' }]
    });

    tree.addNode({
      id: 'fauna_petals_buy',
      speaker: 'Fauna the Bramble Dryad',
      text: 'These petals instantly cure deep bleeding wounds and restore 250 health over 5 seconds. 50 gold coins a bundle.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'fauna_root' }]
    });

    tree.addNode({
      id: 'fauna_farewell',
      speaker: 'Fauna the Bramble Dryad',
      text: 'Tread gently upon the moss.',
      responses: []
    });

    return tree;
  }
}
