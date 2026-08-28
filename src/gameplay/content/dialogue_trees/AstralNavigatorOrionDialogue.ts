/**
 * AstralNavigatorOrionDialogue.ts & TitanAutomatonCoreDialogue.ts
 * Deep Space Celestial Void Navigators and Titan Orbital Satellite AI Cores.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class AstralNavigatorOrionDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('orion_root');

    tree.addNode({
      id: 'orion_root',
      speaker: 'Navigator Orion of the Starfarer',
      text: 'The pulsar beacons pulse across the stellar void. Do you seek coordinates through the asteroid belt to the Titan Orbital Ring?',
      responses: [
        { text: 'Chart a safe warp vector through the debris.', nextNodeId: 'orion_warp_chart' },
        { text: 'What lies beyond the cosmic event horizon?', nextNodeId: 'orion_singularity_lore' },
        { text: 'May the stars guide you, Orion.', nextNodeId: 'orion_farewell' }
      ]
    });

    tree.addNode({
      id: 'orion_warp_chart',
      speaker: 'Navigator Orion of the Starfarer',
      text: 'Align your thrusters with the Crab Nebula pulsar frequency (30 Hz). Accelerate along the gravitational slingshot vector.',
      responses: [{ text: 'Coordinates logged.', nextNodeId: 'orion_farewell' }]
    });

    tree.addNode({
      id: 'orion_singularity_lore',
      speaker: 'Navigator Orion of the Starfarer',
      text: 'Gravitational forces so dense that space and time swap dimensions. Only vessels equipped with dark matter shielding can approach.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'orion_root' }]
    });

    tree.addNode({
      id: 'orion_farewell',
      speaker: 'Navigator Orion of the Starfarer',
      text: 'Clear trajectories across the cosmos.',
      responses: []
    });

    return tree;
  }
}

export class TitanAutomatonCoreDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('titan_core_root');

    tree.addNode({
      id: 'titan_core_root',
      speaker: 'Titan Orbital AI Matrix-01',
      text: '[PULSE] Orbital defense grid online. Solar radiation collectors operating at 99.8% efficiency. State directive.',
      responses: [
        { text: 'Initiate Planetary Atmosphere Stabilization.', nextNodeId: 'titan_core_atmo_stabilize' },
        { text: 'Query status of the Star-Iron mining drones.', nextNodeId: 'titan_core_drones_status' },
        { text: 'Stand down, AI core.', nextNodeId: 'titan_core_farewell' }
      ]
    });

    tree.addNode({
      id: 'titan_core_atmo_stabilize',
      speaker: 'Titan Orbital AI Matrix-01',
      text: 'Deploying atmospheric scrubbing nanites. Planetary greenhouse balance restored within nominal variance.',
      responses: [{ text: 'Affirmative.', nextNodeId: 'titan_core_farewell' }]
    });

    tree.addNode({
      id: 'titan_core_drones_status',
      speaker: 'Titan Orbital AI Matrix-01',
      text: 'Asteroid mining drone fleet active: 4,200 metric tons of pure star-iron harvested this cycle.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'titan_core_root' }]
    });

    tree.addNode({
      id: 'titan_core_farewell',
      speaker: 'Titan Orbital AI Matrix-01',
      text: '[STANDBY] Orbit parameters locked.',
      responses: []
    });

    return tree;
  }
}
