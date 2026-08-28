/**
 * PharaohOsirisDialogue.ts & DesertNomadKadirDialogue.ts
 * Solar Pharaoh Resurrection and Dune Nomad Desert Caravan Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class PharaohOsirisDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('osiris_root');

    tree.addNode({
      id: 'osiris_root',
      speaker: 'Pharaoh Osiris the Sun King',
      text: 'Mortal traveler... you stand in the presence of the Golden Solar Monarch. Does your heart weigh lighter than the Feather of Truth?',
      responses: [
        { text: 'I offer my deeds in defense of the realm.', nextNodeId: 'osiris_weighing_heart' },
        { text: 'How do I bypass the Tomb Guardian Golems?', nextNodeId: 'osiris_golem_passcode' },
        { text: 'Peace be with your dynasty, Majesty.', nextNodeId: 'osiris_farewell' }
      ]
    });

    tree.addNode({
      id: 'osiris_weighing_heart',
      speaker: 'Pharaoh Osiris the Sun King',
      text: 'The golden scales balance evenly! You are deemed worthy to wield the Scepter of Solar Radiance.',
      responses: [{ text: 'I accept this sacred honor.', nextNodeId: 'osiris_farewell' }]
    });

    tree.addNode({
      id: 'osiris_golem_passcode',
      speaker: 'Pharaoh Osiris the Sun King',
      text: 'Speak the name of the Sun God "RA-HORAKHTY" at the threshold of the obsidian pillars, and the stone sentinels shall bow.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'osiris_root' }]
    });

    tree.addNode({
      id: 'osiris_farewell',
      speaker: 'Pharaoh Osiris the Sun King',
      text: 'May the sun illuminate your eternal path.',
      responses: []
    });

    return tree;
  }
}

export class DesertNomadKadirDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('kadir_root');

    tree.addNode({
      id: 'kadir_root',
      speaker: 'Kadir the Dune Walker',
      text: 'Salam, traveler! The desert sand dunes shift with every hour. Seeking fresh water or camel mount saddles?',
      responses: [
        { text: 'Where is the hidden oasis in the Great Erg?', nextNodeId: 'kadir_oasis_location' },
        { text: 'Sell me your desert sun-cloak.', nextNodeId: 'kadir_cloak_buy' },
        { text: 'Safe travels across the dunes, Kadir.', nextNodeId: 'kadir_farewell' }
      ]
    });

    tree.addNode({
      id: 'kadir_oasis_location',
      speaker: 'Kadir the Dune Walker',
      text: 'Follow the flight path of the silver falcons at sunset. They roost beside the weeping palms where fresh spring water bubbles from the rock.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kadir_root' }]
    });

    tree.addNode({
      id: 'kadir_cloak_buy',
      speaker: 'Kadir the Dune Walker',
      text: 'This woven camel-hair burnoose shields against sunburn and reduces heat exhaustion by 50%. 60 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kadir_root' }]
    });

    tree.addNode({
      id: 'kadir_farewell',
      speaker: 'Kadir the Dune Walker',
      text: 'May your waterskin never run dry.',
      responses: []
    });

    return tree;
  }
}
