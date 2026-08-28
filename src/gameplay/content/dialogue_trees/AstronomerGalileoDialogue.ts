/**
 * AstronomerGalileoDialogue.ts & StarGazerLyraDialogue.ts
 * Celestial Astrolabes, Stellar Alignment Rites, and Comet Tracking Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class AstronomerGalileoDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('galileo_root');

    tree.addNode({
      id: 'galileo_root',
      speaker: 'Grand Astronomer Galileo',
      text: 'Look through the diamond ocular lens! The twin moons of Aetheria are entering total syzygy alignment tonight!',
      responses: [
        { text: 'How do I align the Zodiac dial ring?', nextNodeId: 'galileo_zodiac_align' },
        { text: 'Where will the celestial comet impact?', nextNodeId: 'galileo_comet_trajectory' },
        { text: 'Clear skies, Astronomer.', nextNodeId: 'galileo_farewell' }
      ]
    });

    tree.addNode({
      id: 'galileo_zodiac_align',
      speaker: 'Grand Astronomer Galileo',
      text: 'Rotate the outer brass wheel until the Sign of the Dragon faces True Magnetic North. The starlight beam will ignite the altar.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'galileo_root' }]
    });

    tree.addNode({
      id: 'galileo_comet_trajectory',
      speaker: 'Grand Astronomer Galileo',
      text: 'Its orbital inclination points directly toward the Sunken Oceanic Trench. Prepare your deep-sea diving gear!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'galileo_root' }]
    });

    tree.addNode({
      id: 'galileo_farewell',
      speaker: 'Grand Astronomer Galileo',
      text: 'Keep your gaze fixed upon the cosmos.',
      responses: []
    });

    return tree;
  }
}

export class StarGazerLyraDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('stargazer_root');

    tree.addNode({
      id: 'stargazer_root',
      speaker: 'Astraea the Star Gazer',
      text: 'The stars speak in whispers of light. Under which birth constellation were you forged into being?',
      responses: [
        { text: 'The Constellation of the Blazing Phoenix.', nextNodeId: 'stargazer_phoenix_blessing' },
        { text: 'The Constellation of the Void Sentinel.', nextNodeId: 'stargazer_sentinel_blessing' },
        { text: 'May the constellations shine bright.', nextNodeId: 'stargazer_farewell' }
      ]
    });

    tree.addNode({
      id: 'stargazer_phoenix_blessing',
      speaker: 'Astraea the Star Gazer',
      text: 'A fiery destiny! You gain +15% Fire Spell Critical Strike and passive health regeneration when below 25% health.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'stargazer_root' }]
    });

    tree.addNode({
      id: 'stargazer_sentinel_blessing',
      speaker: 'Astraea the Star Gazer',
      text: 'An unyielding spirit! You gain +20% Physical Armor and immunity to knockback forces.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'stargazer_root' }]
    });

    tree.addNode({
      id: 'stargazer_farewell',
      speaker: 'Astraea the Star Gazer',
      text: 'Walk in starlight.',
      responses: []
    });

    return tree;
  }
}
