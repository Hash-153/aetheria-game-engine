/**
 * AbyssalOceanographerMarinaDialogue.ts & SulfideSmithVolkmarDialogue.ts
 * Abyssal Oceanographer Marina and Sulfide Smith Volkmar Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class AbyssalOceanographerMarinaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('marina_ocean_root');

    tree.addNode({
      id: 'marina_ocean_root',
      speaker: 'Dr. Marina, Abyssal Oceanographer',
      text: '[SONAR PING... HUM] Our titanium pressure hull is holding at eight hundred atmospheres. Look out the viewport—the black smoker chimney is billowing liquid mineral gold!',
      responses: [
        { text: 'How do you survive deep-sea hydrostatic pressure?', nextNodeId: 'marina_pressure_hull_teach' },
        { text: 'Teach me how to harvest Hydrothermal Mineral Chimneys.', nextNodeId: 'marina_chimney_harvest_teach' },
        { text: 'Safe diving, Dr. Marina.', nextNodeId: 'marina_farewell' }
      ]
    });

    tree.addNode({
      id: 'marina_pressure_hull_teach',
      speaker: 'Dr. Marina, Abyssal Oceanographer',
      text: 'Reinforce the submersible sphere with spherical geometry and high-nickel chalcopyrite alloy. Distributes hydrostatic pressure evenly with zero localized stress fractures.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'marina_ocean_root' }]
    });

    tree.addNode({
      id: 'marina_chimney_harvest_teach',
      speaker: 'Dr. Marina, Abyssal Oceanographer',
      text: 'Approach from the upcurrent side to avoid the four-hundred-degree plume. Use diamond robotic jaws to sever the chalcopyrite chimney tip cleanly.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'marina_ocean_root' }]
    });

    tree.addNode({
      id: 'marina_farewell',
      speaker: 'Dr. Marina, Abyssal Oceanographer',
      text: 'The abyss holds ancient secrets.',
      responses: []
    });

    return tree;
  }
}

export class SulfideSmithVolkmarDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('volkmar_sulfide_root');

    tree.addNode({
      id: 'volkmar_sulfide_root',
      speaker: 'Volkmar, Black Smoker Sulfide Smith',
      text: 'Copper chalcopyrite and zinc sphalerite forged under five hundred atmospheres of hyperbaric pressure produce an armor impervious to all deep-sea crushing depths!',
      responses: [
        { text: 'How do you weld sulfide ores without thermal cracking?', nextNodeId: 'volkmar_sulfide_weld_teach' },
        { text: 'Sell me your Cuirass of the Abyssal Smoker.', nextNodeId: 'volkmar_cuirass_buy' },
        { text: 'Keep the pressure forge burning, Volkmar.', nextNodeId: 'volkmar_farewell' }
      ]
    });

    tree.addNode({
      id: 'volkmar_sulfide_weld_teach',
      speaker: 'Volkmar, Black Smoker Sulfide Smith',
      text: 'Submerge the weld seam in superheated mineral brine. The sulfur precipitation seals all microporosities instantly.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'volkmar_sulfide_root' }]
    });

    tree.addNode({
      id: 'volkmar_cuirass_buy',
      speaker: 'Volkmar, Black Smoker Sulfide Smith',
      text: 'Forged from deep hydrothermal chalcopyrite. Grants 100% immunity to all underwater drowning and hydrostatic pressure crushing. 3400 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'volkmar_sulfide_root' }]
    });

    tree.addNode({
      id: 'volkmar_farewell',
      speaker: 'Volkmar, Black Smoker Sulfide Smith',
      text: 'Forge deep, stand firm.',
      responses: []
    });

    return tree;
  }
}
