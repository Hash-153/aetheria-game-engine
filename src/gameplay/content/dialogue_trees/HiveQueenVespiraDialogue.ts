/**
 * HiveQueenVespiraDialogue.ts & EntomologistKrylovDialogue.ts
 * Hive Queen Vespira and Royal Entomologist Krylov Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class HiveQueenVespiraDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vespira_queen_root');

    tree.addNode({
      id: 'vespira_queen_root',
      speaker: 'Vespira, Queen of the Chitinous Swarm',
      text: '[CHIRRR] Millions of minds beat as one in the dark earth. Why has the two-legged mammal entered the sacred nursery of the swarm?',
      responses: [
        { text: 'I seek a peaceful treaty between surface folk and the swarm.', nextNodeId: 'vespira_treaty_negotiate' },
        { text: 'Teach me how to communicate using Pheromone Glands.', nextNodeId: 'vespira_pheromone_teach' },
        { text: 'I retreat quietly, Queen Vespira.', nextNodeId: 'vespira_farewell' }
      ]
    });

    tree.addNode({
      id: 'vespira_treaty_negotiate',
      speaker: 'Vespira, Queen of the Chitinous Swarm',
      text: 'Cease the mining of our subterranean fungus beds and provide 1,000 sacks of sugar cane. In return, the swarm shall defend your eastern borders.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vespira_queen_root' }]
    });

    tree.addNode({
      id: 'vespira_pheromone_teach',
      speaker: 'Vespira, Queen of the Chitinous Swarm',
      text: 'Crush the royal pheromone gland between your fingers. It marks all swarm warriors to protect you with their lives.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vespira_queen_root' }]
    });

    tree.addNode({
      id: 'vespira_farewell',
      speaker: 'Vespira, Queen of the Chitinous Swarm',
      text: 'The swarm watches from the walls.',
      responses: []
    });

    return tree;
  }
}

export class EntomologistKrylovDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('krylov_entomologist_root');

    tree.addNode({
      id: 'krylov_entomologist_root',
      speaker: 'Professor Krylov, Royal Entomologist',
      text: 'Fascinating morphology! The chitin carapace of these hive warriors is lighter than aluminum yet stops crossbow bolts cold!',
      responses: [
        { text: 'How do you neutralize corrosive insect acid?', nextNodeId: 'krylov_acid_neutralize' },
        { text: 'Sell me your Carapace of the Hive Colossus.', nextNodeId: 'krylov_carapace_buy' },
        { text: 'Keep studying the bugs, Professor.', nextNodeId: 'krylov_farewell' }
      ]
    });

    tree.addNode({
      id: 'krylov_acid_neutralize',
      speaker: 'Professor Krylov, Royal Entomologist',
      text: 'Treat the wound immediately with alkaline limestone powder and distilled mineral water to halt shear-thinning acid corrosion.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'krylov_entomologist_root' }]
    });

    tree.addNode({
      id: 'krylov_carapace_buy',
      speaker: 'Professor Krylov, Royal Entomologist',
      text: 'Molded from hardened warrior carapaces. Grants 100% immunity to acid pools and provides +120 physical defense. 2600 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'krylov_entomologist_root' }]
    });

    tree.addNode({
      id: 'krylov_farewell',
      speaker: 'Professor Krylov, Royal Entomologist',
      text: 'Nature is the greatest engineer.',
      responses: []
    });

    return tree;
  }
}
