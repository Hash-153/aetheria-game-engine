/**
 * RatKingDialogue.ts & PlagueDoctorVonDuskDialogue.ts
 * Subterranean Scavenger Monarch and Raven-Masked Plague Physician Consultations.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class RatKingDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('rat_king_root');

    tree.addNode({
      id: 'rat_king_root',
      speaker: 'The Rat King of the Under-Sewer',
      text: '*Squeak!* Two-leg treads upon royal territory! Bring shiny baubles or moldy cave cheese, or face ten thousand whiskers!',
      responses: [
        { text: 'I offer 50 gold coins for passage.', nextNodeId: 'rat_king_gold_accept' },
        { text: 'Show me the secret pipe leading into the royal palace.', nextNodeId: 'rat_king_secret_pipe' },
        { text: 'Step aside, giant rodent.', nextNodeId: 'rat_king_farewell' }
      ]
    });

    tree.addNode({
      id: 'rat_king_gold_accept',
      speaker: 'The Rat King of the Under-Sewer',
      text: '*Chitter!* Good two-leg! The swarm grants you safe passage through the North Slime Channel.',
      responses: [{ text: 'Thank you, Your Majesty.', nextNodeId: 'rat_king_farewell' }]
    });

    tree.addNode({
      id: 'rat_king_secret_pipe',
      speaker: 'The Rat King of the Under-Sewer',
      text: 'Take Sluice Gate 4, climb the rusty iron ladder behind the waterfall. Mind the grease traps!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'rat_king_root' }]
    });

    tree.addNode({
      id: 'rat_king_farewell',
      speaker: 'The Rat King of the Under-Sewer',
      text: '*Squeak!* Watch your ankles in the dark!',
      responses: []
    });

    return tree;
  }
}

export class PlagueDoctorVonDuskDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('doctor_root');

    tree.addNode({
      id: 'doctor_root',
      speaker: 'Doctor Von Dusk',
      text: 'Breathe through the dried lavender beak... the miasma here is thick enough to rot lungs in minutes.',
      responses: [
        { text: 'How do I brew an antidote against Necrotic Rot?', nextNodeId: 'doctor_antidote_recipe' },
        { text: 'Sell me your raven leeches.', nextNodeId: 'doctor_leeches_info' },
        { text: 'Stay healthy, Doctor.', nextNodeId: 'doctor_farewell' }
      ]
    });

    tree.addNode({
      id: 'doctor_antidote_recipe',
      speaker: 'Doctor Von Dusk',
      text: 'Distill pulverized sulfur with distilled holy water and silverweed root. Inhale three drops upon symptom onset.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'doctor_root' }]
    });

    tree.addNode({
      id: 'doctor_leeches_info',
      speaker: 'Doctor Von Dusk',
      text: 'These raven leeches consume bad blood and poison without harming healthy tissue. 25 gold per jar.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'doctor_root' }]
    });

    tree.addNode({
      id: 'doctor_farewell',
      speaker: 'Doctor Von Dusk',
      text: 'Keep the beak packed tight with herbs.',
      responses: []
    });

    return tree;
  }
}
