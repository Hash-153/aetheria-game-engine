/**
 * MasterCartographerDialogue.ts & GrandInquisitorDialogue.ts
 * Royal Cartographer Sea Charts and Church of Holy Radiance Inquisitor Purges.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class MasterCartographerDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('cartographer_root');

    tree.addNode({
      id: 'cartographer_root',
      speaker: 'Master Cartographer Alistair',
      text: 'Terra incognita! The seas beyond the storm barrier hold lands untrodden by mortal feet for five centuries.',
      responses: [
        { text: 'Sell me sea charts for the Leviathan Archipelago.', nextNodeId: 'cartographer_sea_chart' },
        { text: 'How do I survive the abyssal fog?', nextNodeId: 'cartographer_fog_guide' },
        { text: 'Safe travels, Alistair.', nextNodeId: 'cartographer_farewell' }
      ]
    });

    tree.addNode({
      id: 'cartographer_sea_chart',
      speaker: 'Master Cartographer Alistair',
      text: 'Here is an authenticated parchment depicting the hidden reef channels and submerged volcanic vents for 300 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'cartographer_root' }]
    });

    tree.addNode({
      id: 'cartographer_fog_guide',
      speaker: 'Master Cartographer Alistair',
      text: 'Standard compasses spin erratically in the mist. You must navigate using an Astral Astrolabe tuned to the North Polar Star.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'cartographer_root' }]
    });

    tree.addNode({
      id: 'cartographer_farewell',
      speaker: 'Master Cartographer Alistair',
      text: 'May you chart lands of boundless wonder.',
      responses: []
    });

    return tree;
  }
}

export class GrandInquisitorDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('inquisitor_root');

    tree.addNode({
      id: 'inquisitor_root',
      speaker: 'Grand Inquisitor Marrok',
      text: 'Heresy festers in the shadows of the kingdom. Are your thoughts pure, or do you harbor void-tainted sympathies?',
      responses: [
        { text: 'I stand with the Holy Radiance.', nextNodeId: 'inquisitor_radiance_pledge' },
        { text: 'What is the penalty for blood sorcery?', nextNodeId: 'inquisitor_penalty_info' },
        { text: 'I have business elsewhere.', nextNodeId: 'inquisitor_farewell' }
      ]
    });

    tree.addNode({
      id: 'inquisitor_radiance_pledge',
      speaker: 'Grand Inquisitor Marrok',
      text: 'Good. Take these sanctified censer chains. Purge the blasphemous altars hidden within the Gloom Mire crypts.',
      responses: [{ text: 'It shall be done.', nextNodeId: 'inquisitor_farewell' }]
    });

    tree.addNode({
      id: 'inquisitor_penalty_info',
      speaker: 'Grand Inquisitor Marrok',
      text: 'The pyre. None who commune with nether demons shall escape righteous judgment.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'inquisitor_root' }]
    });

    tree.addNode({
      id: 'inquisitor_farewell',
      speaker: 'Grand Inquisitor Marrok',
      text: 'The eye of the Radiance watches all.',
      responses: []
    });

    return tree;
  }
}
