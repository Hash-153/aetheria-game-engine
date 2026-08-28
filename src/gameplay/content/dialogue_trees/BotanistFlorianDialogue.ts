/**
 * BotanistFlorianDialogue.ts & PoisonMasterBelladonnaDialogue.ts
 * Master Botanist Florian and Poison Master Belladonna Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class BotanistFlorianDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('florian_botanist_root');

    tree.addNode({
      id: 'florian_botanist_root',
      speaker: 'Master Botanist Florian of the Verdant Conservatory',
      text: 'Breathe deeply! The humid air is fragrant with blooming Astral Orchids and soothing Ghost-Lotus pollen.',
      responses: [
        { text: 'How do you harvest Mandrake Roots safely?', nextNodeId: 'florian_mandrake_harvest' },
        { text: 'Teach me the Cross-Pollination Grafting method.', nextNodeId: 'florian_grafting_teach' },
        { text: 'May your flowers bloom eternal, Florian.', nextNodeId: 'florian_farewell' }
      ]
    });

    tree.addNode({
      id: 'florian_mandrake_harvest',
      speaker: 'Master Botanist Florian of the Verdant Conservatory',
      text: 'Plug your ears with thick beeswax and harness a trained hunting hound to unearth the root. The mandrake scream knocks unprotected mortals unconscious.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'florian_botanist_root' }]
    });

    tree.addNode({
      id: 'florian_grafting_teach',
      speaker: 'Master Botanist Florian of the Verdant Conservatory',
      text: 'Slice the stem at a 45-degree angle with a silver razor. Bind the graft using sun-warmed wax. Yields hybrid species with double magical potency.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'florian_botanist_root' }]
    });

    tree.addNode({
      id: 'florian_farewell',
      speaker: 'Master Botanist Florian of the Verdant Conservatory',
      text: 'Nurture the green world.',
      responses: []
    });

    return tree;
  }
}

export class PoisonMasterBelladonnaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('belladonna_root');

    tree.addNode({
      id: 'belladonna_root',
      speaker: 'Mistress Belladonna, Venom Alchemist',
      text: 'Careful where you step... One brush against that black nightshade leaf and your nervous system shuts down in seconds.',
      responses: [
        { text: 'Teach me how to distill Neurotoxic Pitcher Sap.', nextNodeId: 'belladonna_venom_distill' },
        { text: 'Sell me your Vial of Concentrated Nightshade Venom.', nextNodeId: 'belladonna_venom_buy' },
        { text: 'I keep my antidote close, Belladonna.', nextNodeId: 'belladonna_farewell' }
      ]
    });

    tree.addNode({
      id: 'belladonna_venom_distill',
      speaker: 'Mistress Belladonna, Venom Alchemist',
      text: 'Boil the digestive enzyme sap over a low blue flame with crushed wolfsbane seeds. Coats weapons with paralyzing neurotoxin.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'belladonna_root' }]
    });

    tree.addNode({
      id: 'belladonna_venom_buy',
      speaker: 'Mistress Belladonna, Venom Alchemist',
      text: 'Applied to blades or arrows. Deals 45 poison damage per second and reduces enemy attack speed by 30% for 20 seconds. 180 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'belladonna_root' }]
    });

    tree.addNode({
      id: 'belladonna_farewell',
      speaker: 'Mistress Belladonna, Venom Alchemist',
      text: 'In small doses, everything is medicine; in large doses, everything is poison.',
      responses: []
    });

    return tree;
  }
}
