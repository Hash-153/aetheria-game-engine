/**
 * StarSmithCassiopeiaPrimeDialogue.ts & CosmologistGalileoPrimeDialogue.ts
 * Prime Star Smith Cassiopeia and Prime Cosmologist Galileo Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class StarSmithCassiopeiaPrimeDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('cassiopeia_prime_root');

    tree.addNode({
      id: 'cassiopeia_prime_root',
      speaker: 'Cassiopeia Prime, Arch-Smith of the Starforge',
      text: '[PLASMA ROAR... FUSION] Welcome to the heart of the dying star! Only thermonuclear fusion exceeding fifteen million Kelvin can fuse celestial hydrogen into Star-Metal ingots.',
      responses: [
        { text: 'How do you contain star-plasma without incinerating the forge?', nextNodeId: 'cassiopeia_magnetic_teach' },
        { text: 'Teach me how to hammer Star-Metal on the Cosmos Anvil.', nextNodeId: 'cassiopeia_cosmos_anvil_teach' },
        { text: 'May the stars shine on your forge, Cassiopeia.', nextNodeId: 'cassiopeia_farewell' }
      ]
    });

    tree.addNode({
      id: 'cassiopeia_magnetic_teach',
      speaker: 'Cassiopeia Prime, Arch-Smith of the Starforge',
      text: 'Energize the twelve toroidal superconducting magnetic coils. The twelve-tesla Lorentz field levitates the superheated plasma in vacuum with zero wall contact.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'cassiopeia_prime_root' }]
    });

    tree.addNode({
      id: 'cassiopeia_cosmos_anvil_teach',
      speaker: 'Cassiopeia Prime, Arch-Smith of the Starforge',
      text: 'Strike in rhythm with the pulsar\'s gravitational wave frequency. Every hammer blow collapses the stellar lattice, infusing cosmic radiation into the blade.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'cassiopeia_prime_root' }]
    });

    tree.addNode({
      id: 'cassiopeia_farewell',
      speaker: 'Cassiopeia Prime, Arch-Smith of the Starforge',
      text: 'We are born of stardust, and to the stars we shall return.',
      responses: []
    });

    return tree;
  }
}

export class CosmologistGalileoPrimeDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('galileo_prime_root');

    tree.addNode({
      id: 'galileo_prime_root',
      speaker: 'Galileo Prime, Cosmologist of the Void',
      text: 'Observe the gravitational lensing around the central singularity! Space-time itself curves according to the mass-energy tensor of the starforge.',
      responses: [
        { text: 'How do you detect impending supernova collapses?', nextNodeId: 'galileo_supernova_detect_teach' },
        { text: 'Sell me your Greatsword of Collapsing Stars.', nextNodeId: 'galileo_greatsword_buy' },
        { text: 'Keep charting the galaxies, Galileo.', nextNodeId: 'galileo_farewell' }
      ]
    });

    tree.addNode({
      id: 'galileo_supernova_detect_teach',
      speaker: 'Galileo Prime, Cosmologist of the Void',
      text: 'Monitor neutrino flux spikes and iron core photodisintegration. When the core reaches the Chandrasekhar limit of 1.44 solar masses, total collapse is imminent.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'galileo_prime_root' }]
    });

    tree.addNode({
      id: 'galileo_greatsword_buy',
      speaker: 'Galileo Prime, Cosmologist of the Void',
      text: 'Forged within the thermonuclear accretion disk. Attacks create micro gravitational singularities, pulling all nearby enemies toward the impact point. 3600 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'galileo_prime_root' }]
    });

    tree.addNode({
      id: 'galileo_farewell',
      speaker: 'Galileo Prime, Cosmologist of the Void',
      text: 'Eppur si muove.',
      responses: []
    });

    return tree;
  }
}
