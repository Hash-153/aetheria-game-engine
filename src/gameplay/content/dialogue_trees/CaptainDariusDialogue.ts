/**
 * CaptainDariusDialogue.ts & ShadowBrokerDialogue.ts
 * Military Siege Defense Banter and Underground Black Market Intel Brokers.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class CaptainDariusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('darius_root');

    tree.addNode({
      id: 'darius_root',
      speaker: 'Captain Darius of the Vanguard',
      text: 'Stand at attention! The outer walls are holding for now, but scout reports warn of demonic reinforcements gathering in the crags.',
      responses: [
        { text: 'How can I assist the Vanguard garrison?', nextNodeId: 'darius_assignments' },
        { text: 'What is the condition of our siege ballistas?', nextNodeId: 'darius_artillery_status' },
        { text: 'Carry on, Captain.', nextNodeId: 'darius_farewell' }
      ]
    });

    tree.addNode({
      id: 'darius_assignments',
      speaker: 'Captain Darius of the Vanguard',
      text: 'Head to the northern barricade and eliminate the siege ogres before they breach the iron portcullis.',
      responses: [{ text: 'On my way.', nextNodeId: 'darius_farewell' }]
    });

    tree.addNode({
      id: 'darius_artillery_status',
      speaker: 'Captain Darius of the Vanguard',
      text: 'Torvin reinforced the ballista gears with mithril teeth. They can punch clean through dragon hide at 300 paces.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'darius_root' }]
    });

    tree.addNode({
      id: 'darius_farewell',
      speaker: 'Captain Darius of the Vanguard',
      text: 'For the honor of Valen! Dismissed!',
      responses: []
    });

    return tree;
  }
}

export class ShadowBrokerDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('broker_root');

    tree.addNode({
      id: 'broker_root',
      speaker: 'The Shadow Broker',
      text: 'Whispers in the dark cost coin, friend. What piece of forgotten knowledge do you seek?',
      responses: [
        { text: 'What is the weakness of Azgoth the Worldburner?', nextNodeId: 'broker_azgoth_secret' },
        { text: 'Where is the hidden passage into the Void Rift?', nextNodeId: 'broker_void_secret' },
        { text: 'Never mind.', nextNodeId: 'broker_farewell' }
      ]
    });

    tree.addNode({
      id: 'broker_azgoth_secret',
      speaker: 'The Shadow Broker',
      text: 'Azgoth draws continuous thermal regeneration from the 3 molten crucibles in his chamber. Quench them first with frost vials, or your blades will barely scratch him.',
      responses: [{ text: 'Valuable intel. Thank you.', nextNodeId: 'broker_root' }]
    });

    tree.addNode({
      id: 'broker_void_secret',
      speaker: 'The Shadow Broker',
      text: 'Behind the weeping waterfall in the Gloom Mire lies a submerged dimensional fissure. Dive with a water-breathing charm.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'broker_root' }]
    });

    tree.addNode({
      id: 'broker_farewell',
      speaker: 'The Shadow Broker',
      text: 'Remember... we never spoke.',
      responses: []
    });

    return tree;
  }
}
