/**
 * SalvageCaptainHawkinsDialogue.ts & SkyAeronautZephyrDialogue.ts
 * Airship Salvage Captain Hawkins and Sky Aeronaut Zephyr Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class SalvageCaptainHawkinsDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('hawkins_root');

    tree.addNode({
      id: 'hawkins_root',
      speaker: 'Captain Hawkins, Dreadnought Salvager',
      text: 'Ahoy down there! Mind the snapping anchor cables! These derelict ironclad zeppelins have been floating in the clouds since the Grand War.',
      responses: [
        { text: 'How do you salvage brass steam boilers at 2,000 meters altitude?', nextNodeId: 'hawkins_boiler_salvage' },
        { text: 'Are there sky pirates lurking among the wrecks?', nextNodeId: 'hawkins_pirate_threat' },
        { text: 'Keep your footing on the catwalks, Captain.', nextNodeId: 'hawkins_farewell' }
      ]
    });

    tree.addNode({
      id: 'hawkins_boiler_salvage',
      speaker: 'Captain Hawkins, Dreadnought Salvager',
      text: 'Rig heavy block-and-tackle winches to a buoyant sky-barge. Disconnect the steam manifold valves and hoist away!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'hawkins_root' }]
    });

    tree.addNode({
      id: 'hawkins_pirate_threat',
      speaker: 'Captain Hawkins, Dreadnought Salvager',
      text: 'Aye, the Crimson Corsairs use the hollow gas envelopes as ambush hideouts. Keep your flare gun loaded.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'hawkins_root' }]
    });

    tree.addNode({
      id: 'hawkins_farewell',
      speaker: 'Captain Hawkins, Dreadnought Salvager',
      text: 'Clear skies and fair winds.',
      responses: []
    });

    return tree;
  }
}

export class SkyAeronautZephyrDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('zephyr_aeronaut_root');

    tree.addNode({
      id: 'zephyr_aeronaut_root',
      speaker: 'Zephyr, Master Aeronaut Engineer',
      text: 'Check your altimeter barometer! Above 1,800 meters, thin air requires wider glider wingspan and high-tension pneumatic flap controls.',
      responses: [
        { text: 'Teach me the Thermal Updraft Ascent technique.', nextNodeId: 'zephyr_updraft_teach' },
        { text: 'Sell me your Wings of the Stratosphere Sovereign.', nextNodeId: 'zephyr_wings_buy' },
        { text: 'May the wind fill your sails, Zephyr.', nextNodeId: 'zephyr_farewell' }
      ]
    });

    tree.addNode({
      id: 'zephyr_updraft_teach',
      speaker: 'Zephyr, Master Aeronaut Engineer',
      text: 'Circle inside rising warm thermal vortexes above volcanic calderas or desert sands to gain +500 meters altitude without burning fuel.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'zephyr_aeronaut_root' }]
    });

    tree.addNode({
      id: 'zephyr_wings_buy',
      speaker: 'Zephyr, Master Aeronaut Engineer',
      text: 'Woven with celestial silk and lightweight balsa ribs. Allows infinite forward gliding with zero altitude loss in strong winds. 1600 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'zephyr_aeronaut_root' }]
    });

    tree.addNode({
      id: 'zephyr_farewell',
      speaker: 'Zephyr, Master Aeronaut Engineer',
      text: 'Keep looking up.',
      responses: []
    });

    return tree;
  }
}
