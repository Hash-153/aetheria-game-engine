/**
 * ElderDragonIgnisDialogue.ts & DragonTamerVesperaDialogue.ts
 * Primordial Dragon Sovereign Ignis and Master Dragon Tamer Vespera Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ElderDragonIgnisDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('ignis_dragon_root');

    tree.addNode({
      id: 'ignis_dragon_root',
      speaker: 'Ignis, Sovereign of the Blazing Eyrie',
      text: '[GROWL] A two-legged speck approaches my hoard of gold and starlight. Do you seek to burn to ash or forge a Dragonkin Blood Pact?',
      responses: [
        { text: 'I offer the Dragon Heart Ruby for a Blood Pact.', nextNodeId: 'ignis_blood_pact_accept' },
        { text: 'Teach me how to withstand dragonfire breath.', nextNodeId: 'ignis_fire_immunity_lore' },
        { text: 'I step away respectfully, Great Sovereign.', nextNodeId: 'ignis_farewell' }
      ]
    });

    tree.addNode({
      id: 'ignis_blood_pact_accept',
      speaker: 'Ignis, Sovereign of the Blazing Eyrie',
      text: 'The ruby shines with genuine flame! Drink a single drop of my molten blood. You are now Dragonkin—flames heal you rather than harm you.',
      responses: [{ text: 'I accept the Draconic gift.', nextNodeId: 'ignis_farewell' }]
    });

    tree.addNode({
      id: 'ignis_fire_immunity_lore',
      speaker: 'Ignis, Sovereign of the Blazing Eyrie',
      text: 'Bathe armor in volcanic magma flux and scale secretions. True dragonfire melts all normal iron into slag in seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ignis_dragon_root' }]
    });

    tree.addNode({
      id: 'ignis_farewell',
      speaker: 'Ignis, Sovereign of the Blazing Eyrie',
      text: 'Soar with the flame.',
      responses: []
    });

    return tree;
  }
}

export class DragonTamerVesperaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vespera_root');

    tree.addNode({
      id: 'vespera_root',
      speaker: 'Vespera, Sky Wyrm Handler',
      text: 'Steady your stance! Dragons smell fear from leagues away. Looking to bond with a newborn drake mount?',
      responses: [
        { text: 'How do I bond with an infant dragon?', nextNodeId: 'vespera_bonding_guide' },
        { text: 'Sell me your dragon-scale flight reins.', nextNodeId: 'vespera_reins_buy' },
        { text: 'Fair winds to your drakes, Vespera.', nextNodeId: 'vespera_farewell' }
      ]
    });

    tree.addNode({
      id: 'vespera_bonding_guide',
      speaker: 'Vespera, Sky Wyrm Handler',
      text: 'Feed them fresh magma emberfish at sunrise while singing the Ancient Wyrm Lullaby. They will imprint on you for life.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vespera_root' }]
    });

    tree.addNode({
      id: 'vespera_reins_buy',
      speaker: 'Vespera, Sky Wyrm Handler',
      text: 'Forged with fireproof wyrm leather. Prevents losing mount control even during supersonic dive maneuvers. 300 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vespera_root' }]
    });

    tree.addNode({
      id: 'vespera_farewell',
      speaker: 'Vespera, Sky Wyrm Handler',
      text: 'May your wings never tire.',
      responses: []
    });

    return tree;
  }
}
