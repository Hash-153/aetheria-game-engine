/**
 * MagnetoMancerTeslaDialogue.ts & LodestoneScholarGalvaniDialogue.ts
 * Master Magnetomancer Tesla and Lodestone Scholar Galvani Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class MagnetoMancerTeslaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('tesla_magneto_root');

    tree.addNode({
      id: 'tesla_magneto_root',
      speaker: 'Master Magnetomancer Tesla',
      text: '[BZZZT... CRACKLE] High frequency oscillating currents create a localized magnetic induction field. Stand back unless your iron armor is insulated!',
      responses: [
        { text: 'How do you levitate massive iron monoliths?', nextNodeId: 'tesla_levitation_teach' },
        { text: 'Teach me the Projectile Magnetic Deflection spell.', nextNodeId: 'tesla_deflection_teach' },
        { text: 'Keep the coils humming, Tesla.', nextNodeId: 'tesla_farewell' }
      ]
    });

    tree.addNode({
      id: 'tesla_levitation_teach',
      speaker: 'Master Magnetomancer Tesla',
      text: 'Induce eddy currents in the superconducting magnetite base. The repulsive Lorentz force balances gravity with zero energy loss.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'tesla_magneto_root' }]
    });

    tree.addNode({
      id: 'tesla_deflection_teach',
      speaker: 'Master Magnetomancer Tesla',
      text: 'Charge your buckler with a positive magnetic dipole. Metallic arrows and throwing axes curve away at ninety-degree angles.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'tesla_magneto_root' }]
    });

    tree.addNode({
      id: 'tesla_farewell',
      speaker: 'Master Magnetomancer Tesla',
      text: 'Energy, frequency, and vibration are the secrets of the universe.',
      responses: []
    });

    return tree;
  }
}

export class LodestoneScholarGalvaniDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('galvani_scholar_root');

    tree.addNode({
      id: 'galvani_scholar_root',
      speaker: 'Scholar Galvani of the Lodestone Spire',
      text: 'Every natural lodestone possesses inherent North and South dipoles. Align them correctly, and you can sense geomagnetic ley-lines across continents.',
      responses: [
        { text: 'How do you magnetize dull iron into permanent lodestone?', nextNodeId: 'galvani_magnetize_teach' },
        { text: 'Sell me your Plate of the Magnetic Juggernaut.', nextNodeId: 'galvani_plate_buy' },
        { text: 'May your compass always point true, Galvani.', nextNodeId: 'galvani_farewell' }
      ]
    });

    tree.addNode({
      id: 'galvani_magnetize_teach',
      speaker: 'Scholar Galvani of the Lodestone Spire',
      text: 'Stroke the iron bar unidirectionally forty times across a virgin lodestone while striking it with a copper hammer to align internal magnetic domains.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'galvani_scholar_root' }]
    });

    tree.addNode({
      id: 'galvani_plate_buy',
      speaker: 'Scholar Galvani of the Lodestone Spire',
      text: 'Forged from high-permeability magnetite. Grants a 40% chance to completely deflect incoming physical projectile attacks. 3500 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'galvani_scholar_root' }]
    });

    tree.addNode({
      id: 'galvani_farewell',
      speaker: 'Scholar Galvani of the Lodestone Spire',
      text: 'Polarity governs attraction and repulsion.',
      responses: []
    });

    return tree;
  }
}
