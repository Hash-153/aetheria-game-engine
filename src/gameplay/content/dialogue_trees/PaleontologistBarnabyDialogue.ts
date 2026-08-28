/**
 * PaleontologistBarnabyDialogue.ts & BoneDustShamanTorgDialogue.ts
 * Professor Barnaby the Paleontologist and Wasteland Bone Dust Shaman Torg Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class PaleontologistBarnabyDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('barnaby_paleo_root');

    tree.addNode({
      id: 'barnaby_paleo_root',
      speaker: 'Professor Barnaby of the Royal Geological Society',
      text: 'Great Scott! Look at the lateral zygomatic arch on this fossilized skull! This dragon walked the earth sixty million years ago!',
      responses: [
        { text: 'How do you date the geological strata layers?', nextNodeId: 'barnaby_strata_dating' },
        { text: 'Can this fossilized dragon skeleton be reassembled?', nextNodeId: 'barnaby_reassembly_guide' },
        { text: 'Happy excavating, Professor.', nextNodeId: 'barnaby_farewell' }
      ]
    });

    tree.addNode({
      id: 'barnaby_strata_dating',
      speaker: 'Professor Barnaby of the Royal Geological Society',
      text: 'Examine the volcanic ash and fossilized ammonite index layers. Deeper red shale indicates the pre-calamity Titan Era.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'barnaby_paleo_root' }]
    });

    tree.addNode({
      id: 'barnaby_reassembly_guide',
      speaker: 'Professor Barnaby of the Royal Geological Society',
      text: 'Carefully excavate all 206 bone fragments using soft horsehair brushes, cast them in plaster, and mount them on a reinforced steel armature.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'barnaby_paleo_root' }]
    });

    tree.addNode({
      id: 'barnaby_farewell',
      speaker: 'Professor Barnaby of the Royal Geological Society',
      text: 'History is written in the stone beneath our feet.',
      responses: []
    });

    return tree;
  }
}

export class BoneDustShamanTorgDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('torg_shaman_root');

    tree.addNode({
      id: 'torg_shaman_root',
      speaker: 'Torg the Bone Dust Shaman',
      text: '[COUGH] The chalky dust of ancient wings fills the wind... Inhale the powder of the dragons and witness the memories of the sky.',
      responses: [
        { text: 'Teach me the Dragon Sense clairvoyance ritual.', nextNodeId: 'torg_dragon_sense_teach' },
        { text: 'Sell me your vial of Petrified Amber Sap.', nextNodeId: 'torg_amber_buy' },
        { text: 'May your visions be clear, Torg.', nextNodeId: 'torg_farewell' }
      ]
    });

    tree.addNode({
      id: 'torg_dragon_sense_teach',
      speaker: 'Torg the Bone Dust Shaman',
      text: 'Burn fossilized horn shavings over an ember. You gain thermal night-vision and can track hidden mineral veins through 20 meters of solid rock.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'torg_shaman_root' }]
    });

    tree.addNode({
      id: 'torg_amber_buy',
      speaker: 'Torg the Bone Dust Shaman',
      text: 'Hardened tree resin with a preserved prehistoric fire-beetle trapped inside. Increases fire resistance by 40%. 90 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'torg_shaman_root' }]
    });

    tree.addNode({
      id: 'torg_farewell',
      speaker: 'Torg the Bone Dust Shaman',
      text: 'The bones remember what the flesh forgot.',
      responses: []
    });

    return tree;
  }
}
