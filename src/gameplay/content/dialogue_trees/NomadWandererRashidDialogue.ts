/**
 * NomadWandererRashidDialogue.ts & SandScavengerZuleikaDialogue.ts
 * Desert Nomad Rashid and Sand Scavenger Zuleika Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class NomadWandererRashidDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('rashid_nomad_root');

    tree.addNode({
      id: 'rashid_nomad_root',
      speaker: 'Rashid the Desert Wanderer',
      text: '[SWISH... SAND] The desert wind erases all footsteps in an hour. Never trust the shimmering mirage lakes, traveler, for they lead only to quicksand.',
      responses: [
        { text: 'How do you detect hidden quicksand sinkholes?', nextNodeId: 'rashid_quicksand_detect' },
        { text: 'Teach me the Desert Dune Traversal technique.', nextNodeId: 'rashid_dune_teach' },
        { text: 'May the cool night find you, Rashid.', nextNodeId: 'rashid_farewell' }
      ]
    });

    tree.addNode({
      id: 'rashid_quicksand_detect',
      speaker: 'Rashid the Desert Wanderer',
      text: 'Throw a heavy quartz stone ahead onto moist sand. If the surface ripples with liquefaction waves, walk around the perimeter immediately.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'rashid_nomad_root' }]
    });

    tree.addNode({
      id: 'rashid_dune_teach',
      speaker: 'Rashid the Desert Wanderer',
      text: 'Walk along the windward slope of the barchan dune at twenty degrees. Never climb the thirty-four-degree slip face, or the crest will avalanche beneath your boots.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'rashid_nomad_root' }]
    });

    tree.addNode({
      id: 'rashid_farewell',
      speaker: 'Rashid the Desert Wanderer',
      text: 'May your water skin never run dry.',
      responses: []
    });

    return tree;
  }
}

export class SandScavengerZuleikaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('zuleika_scavenger_root');

    tree.addNode({
      id: 'zuleika_scavenger_root',
      speaker: 'Zuleika the Fulgurite Glass Scavenger',
      text: 'Whenever lightning strikes the sand dunes, nature fuses silica grains into hollow fulgurite glass tubes of purest petrified lightning!',
      responses: [
        { text: 'How do you extract fulgurite glass without breaking it?', nextNodeId: 'zuleika_fulgurite_extract' },
        { text: 'Sell me your Scimitar of the Sun Mirage.', nextNodeId: 'zuleika_scimitar_buy' },
        { text: 'Good scavenging, Zuleika.', nextNodeId: 'zuleika_farewell' }
      ]
    });

    tree.addNode({
      id: 'zuleika_fulgurite_extract',
      speaker: 'Zuleika the Fulgurite Glass Scavenger',
      text: 'Excavate the sand gently with camel hair brushes. Anneal the fragile glass tube in a solar reflector forge to relieve internal thermal stress.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'zuleika_scavenger_root' }]
    });

    tree.addNode({
      id: 'zuleika_scimitar_buy',
      speaker: 'Zuleika the Fulgurite Glass Scavenger',
      text: 'A razor-sharp blade of forged fulgurite glass. Attacks create optical sand mirages that confuse opponents, granting a 35% dodge chance. 2900 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'zuleika_scavenger_root' }]
    });

    tree.addNode({
      id: 'zuleika_farewell',
      speaker: 'Zuleika the Fulgurite Glass Scavenger',
      text: 'The sun reveals all buried treasures.',
      responses: []
    });

    return tree;
  }
}
