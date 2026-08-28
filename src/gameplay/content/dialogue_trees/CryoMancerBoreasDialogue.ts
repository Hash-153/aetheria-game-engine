/**
 * CryoMancerBoreasDialogue.ts & MammothHunterUrokDialogue.ts
 * Arch-Cryomancer Boreas and Mammoth Hunter Urok Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class CryoMancerBoreasDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('boreas_cryomancer_root');

    tree.addNode({
      id: 'boreas_cryomancer_root',
      speaker: 'Arch-Cryomancer Boreas of the Pale Frost',
      text: '[EXHALE... FROST] The temperature in this crevasse hovers near seventy Kelvin. Still your blood, mortal, lest your heart freeze solid.',
      responses: [
        { text: 'How do you sustain life in sub-zero cryostasis?', nextNodeId: 'boreas_cryostasis_teach' },
        { text: 'Teach me the Glacial Ice Barrier sculpting technique.', nextNodeId: 'boreas_ice_barrier_teach' },
        { text: 'May the frost protect you, Boreas.', nextNodeId: 'boreas_farewell' }
      ]
    });

    tree.addNode({
      id: 'boreas_cryostasis_teach',
      speaker: 'Arch-Cryomancer Boreas of the Pale Frost',
      text: 'Infuse your arterial bloodstream with crystallized cryo-mana. It eliminates ice crystal needle nucleation, preserving living tissue indefinitely.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'boreas_cryomancer_root' }]
    });

    tree.addNode({
      id: 'boreas_ice_barrier_teach',
      speaker: 'Arch-Cryomancer Boreas of the Pale Frost',
      text: 'Align the hexagonal crystal lattice of ambient water vapor. Creates a barrier with ten thousand hitpoints that reflects incoming frost projectiles.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'boreas_cryomancer_root' }]
    });

    tree.addNode({
      id: 'boreas_farewell',
      speaker: 'Arch-Cryomancer Boreas of the Pale Frost',
      text: 'Winter is eternal.',
      responses: []
    });

    return tree;
  }
}

export class MammothHunterUrokDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('urok_hunter_root');

    tree.addNode({
      id: 'urok_hunter_root',
      speaker: 'Urok the Mammoth Bone Hunter',
      text: 'Look at this six-foot fossil tusk extracted from the blue glacier ice! Dense, unweathered, and ideal for carving frost hunting bows.',
      responses: [
        { text: 'How do you extract fossil ivory without splitting?', nextNodeId: 'urok_ivory_extraction' },
        { text: 'Sell me your Bow of the Glacial Hunter.', nextNodeId: 'urok_bow_buy' },
        { text: 'Safe travels through the snow, Urok.', nextNodeId: 'urok_farewell' }
      ]
    });

    tree.addNode({
      id: 'urok_ivory_extraction',
      speaker: 'Urok the Mammoth Bone Hunter',
      text: 'Thaw the surrounding permafrost slowly with warm brine water. Never chisel cold ivory directly, or thermal shock will shatter the concentric grain rings.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'urok_hunter_root' }]
    });

    tree.addNode({
      id: 'urok_bow_buy',
      speaker: 'Urok the Mammoth Bone Hunter',
      text: 'Carved from ancient mammoth ivory with sinew backing. Arrows fired inflict a 50% movement slow and deal 120 frost damage. 3200 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'urok_hunter_root' }]
    });

    tree.addNode({
      id: 'urok_farewell',
      speaker: 'Urok the Mammoth Bone Hunter',
      text: 'Follow the tracks in the snow.',
      responses: []
    });

    return tree;
  }
}
