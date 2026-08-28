/**
 * MyceliumShamanAgaricDialogue.ts & TruffleHunterBarnabyDialogue.ts
 * Mycelium Shaman Agaric and Master Truffle Hunter Barnaby Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class MyceliumShamanAgaricDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('agaric_shaman_root');

    tree.addNode({
      id: 'agaric_shaman_root',
      speaker: 'Shaman Agaric, Voice of the Mycelium',
      text: 'Place your hand against the glowing hyphae web... Feel the bioelectric pulses carrying thoughts across five hundred miles of subterranean caverns.',
      responses: [
        { text: 'How do you communicate with the Mycelium Network?', nextNodeId: 'agaric_mycelium_commune' },
        { text: 'Teach me the Spore Cloud Pacification song.', nextNodeId: 'agaric_spore_song_teach' },
        { text: 'May the spores glow bright, Agaric.', nextNodeId: 'agaric_farewell' }
      ]
    });

    tree.addNode({
      id: 'agaric_mycelium_commune',
      speaker: 'Shaman Agaric, Voice of the Mycelium',
      text: 'Inhale the phosphor-violet spore dust under the giant cap. Your neural pathways synchronize directly with the root fungal consciousness.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'agaric_shaman_root' }]
    });

    tree.addNode({
      id: 'agaric_spore_song_teach',
      speaker: 'Shaman Agaric, Voice of the Mycelium',
      text: 'Hum at the resonant frequency of wet subterranean limestone. Calms all agitated fungal crawler beasts within 40 meters.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'agaric_shaman_root' }]
    });

    tree.addNode({
      id: 'agaric_farewell',
      speaker: 'Shaman Agaric, Voice of the Mycelium',
      text: 'All life returns to the soil.',
      responses: []
    });

    return tree;
  }
}

export class TruffleHunterBarnabyDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('truffle_barnaby_root');

    tree.addNode({
      id: 'truffle_barnaby_root',
      speaker: 'Barnaby the Truffle Hunter',
      text: '[SNIFF... SNIFF] My hound Bramble has picked up the rich earthy scent of Imperial Black Truffles buried under the oak roots!',
      responses: [
        { text: 'How do you locate rare subterranean truffles?', nextNodeId: 'barnaby_truffle_hunting' },
        { text: 'Sell me your Lantern of the Ghost Hyphae.', nextNodeId: 'barnaby_lantern_buy' },
        { text: 'Good hunting, Barnaby.', nextNodeId: 'barnaby_farewell' }
      ]
    });

    tree.addNode({
      id: 'barnaby_truffle_hunting',
      speaker: 'Barnaby the Truffle Hunter',
      text: 'Look for truffle flies hovering over moist loam soil near beech roots. Dig carefully with a wooden trowel so as not to bruise the outer peridium skin.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'truffle_barnaby_root' }]
    });

    tree.addNode({
      id: 'barnaby_lantern_buy',
      speaker: 'Barnaby the Truffle Hunter',
      text: 'Filled with living bioluminescent cyan fungal cultures. Never needs oil and illuminates hidden underground resource nodes within 30 meters. 2200 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'truffle_barnaby_root' }]
    });

    tree.addNode({
      id: 'barnaby_farewell',
      speaker: 'Barnaby the Truffle Hunter',
      text: 'Keep your nose to the wind!',
      responses: []
    });

    return tree;
  }
}
