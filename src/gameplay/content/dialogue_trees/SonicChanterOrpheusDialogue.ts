/**
 * SonicChanterOrpheusDialogue.ts & LuthierAriaDialogue.ts
 * Master Sonic Chanter Orpheus and Royal Luthier Aria Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class SonicChanterOrpheusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('orpheus_sonic_root');

    tree.addNode({
      id: 'orpheus_sonic_root',
      speaker: 'Orpheus, Master of Harmonic Resonance',
      text: '[HUMMM... TONE] Listen to the canyon walls singing in sympathetic vibration! Every living organism and crystal matrix possesses an intrinsic natural resonant frequency.',
      responses: [
        { text: 'How do you shatter solid armor using acoustic resonance?', nextNodeId: 'orpheus_armor_shatter_teach' },
        { text: 'Teach me the Acoustic Levitation chord.', nextNodeId: 'orpheus_levitation_chord_teach' },
        { text: 'Keep singing, Orpheus.', nextNodeId: 'orpheus_farewell' }
      ]
    });

    tree.addNode({
      id: 'orpheus_armor_shatter_teach',
      speaker: 'Orpheus, Master of Harmonic Resonance',
      text: 'Match your vocal pitch to the enemy\'s armor lattice frequency. Maintain the tone for three seconds to build standing wave amplitude until the plate fractures into dust.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'orpheus_sonic_root' }]
    });

    tree.addNode({
      id: 'orpheus_levitation_chord_teach',
      speaker: 'Orpheus, Master of Harmonic Resonance',
      text: 'Sound two ultrasonic standing waves at 40 kilohertz. The pressure nodes create acoustic trap wells that float small objects and players into the air.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'orpheus_sonic_root' }]
    });

    tree.addNode({
      id: 'orpheus_farewell',
      speaker: 'Orpheus, Master of Harmonic Resonance',
      text: 'All creation is a song.',
      responses: []
    });

    return tree;
  }
}

export class LuthierAriaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('aria_luthier_root');

    tree.addNode({
      id: 'aria_luthier_root',
      speaker: 'Aria, Royal Luthier of the Court',
      text: 'Tap the carved spruce soundboard with your knuckle... Can you hear the rich sustain? Only slow-growth alpine wood can produce notes that resonate across battlefields.',
      responses: [
        { text: 'How do you tune a wooden soundboard to pitch?', nextNodeId: 'aria_tap_tune_teach' },
        { text: 'Sell me your Lyre of the Siren\'s Call.', nextNodeId: 'aria_lyre_buy' },
        { text: 'Craft beautiful music, Aria.', nextNodeId: 'aria_farewell' }
      ]
    });

    tree.addNode({
      id: 'aria_tap_tune_teach',
      speaker: 'Aria, Royal Luthier of the Court',
      text: 'Scrape the interior soundboard recurve with a curved cabinet scraper until the Chladni sand pattern forms a perfect nodal ring at 440 Hz.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aria_luthier_root' }]
    });

    tree.addNode({
      id: 'aria_lyre_buy',
      speaker: 'Aria, Royal Luthier of the Court',
      text: 'Strung with silver-wound dragon gut strings. Playing harmonic melodies charms nearby enemies and increases party movement speed by 30%. 2700 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aria_luthier_root' }]
    });

    tree.addNode({
      id: 'aria_farewell',
      speaker: 'Aria, Royal Luthier of the Court',
      text: 'May your heart stay in tune.',
      responses: []
    });

    return tree;
  }
}
