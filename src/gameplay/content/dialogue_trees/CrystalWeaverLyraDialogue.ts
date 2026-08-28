/**
 * CrystalWeaverLyraDialogue.ts & AbyssalVoidEmissaryDialogue.ts
 * Harmonic Crystal Resonance Magic and Eldritch Cosmic Void Emissary Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class CrystalWeaverLyraDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('lyra_root');

    tree.addNode({
      id: 'lyra_root',
      speaker: 'Lyra the Crystal Weaver',
      text: 'Listen closely... the amethyst caverns are singing in harmony. Do you seek to focus raw mana through faceted quartz prisms?',
      responses: [
        { text: 'How do I tune an Astral Tuning Fork?', nextNodeId: 'lyra_tuning_fork_info' },
        { text: 'Can crystals store excess magical energy?', nextNodeId: 'lyra_mana_batteries' },
        { text: 'May your prisms stay clear, Lyra.', nextNodeId: 'lyra_farewell' }
      ]
    });

    tree.addNode({
      id: 'lyra_tuning_fork_info',
      speaker: 'Lyra the Crystal Weaver',
      text: 'Strike the silver fork against a pure sapphire node. Match its pitch to shatter obstructive crystalline barriers with sound waves.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'lyra_root' }]
    });

    tree.addNode({
      id: 'lyra_mana_batteries',
      speaker: 'Lyra the Crystal Weaver',
      text: 'Flawless quartz crystals can store up to 500 points of excess spell mana, discharging instantaneously when your reserves deplete.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'lyra_root' }]
    });

    tree.addNode({
      id: 'lyra_farewell',
      speaker: 'Lyra the Crystal Weaver',
      text: 'May the light refract favorably upon your path.',
      responses: []
    });

    return tree;
  }
}

export class AbyssalVoidEmissaryDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('emissary_root');

    tree.addNode({
      id: 'emissary_root',
      speaker: 'Xylar, Emissary of the Deep Cosmos',
      text: '...Stars are but fleeting sparks in the infinite calm of the dark. Why do you struggle against the stillness of the void?',
      responses: [
        { text: 'Because life and passion create meaning!', nextNodeId: 'emissary_meaning_reply' },
        { text: 'What lies on the other side of reality?', nextNodeId: 'emissary_cosmos_truth' },
        { text: 'Begone into the abyss, entity.', nextNodeId: 'emissary_farewell' }
      ]
    });

    tree.addNode({
      id: 'emissary_meaning_reply',
      speaker: 'Xylar, Emissary of the Deep Cosmos',
      text: 'A temporary illusion of warmth. When your suns exhaust their nuclear fire, only the silence of the dark remains.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'emissary_root' }]
    });

    tree.addNode({
      id: 'emissary_cosmos_truth',
      speaker: 'Xylar, Emissary of the Deep Cosmos',
      text: 'Countless dead universes floating like dust motes in eternal equilibrium. Those who embrace the void transcend physical decay.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'emissary_root' }]
    });

    tree.addNode({
      id: 'emissary_farewell',
      speaker: 'Xylar, Emissary of the Deep Cosmos',
      text: 'We shall meet again at the end of time.',
      responses: []
    });

    return tree;
  }
}
