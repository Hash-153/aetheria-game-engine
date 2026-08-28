/**
 * CelestialSagePtolemyDialogue.ts & StarSmithCassiopeiaDialogue.ts
 * Grand Astrolabe Master Ptolemy and Celestial Star-Smith Cassiopeia Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class CelestialSagePtolemyDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('ptolemy_root');

    tree.addNode({
      id: 'ptolemy_root',
      speaker: 'Sage Ptolemy, Keeper of the Grand Orrery',
      text: 'Behold the mathematical majesty of the cosmos! Six concentric brass gears turn the wandering spheres in harmonic celestial ratios.',
      responses: [
        { text: 'When is the next Grand Planetary Conjunction?', nextNodeId: 'ptolemy_conjunction_timing' },
        { text: 'How do you focus solar light through the central Sunfire sphere?', nextNodeId: 'ptolemy_sunfire_focus' },
        { text: 'May the spheres turn in harmony, Ptolemy.', nextNodeId: 'ptolemy_farewell' }
      ]
    });

    tree.addNode({
      id: 'ptolemy_conjunction_timing',
      speaker: 'Sage Ptolemy, Keeper of the Grand Orrery',
      text: 'In precisely forty-two days, all six planets align in the House of the Astral Dragon. Magical Ley-lines will surge with triple power!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ptolemy_root' }]
    });

    tree.addNode({
      id: 'ptolemy_sunfire_focus',
      speaker: 'Sage Ptolemy, Keeper of the Grand Orrery',
      text: 'Rotate the equatorial ring until the midday sunbeam strikes the ruby prism. It charges all solar batteries instantaneously.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ptolemy_root' }]
    });

    tree.addNode({
      id: 'ptolemy_farewell',
      speaker: 'Sage Ptolemy, Keeper of the Grand Orrery',
      text: 'Look always to the stars.',
      responses: []
    });

    return tree;
  }
}

export class StarSmithCassiopeiaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('cassiopeia_root');

    tree.addNode({
      id: 'cassiopeia_root',
      speaker: 'Cassiopeia the Star-Smith',
      text: 'Hear that metallic chime? That is the sound of meteoritic star-iron cooling under astral quench water. Seeking cosmic jewelry?',
      responses: [
        { text: 'How do you forge fallen star fragments?', nextNodeId: 'cassiopeia_star_forge_secrets' },
        { text: 'Sell me your Crown of the Solstice Titan.', nextNodeId: 'cassiopeia_crown_buy' },
        { text: 'Keep the stellar forge glowing, Cassiopeia.', nextNodeId: 'cassiopeia_farewell' }
      ]
    });

    tree.addNode({
      id: 'cassiopeia_star_forge_secrets',
      speaker: 'Cassiopeia the Star-Smith',
      text: 'Fallen starlight requires no charcoal; it burns with its own stellar nuclear fire. Shape it only when it glows pure blinding white.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'cassiopeia_root' }]
    });

    tree.addNode({
      id: 'cassiopeia_crown_buy',
      speaker: 'Cassiopeia the Star-Smith',
      text: 'Forged from a meteorite that fell during the last solar eclipse. Increases spell casting haste by 25%. 1200 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'cassiopeia_root' }]
    });

    tree.addNode({
      id: 'cassiopeia_farewell',
      speaker: 'Cassiopeia the Star-Smith',
      text: 'May your armor shine like the constellations.',
      responses: []
    });

    return tree;
  }
}
