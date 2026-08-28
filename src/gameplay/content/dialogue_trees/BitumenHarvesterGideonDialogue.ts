/**
 * BitumenHarvesterGideonDialogue.ts & PyrotechnicianIgnaciaDialogue.ts
 * Master Pitch Harvester Gideon and Royal Pyrotechnician Ignacia Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class BitumenHarvesterGideonDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('gideon_tar_root');

    tree.addNode({
      id: 'gideon_tar_root',
      speaker: 'Gideon, Master of the Bitumen Pits',
      text: '[GLUG... BUBBLE] Watch your footing! One step onto that semi-solid asphalt crust and you will be slowly pulled down into the subterranean pitch lakes.',
      responses: [
        { text: 'How do you extract thick asphalt without getting stuck?', nextNodeId: 'gideon_asphalt_extract_teach' },
        { text: 'Teach me how to caulk naval ship hulls with pitch.', nextNodeId: 'gideon_caulking_teach' },
        { text: 'Keep the cauldrons boiling, Gideon.', nextNodeId: 'gideon_farewell' }
      ]
    });

    tree.addNode({
      id: 'gideon_asphalt_extract_teach',
      speaker: 'Gideon, Master of the Bitumen Pits',
      text: 'Use heated iron skimmers. The thermal conduction liquefies the boundary layer, allowing clean scooping of high-grade raw pitch.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'gideon_tar_root' }]
    });

    tree.addNode({
      id: 'gideon_caulking_teach',
      speaker: 'Gideon, Master of the Bitumen Pits',
      text: 'Mix boiled pine rosin and pitch with shredded hemp fibers. Drives into plank seams to create a 100% watertight flexible seal resistant to sea rot.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'gideon_tar_root' }]
    });

    tree.addNode({
      id: 'gideon_farewell',
      speaker: 'Gideon, Master of the Bitumen Pits',
      text: 'The earth provides black gold.',
      responses: []
    });

    return tree;
  }
}

export class PyrotechnicianIgnaciaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('ignacia_pyro_root');

    tree.addNode({
      id: 'ignacia_pyro_root',
      speaker: 'Ignacia, Royal Pyrotechnician of the High Crown',
      text: 'Careful around those glass retorts! That is double-distilled petroleum naphtha—it burns even on top of seawater and cannot be quenched by ordinary rain!',
      responses: [
        { text: 'How do you formulate inextinguishable Greek Fire?', nextNodeId: 'ignacia_greek_fire_teach' },
        { text: 'Sell me your Flask of Eternal Greek Fire.', nextNodeId: 'ignacia_flask_buy' },
        { text: 'Handle the combustibles safely, Ignacia.', nextNodeId: 'ignacia_farewell' }
      ]
    });

    tree.addNode({
      id: 'ignacia_greek_fire_teach',
      speaker: 'Ignacia, Royal Pyrotechnician of the High Crown',
      text: 'Distill light hydrocarbon fractions and blend with quicklime and sulfur. When thrown, moisture in the air triggers immediate spontaneous ignition.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ignacia_pyro_root' }]
    });

    tree.addNode({
      id: 'ignacia_flask_buy',
      speaker: 'Ignacia, Royal Pyrotechnician of the High Crown',
      text: 'Creates a lasting 12-meter burning naphtha lake dealing 90 fire damage per second for 10 seconds. Cannot be dispelled. 2800 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ignacia_pyro_root' }]
    });

    tree.addNode({
      id: 'ignacia_farewell',
      speaker: 'Ignacia, Royal Pyrotechnician of the High Crown',
      text: 'Flame illuminates all truth.',
      responses: []
    });

    return tree;
  }
}
