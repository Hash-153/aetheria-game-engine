/**
 * GrandInquisitorTorquemadaDialogue.ts & BloodAlchemistCarmillaDialogue.ts
 * High Inquisitor Torquemada and Vampiric Hemomancer Carmilla Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class GrandInquisitorTorquemadaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('torquemada_root');

    tree.addNode({
      id: 'torquemada_root',
      speaker: 'High Inquisitor Torquemada of the Sacred Dawn',
      text: 'The holy sun tolerates no corruption! The shadows of the Necro-Spire shall be cleansed by fire and consecrated silver.',
      responses: [
        { text: 'How do we consecrate the cursed blood fountains?', nextNodeId: 'torquemada_consecration_guide' },
        { text: 'Teach me the Holy Smite technique against vampires.', nextNodeId: 'torquemada_smite_teach' },
        { text: 'May the light guide your blade, Inquisitor.', nextNodeId: 'torquemada_farewell' }
      ]
    });

    tree.addNode({
      id: 'torquemada_consecration_guide',
      speaker: 'High Inquisitor Torquemada of the Sacred Dawn',
      text: 'Pour Blessed Solar Oil into the crimson basin and ignite it with a consecrated torch. The cursed waters turn into pure healing springs.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'torquemada_root' }]
    });

    tree.addNode({
      id: 'torquemada_smite_teach',
      speaker: 'High Inquisitor Torquemada of the Sacred Dawn',
      text: 'Coat your blade in crushed white garlic and radiant silver dust. Deals +100% bonus holy damage against all undead and vampires.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'torquemada_root' }]
    });

    tree.addNode({
      id: 'torquemada_farewell',
      speaker: 'High Inquisitor Torquemada of the Sacred Dawn',
      text: 'By the light, darkness shall fall.',
      responses: []
    });

    return tree;
  }
}

export class BloodAlchemistCarmillaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('carmilla_root');

    tree.addNode({
      id: 'carmilla_root',
      speaker: 'Lady Carmilla, Grand Hemomancer',
      text: 'Mmm... the pulse in your carotid artery sings a delicious rhythm. Are you fascinated by the crimson mysteries of blood alchemy?',
      responses: [
        { text: 'Teach me the Sanguinary Distillation process.', nextNodeId: 'carmilla_distillation_teach' },
        { text: 'Sell me your Phial of the Vampire Lord.', nextNodeId: 'carmilla_phial_buy' },
        { text: 'I keep my distance, Lady Carmilla.', nextNodeId: 'carmilla_farewell' }
      ]
    });

    tree.addNode({
      id: 'carmilla_distillation_teach',
      speaker: 'Lady Carmilla, Grand Hemomancer',
      text: 'Spin fresh vampire blood in a glass alembic under moonlight. Separate the serum from the dark crimson clot to create potent lifesteal elixirs.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'carmilla_root' }]
    });

    tree.addNode({
      id: 'carmilla_phial_buy',
      speaker: 'Lady Carmilla, Grand Hemomancer',
      text: 'Contains concentrated primordial vampire essence. Converts 35% of all physical weapon damage into immediate health restoration. 1800 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'carmilla_root' }]
    });

    tree.addNode({
      id: 'carmilla_farewell',
      speaker: 'Lady Carmilla, Grand Hemomancer',
      text: 'The night is young and full of thirst.',
      responses: []
    });

    return tree;
  }
}
