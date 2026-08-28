/**
 * TitanForgeMasterVulcanDialogue.ts & SlagScrapperGrizDialogue.ts
 * Titan Smelting Master Vulcan and Goblin Slag Scrapper Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class TitanForgeMasterVulcanDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vulcan_root');

    tree.addNode({
      id: 'vulcan_root',
      speaker: 'Vulcan, Grandmaster of the Blast Furnace',
      text: 'Stand back from the crucible vents! The heat here exceeds fifteen hundred degrees. Do you bring raw Adamantine ore to be smelted?',
      responses: [
        { text: 'How do you quench Star-Metal without cracking?', nextNodeId: 'vulcan_quenching_secrets' },
        { text: 'Can the hydraulic hammer forge Mythic plate armor?', nextNodeId: 'vulcan_hammer_capacity' },
        { text: 'Keep the fires blazing, Vulcan.', nextNodeId: 'vulcan_farewell' }
      ]
    });

    tree.addNode({
      id: 'vulcan_quenching_secrets',
      speaker: 'Vulcan, Grandmaster of the Blast Furnace',
      text: 'Quench in heated oil infused with dragon scale essence. It tempers the crystal matrix evenly, preventing microscopic thermal stress fractures.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vulcan_root' }]
    });

    tree.addNode({
      id: 'vulcan_hammer_capacity',
      speaker: 'Vulcan, Grandmaster of the Blast Furnace',
      text: 'Fifty tons of downward steam pressure per strike! It compresses astral alloys to maximum density in three strokes.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vulcan_root' }]
    });

    tree.addNode({
      id: 'vulcan_farewell',
      speaker: 'Vulcan, Grandmaster of the Blast Furnace',
      text: 'May your blade never bend.',
      responses: []
    });

    return tree;
  }
}

export class SlagScrapperGrizDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('griz_root');

    tree.addNode({
      id: 'griz_root',
      speaker: 'Griz the Slag Scrapper',
      text: 'Heh! The big foundry masters throw away the coolest scrap! Look at these glowing chunks of crucible crust—packed with rare trace platinum!',
      responses: [
        { text: 'Sell me your refined slag flux powder.', nextNodeId: 'griz_flux_buy' },
        { text: 'How do you sift slag without burning your fingers?', nextNodeId: 'griz_sifting_tricks' },
        { text: 'Good scavenging, Griz.', nextNodeId: 'griz_farewell' }
      ]
    });

    tree.addNode({
      id: 'griz_flux_buy',
      speaker: 'Griz the Slag Scrapper',
      text: 'Add this flux to any smelting recipe to boost pure metal yield by 20%! Only 40 gold coins a pinch.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'griz_root' }]
    });

    tree.addNode({
      id: 'griz_sifting_tricks',
      speaker: 'Griz the Slag Scrapper',
      text: 'Asbestos-lined leather mittens and long magnetic iron tongs! Grab it while it cools before it solidifies into basalt rock.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'griz_root' }]
    });

    tree.addNode({
      id: 'griz_farewell',
      speaker: 'Griz the Slag Scrapper',
      text: 'One goblin’s slag is another goblin’s treasure!',
      responses: []
    });

    return tree;
  }
}
