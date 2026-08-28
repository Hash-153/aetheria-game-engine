/**
 * ApothecaryGrandmasterDialogue.ts & HarborMasterDialogue.ts
 * Grand Alchemist Secret Formulas and Naval Expedition Bookings.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ApothecaryGrandmasterDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('apothecary_root');

    tree.addNode({
      id: 'apothecary_root',
      speaker: 'Grandmaster Alchemist Paracelsus',
      text: 'The transmutation circle is drawn. Do you possess the primal ingredients to synthesize the Elixir of Immortality?',
      responses: [
        { text: 'What is required to craft the Philosopher’s Stone?', nextNodeId: 'apothecary_stone_recipe' },
        { text: 'Can you teach me volatile fire infusions?', nextNodeId: 'apothecary_infusion_info' },
        { text: 'I shall return when prepared.', nextNodeId: 'apothecary_farewell' }
      ]
    });

    tree.addNode({
      id: 'apothecary_stone_recipe',
      speaker: 'Grandmaster Alchemist Paracelsus',
      text: 'Combine 1 Dragon Heartstring, 3 Void Essences, and 100 Flawless Rubies at the transmutation altar during an eclipse.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'apothecary_root' }]
    });

    tree.addNode({
      id: 'apothecary_infusion_info',
      speaker: 'Grandmaster Alchemist Paracelsus',
      text: 'By quenching molten steel in distilled fire salamander oil, weapon attacks ignite targets with non-extinguishable blue flames.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'apothecary_root' }]
    });

    tree.addNode({
      id: 'apothecary_farewell',
      speaker: 'Grandmaster Alchemist Paracelsus',
      text: 'Seek truth in the crucible.',
      responses: []
    });

    return tree;
  }
}

export class HarborMasterDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('harbor_root');

    tree.addNode({
      id: 'harbor_root',
      speaker: 'Harbor Master Bran',
      text: 'The tide is high and the trade winds blow west toward the Isle of Leviathans. Seeking passage aboard a frigate?',
      responses: [
        { text: 'Book passage to the Sunken Temple.', nextNodeId: 'harbor_book_passage' },
        { text: 'Have you heard any rumors of pirate fleets?', nextNodeId: 'harbor_pirate_rumors' },
        { text: 'Just admiring the harbor.', nextNodeId: 'harbor_farewell' }
      ]
    });

    tree.addNode({
      id: 'harbor_book_passage',
      speaker: 'Harbor Master Bran',
      text: 'That will be 150 gold coins for safe passage on the Sea Falcon. The crew departs on the morning bell.',
      responses: [{ text: 'Pay 150 gold.', nextNodeId: 'harbor_farewell' }]
    });

    tree.addNode({
      id: 'harbor_pirate_rumors',
      speaker: 'Harbor Master Bran',
      text: 'The Black Dread Corsair has been raiding supply galleons along the eastern reefs. The Admiralty placed a 5,000 gold bounty on his flagship.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'harbor_root' }]
    });

    tree.addNode({
      id: 'harbor_farewell',
      speaker: 'Harbor Master Bran',
      text: 'Fair winds and calm seas, captain.',
      responses: []
    });

    return tree;
  }
}
