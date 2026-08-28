/**
 * GrandHorologistAethelgardDialogue.ts & ChronoAlchemistKaelenDialogue.ts
 * Master Horologist Aethelgard and Chrono-Alchemist Kaelen Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class GrandHorologistAethelgardDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('aethelgard_horology_root');

    tree.addNode({
      id: 'aethelgard_horology_root',
      speaker: 'Grand Horologist Aethelgard, Master of the Great Escapement',
      text: '[TICK... TOCK] Every beat of this brass escapement marks one second across twenty-four realm dimensions. Precision is the soul of order.',
      responses: [
        { text: 'How do you prevent temporal paradox collapses?', nextNodeId: 'aethelgard_paradox_prevention' },
        { text: 'Teach me the Deadbeat Escapement Regulation technique.', nextNodeId: 'aethelgard_escapement_teach' },
        { text: 'May the chronometer tick forever, Aethelgard.', nextNodeId: 'aethelgard_farewell' }
      ]
    });

    tree.addNode({
      id: 'aethelgard_paradox_prevention',
      speaker: 'Grand Horologist Aethelgard, Master of the Great Escapement',
      text: 'Maintain the balance wheel frequency at exactly 28,800 vibrations per hour using synthetic ruby jewel bearings. Never force the retrograde gear backward!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aethelgard_horology_root' }]
    });

    tree.addNode({
      id: 'aethelgard_escapement_teach',
      speaker: 'Grand Horologist Aethelgard, Master of the Great Escapement',
      text: 'Adjust the pallet jewel lock angle to 3.5 degrees. It eliminates tooth drop recoil and ensures perfectly isochronous oscillations.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aethelgard_horology_root' }]
    });

    tree.addNode({
      id: 'aethelgard_farewell',
      speaker: 'Grand Horologist Aethelgard, Master of the Great Escapement',
      text: 'Time waits for no mortal.',
      responses: []
    });

    return tree;
  }
}

export class ChronoAlchemistKaelenDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('kaelen_chrono_root');

    tree.addNode({
      id: 'kaelen_chrono_root',
      speaker: 'Kaelen, Chrono-Alchemist of the Sands',
      text: 'Look at the glowing golden sand inside this glass bulb... That is not mineral quartz; that is crystallized temporal inertia!',
      responses: [
        { text: 'Teach me how to crystallize Temporal Quicksilver.', nextNodeId: 'kaelen_quicksilver_teach' },
        { text: 'Sell me your Hourglass of the Epoch Titan.', nextNodeId: 'kaelen_hourglass_buy' },
        { text: 'Control time wisely, Kaelen.', nextNodeId: 'kaelen_farewell' }
      ]
    });

    tree.addNode({
      id: 'kaelen_quicksilver_teach',
      speaker: 'Kaelen, Chrono-Alchemist of the Sands',
      text: 'Distill liquid quicksilver in a vacuum retort while oscillating a quartz tuning fork at 440 Hz. Forms solid gold temporal sand grains.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kaelen_chrono_root' }]
    });

    tree.addNode({
      id: 'kaelen_hourglass_buy',
      speaker: 'Kaelen, Chrono-Alchemist of the Sands',
      text: 'Invert the hourglass to create a localized time-dilation sphere, slowing all enemy movement and projectiles by 75% for 8 seconds. 3000 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kaelen_chrono_root' }]
    });

    tree.addNode({
      id: 'kaelen_farewell',
      speaker: 'Kaelen, Chrono-Alchemist of the Sands',
      text: 'Every grain of sand is a heartbeat.',
      responses: []
    });

    return tree;
  }
}
