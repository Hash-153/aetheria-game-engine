/**
 * FrostGiantKingYmirDialogue.ts & ShamanKallikDialogue.ts
 * Frost Giant Sovereign Ymir and Arctic Shaman Kallik Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class FrostGiantKingYmirDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('ymir_giant_root');

    tree.addNode({
      id: 'ymir_giant_root',
      speaker: 'King Ymir, Sovereign of the Everfrost',
      text: '[BOOM] The permafrost trembles! Little warm-blood, do you dare walk upon the sacred blue ice of the ancients?',
      responses: [
        { text: 'I bring the Glacial Shard to forge a Frost Greataxe.', nextNodeId: 'ymir_frost_axe_forge' },
        { text: 'How do you endure the eternal sub-zero cold?', nextNodeId: 'ymir_cold_endurance_lore' },
        { text: 'I retreat from the blizzard, King Ymir.', nextNodeId: 'ymir_farewell' }
      ]
    });

    tree.addNode({
      id: 'ymir_frost_axe_forge',
      speaker: 'King Ymir, Sovereign of the Everfrost',
      text: 'Place the shard upon the frozen anvil. Strike it with glacial wrath! The axe shall freeze the blood of all foes in their veins.',
      responses: [{ text: 'I shall wield it with honor.', nextNodeId: 'ymir_farewell' }]
    });

    tree.addNode({
      id: 'ymir_cold_endurance_lore',
      speaker: 'King Ymir, Sovereign of the Everfrost',
      text: 'Ice is in our marrow. The cold does not bite those whose hearts are forged of blue glacier crystal.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ymir_giant_root' }]
    });

    tree.addNode({
      id: 'ymir_farewell',
      speaker: 'King Ymir, Sovereign of the Everfrost',
      text: 'May the rime preserve your strength.',
      responses: []
    });

    return tree;
  }
}

export class ShamanKallikDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('kallik_root');

    tree.addNode({
      id: 'kallik_root',
      speaker: 'Shaman Kallik of the Snow Raven Clan',
      text: 'The northern blizzard howls through the pine needles. Are you seeking the protection of the spirit totems?',
      responses: [
        { text: 'How do I survive a whiteout blizzard?', nextNodeId: 'kallik_blizzard_survival' },
        { text: 'Sell me your arctic whale-fat tallow salve.', nextNodeId: 'kallik_salve_buy' },
        { text: 'May the raven spirits guide you, Kallik.', nextNodeId: 'kallik_farewell' }
      ]
    });

    tree.addNode({
      id: 'kallik_blizzard_survival',
      speaker: 'Shaman Kallik of the Snow Raven Clan',
      text: 'Build an igloo of packed wind-slab snow and light a small seal-oil lamp. Never attempt to travel when the horizon vanishes.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kallik_root' }]
    });

    tree.addNode({
      id: 'kallik_salve_buy',
      speaker: 'Shaman Kallik of the Snow Raven Clan',
      text: 'Rub this salve onto exposed skin. It prevents frostbite and provides +30 Cold Resistance for 2 hours. 40 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kallik_root' }]
    });

    tree.addNode({
      id: 'kallik_farewell',
      speaker: 'Shaman Kallik of the Snow Raven Clan',
      text: 'Keep the fire burning within.',
      responses: []
    });

    return tree;
  }
}
