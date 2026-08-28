/**
 * TritonKingOceanusDialogue.ts & SeaWitchMorganaDialogue.ts
 * Sunken Atlantean Emperor Oceanus and Abyssal Sea Witch Morgana Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class TritonKingOceanusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('oceanus_root');

    tree.addNode({
      id: 'oceanus_root',
      speaker: 'Emperor Oceanus of Atlantis',
      text: 'Ten thousand years have passed beneath the ocean waves since the Great Deluge. Why do surface mortals enter our sunken coral realm?',
      responses: [
        { text: 'We seek to restore the ancient continental seals.', nextNodeId: 'oceanus_continent_seals' },
        { text: 'Grant us passage through the oceanic vortex conduits.', nextNodeId: 'oceanus_vortex_passage' },
        { text: 'Peace be with your empire, Emperor.', nextNodeId: 'oceanus_farewell' }
      ]
    });

    tree.addNode({
      id: 'oceanus_continent_seals',
      speaker: 'Emperor Oceanus of Atlantis',
      text: 'Place the Oceanic Heart Stone onto the altar of Poseidon. The rising waters will recede, revealing forgotten archipelagos.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'oceanus_root' }]
    });

    tree.addNode({
      id: 'oceanus_vortex_passage',
      speaker: 'Emperor Oceanus of Atlantis',
      text: 'Take the Royal Triton Seal. The swirling vortex currents shall carry you swiftly across the seabed without harm.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'oceanus_root' }]
    });

    tree.addNode({
      id: 'oceanus_farewell',
      speaker: 'Emperor Oceanus of Atlantis',
      text: 'May the ocean depths cradle your journey.',
      responses: []
    });

    return tree;
  }
}

export class SeaWitchMorganaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('morgana_root');

    tree.addNode({
      id: 'morgana_root',
      speaker: 'Morgana the Abyssal Sea Witch',
      text: 'Ehehehe! Flesh and bone swimming in the dark abyss... Do you wish to bargain with the tides, mortal?',
      responses: [
        { text: 'Teach me the Curse of the Abyssal Whirlpool.', nextNodeId: 'morgana_curse_teach' },
        { text: 'Sell me your bioluminescent potion of deep-sea vision.', nextNodeId: 'morgana_potion_buy' },
        { text: 'I leave you to the abyss, witch.', nextNodeId: 'morgana_farewell' }
      ]
    });

    tree.addNode({
      id: 'morgana_curse_teach',
      speaker: 'Morgana the Abyssal Sea Witch',
      text: 'Bring me 3 scales from a Great Leviathan and a jar of black abyssal silt. The spell summons a crushing vortex that drowns all nearby foes.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'morgana_root' }]
    });

    tree.addNode({
      id: 'morgana_potion_buy',
      speaker: 'Morgana the Abyssal Sea Witch',
      text: 'Brewed from glowing jellyfish tentacles. Allows crystal-clear vision in pitch-black abyssal trenches for 1 hour. 80 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'morgana_root' }]
    });

    tree.addNode({
      id: 'morgana_farewell',
      speaker: 'Morgana the Abyssal Sea Witch',
      text: 'Beware what lurks in the deep...',
      responses: []
    });

    return tree;
  }
}
