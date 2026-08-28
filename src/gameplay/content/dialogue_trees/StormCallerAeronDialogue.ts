/**
 * StormCallerAeronDialogue.ts & BlightDruidSylasDialogue.ts
 * Shamanic Weather Totem Attunement and Corrupted Grove Druidic Rites.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class StormCallerAeronDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('aeron_root');

    tree.addNode({
      id: 'aeron_root',
      speaker: 'High Shaman Aeron Stormcaller',
      text: 'The wind spirits rage across the cliffs! Do you seek to channel the raw electrical fury of the storm clouds?',
      responses: [
        { text: 'How do I attune the Lightning Totem?', nextNodeId: 'aeron_totem_attune' },
        { text: 'Can you call down rain to extinguish the forest fire?', nextNodeId: 'aeron_rain_call' },
        { text: 'May the winds be gentle, Shaman.', nextNodeId: 'aeron_farewell' }
      ]
    });

    tree.addNode({
      id: 'aeron_totem_attune',
      speaker: 'High Shaman Aeron Stormcaller',
      text: 'Place an Astral Topaz upon the storm altar at Thunder Peak during a gale. When lightning strikes the stone, the totem awakens.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aeron_root' }]
    });

    tree.addNode({
      id: 'aeron_rain_call',
      speaker: 'High Shaman Aeron Stormcaller',
      text: 'Sacrifice three Water Essences into the cloud basin, and a torrential downpour will quench the flames across the entire valley.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aeron_root' }]
    });

    tree.addNode({
      id: 'aeron_farewell',
      speaker: 'High Shaman Aeron Stormcaller',
      text: 'Ride the tempest.',
      responses: []
    });

    return tree;
  }
}

export class BlightDruidSylasDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('sylas_root');

    tree.addNode({
      id: 'sylas_root',
      speaker: 'Archdruid Sylas the Blighted',
      text: 'The roots scream... necrotic rot seeps into the World Tree’s heartwood. Have you brought the sacred Sunpetal Dew?',
      responses: [
        { text: 'I have the Sunpetal Dew to cleanse the roots.', nextNodeId: 'sylas_dew_turnin' },
        { text: 'What entity spread this corruption?', nextNodeId: 'sylas_rot_origin' },
        { text: 'Farewell, Sylas.', nextNodeId: 'sylas_farewell' }
      ]
    });

    tree.addNode({
      id: 'sylas_dew_turnin',
      speaker: 'Archdruid Sylas the Blighted',
      text: 'Praise the green mother! Pour it over the central taproot. Watch the bark turn golden again!',
      responses: [{ text: 'Witness the purification.', nextNodeId: 'sylas_farewell' }]
    });

    tree.addNode({
      id: 'sylas_rot_origin',
      speaker: 'Archdruid Sylas the Blighted',
      text: 'A defiler warlock buried an abyssal seed in the sacred grove. Its tendrils strangle the forest’s life force.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'sylas_root' }]
    });

    tree.addNode({
      id: 'sylas_farewell',
      speaker: 'Archdruid Sylas the Blighted',
      text: 'May nature bloom in your footsteps.',
      responses: []
    });

    return tree;
  }
}
