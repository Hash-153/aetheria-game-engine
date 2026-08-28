/**
 * IllusionistMirageDialogue.ts & PrismCrafterIrisDialogue.ts
 * Master Illusionist Mirage and Optical Prism Crafter Iris Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class IllusionistMirageDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('mirage_illusion_root');

    tree.addNode({
      id: 'mirage_illusion_root',
      speaker: 'Master Illusionist Mirage',
      text: 'Look closely into the mirror... Is that your true reflection, or merely an illusion crafted from light and silver?',
      responses: [
        { text: 'How do I unmask mirror doppelgängers?', nextNodeId: 'mirage_doppelganger_unmask' },
        { text: 'Teach me the Laser Beam Reflection alignment.', nextNodeId: 'mirage_laser_puzzle_guide' },
        { text: 'I trust my own eyes, Mirage.', nextNodeId: 'mirage_farewell' }
      ]
    });

    tree.addNode({
      id: 'mirage_doppelganger_unmask',
      speaker: 'Master Illusionist Mirage',
      text: 'Shine a polarized violet prism beam upon the phantom. True flesh casts a shadow, while mirror illusions refract into rainbow sparks.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'mirage_illusion_root' }]
    });

    tree.addNode({
      id: 'mirage_laser_puzzle_guide',
      speaker: 'Master Illusionist Mirage',
      text: 'Rotate the four perimeter silver mirrors to precisely 45 degrees. When the beam strikes the center crystal, the vault door unlocks.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'mirage_illusion_root' }]
    });

    tree.addNode({
      id: 'mirage_farewell',
      speaker: 'Master Illusionist Mirage',
      text: 'What is real is only what you believe.',
      responses: []
    });

    return tree;
  }
}

export class PrismCrafterIrisDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('iris_prism_root');

    tree.addNode({
      id: 'iris_prism_root',
      speaker: 'Iris the Optical Lens Grinder',
      text: '[WHIRR] Polishing a 60-degree crown-glass prism! White light enters, and a glorious spectrum of seven rainbow hues emerges.',
      responses: [
        { text: 'Teach me how to grind diamond optical lenses.', nextNodeId: 'iris_lens_grinding_teach' },
        { text: 'Sell me your Lens of the Solar Prism.', nextNodeId: 'iris_lens_buy' },
        { text: 'Keep the facets sharp, Iris.', nextNodeId: 'iris_farewell' }
      ]
    });

    tree.addNode({
      id: 'iris_lens_grinding_teach',
      speaker: 'Iris the Optical Lens Grinder',
      text: 'Apply diamond paste with an aluminum lap. Maintain constant water cooling to prevent thermal curvature distortion.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'iris_prism_root' }]
    });

    tree.addNode({
      id: 'iris_lens_buy',
      speaker: 'Iris the Optical Lens Grinder',
      text: 'Focusses solar rays into an intense laser beam dealing 180 radiant damage per second. 2400 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'iris_prism_root' }]
    });

    tree.addNode({
      id: 'iris_farewell',
      speaker: 'Iris the Optical Lens Grinder',
      text: 'May your path be bright with color.',
      responses: []
    });

    return tree;
  }
}
