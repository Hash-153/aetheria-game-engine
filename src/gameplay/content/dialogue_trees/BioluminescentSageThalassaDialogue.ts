/**
 * BioluminescentSageThalassaDialogue.ts & CoralGraftsmanNereusDialogue.ts
 * Sage of Bioluminescence Thalassa and Coral Graftsman Nereus Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class BioluminescentSageThalassaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('thalassa_biolum_root');

    tree.addNode({
      id: 'thalassa_biolum_root',
      speaker: 'Thalassa, Sage of Abyssal Bioluminescence',
      text: '[GLOW... PULSE] In the pitch-black abyss below two thousand meters, living light is the only currency that matters. Watch the cyan luciferin pulse across these sea fan polyps!',
      responses: [
        { text: 'How do you synthesize glowing luciferin enzymes?', nextNodeId: 'thalassa_luciferin_synth_teach' },
        { text: 'Teach me the Bio-Photonic Flash parry technique.', nextNodeId: 'thalassa_flash_parry_teach' },
        { text: 'May the living light illuminate your path, Thalassa.', nextNodeId: 'thalassa_farewell' }
      ]
    });

    tree.addNode({
      id: 'thalassa_luciferin_synth_teach',
      speaker: 'Thalassa, Sage of Abyssal Bioluminescence',
      text: 'Extract the coelenterazine substrate from bioluminescent jellyfish. Catalyze with luciferase enzyme and adenosine triphosphate (ATP) in oxygenated mineral saltwater.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thalassa_biolum_root' }]
    });

    tree.addNode({
      id: 'thalassa_flash_parry_teach',
      speaker: 'Thalassa, Sage of Abyssal Bioluminescence',
      text: 'Trigger a rapid enzymatic oxidation pulse at the exact moment of blocking. Emits ten thousand lumens of cyan light, blinding the attacker for four seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thalassa_biolum_root' }]
    });

    tree.addNode({
      id: 'thalassa_farewell',
      speaker: 'Thalassa, Sage of Abyssal Bioluminescence',
      text: 'Let your light shine in the deep.',
      responses: []
    });

    return tree;
  }
}

export class CoralGraftsmanNereusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('nereus_coral_root');

    tree.addNode({
      id: 'nereus_coral_root',
      speaker: 'Nereus, Abyssal Coral Graftsman',
      text: 'These coral polyps are alive! When grafted onto titanium armor plate, they secrete living calcium carbonate, slowly healing cracks and battle damage over time.',
      responses: [
        { text: 'How do you graft living polyps onto metal armor plates?', nextNodeId: 'nereus_grafting_teach' },
        { text: 'Sell me your Cuirass of Living Calcite Coral.', nextNodeId: 'nereus_cuirass_buy' },
        { text: 'Keep nurturing the reef, Nereus.', nextNodeId: 'nereus_farewell' }
      ]
    });

    tree.addNode({
      id: 'nereus_grafting_teach',
      speaker: 'Nereus, Abyssal Coral Graftsman',
      text: 'Scribe micro-channels on the titanium plate. Seed with juvenile hydrozoan polyps and bathe in saturated calcium bicarbonate solution for seventy-two hours.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'nereus_coral_root' }]
    });

    tree.addNode({
      id: 'nereus_cuirass_buy',
      speaker: 'Nereus, Abyssal Coral Graftsman',
      text: 'Grafted with living calcite coral. Regenerates 40 health every 5 seconds while submerged or standing in water, and provides +120 physical defense. 3200 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'nereus_coral_root' }]
    });

    tree.addNode({
      id: 'nereus_farewell',
      speaker: 'Nereus, Abyssal Coral Graftsman',
      text: 'The ocean breathes through us.',
      responses: []
    });

    return tree;
  }
}
