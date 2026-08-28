/**
 * SirenMatronLoreleiDialogue.ts & DeepTrenchNavigatorKaelDialogue.ts
 * Siren Matron Lorelei and Merfolk Trench Navigator Kael Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class SirenMatronLoreleiDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('lorelei_root');

    tree.addNode({
      id: 'lorelei_root',
      speaker: 'Lorelei, Matron of the Coral Spires',
      text: 'La-la-laaa... Your heart beats in time with the ocean tide. Why do you resist the sweet melody of the deep?',
      responses: [
        { text: 'Teach me the Siren Song of Calming Waters.', nextNodeId: 'lorelei_song_teach' },
        { text: 'Sell me your Abalone Nacre Inlay Charm.', nextNodeId: 'lorelei_charm_buy' },
        { text: 'I keep my mind shielded, Siren.', nextNodeId: 'lorelei_farewell' }
      ]
    });

    tree.addNode({
      id: 'lorelei_song_teach',
      speaker: 'Lorelei, Matron of the Coral Spires',
      text: 'Sing in the harmonic resonance of saltwater (1500 m/s). It pacifies all frenzied sharks and giant sea crabs for 45 seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'lorelei_root' }]
    });

    tree.addNode({
      id: 'lorelei_charm_buy',
      speaker: 'Lorelei, Matron of the Coral Spires',
      text: 'Carved from glowing abalone shell. Increases underwater swim velocity by 45% and grants water-breathing. 250 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'lorelei_root' }]
    });

    tree.addNode({
      id: 'lorelei_farewell',
      speaker: 'Lorelei, Matron of the Coral Spires',
      text: 'Listen always for the song in the waves.',
      responses: []
    });

    return tree;
  }
}

export class DeepTrenchNavigatorKaelDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('kael_merfolk_root');

    tree.addNode({
      id: 'kael_merfolk_root',
      speaker: 'Kael, Scout of the Abyssal Current',
      text: 'Watch the thermal vents to the north! A colossal Abyssal Kraken was sighted swimming through the coral trench.',
      responses: [
        { text: 'How do you track the Kraken in the dark?', nextNodeId: 'kael_kraken_tracking' },
        { text: 'Where is the entrance to the Sunken Pearl Vault?', nextNodeId: 'kael_pearl_vault_info' },
        { text: 'Swim with swift fins, Kael.', nextNodeId: 'kael_farewell' }
      ]
    });

    tree.addNode({
      id: 'kael_kraken_tracking',
      speaker: 'Kael, Scout of the Abyssal Current',
      text: 'Look for glowing bioluminescent trails left by disturbed siphonophores and listen for deep subsonic clicks on your hydrophone.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kael_merfolk_root' }]
    });

    tree.addNode({
      id: 'kael_pearl_vault_info',
      speaker: 'Kael, Scout of the Abyssal Current',
      text: 'Past the brain-coral labyrinth, inside the shell of the Giant Clam Monarch. Insert three Black Pearls to unseal the entrance.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'kael_merfolk_root' }]
    });

    tree.addNode({
      id: 'kael_farewell',
      speaker: 'Kael, Scout of the Abyssal Current',
      text: 'May the currents carry you swift and true.',
      responses: []
    });

    return tree;
  }
}
