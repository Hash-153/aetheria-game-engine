/**
 * HighThaneDurginDialogue.ts & SteamGuildEngineerBrantDialogue.ts
 * High Thane Durgin and Gnomish Steam Engineer Brant Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class HighThaneDurginDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('durgin_thane_root');

    tree.addNode({
      id: 'durgin_thane_root',
      speaker: 'High Thane Durgin of the Iron Peak',
      text: 'By the beard of our ancestors! The magma pressure gauge is holding steady at ninety bar! Welcome to the Deep Blast Foundry, traveler.',
      responses: [
        { text: 'How do you cast Mithril steam pistons?', nextNodeId: 'durgin_mithril_cast' },
        { text: 'Tell me about the Ancestral Oath of the Iron Peak.', nextNodeId: 'durgin_oath_lore' },
        { text: 'Keep the magma flowing, Thane.', nextNodeId: 'durgin_farewell' }
      ]
    });

    tree.addNode({
      id: 'durgin_mithril_cast',
      speaker: 'High Thane Durgin of the Iron Peak',
      text: 'Pour molten mithril into ceramic investment molds cured in superheated magma. It withstands 200 bar steam pressure without a hairline fracture.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'durgin_thane_root' }]
    });

    tree.addNode({
      id: 'durgin_oath_lore',
      speaker: 'High Thane Durgin of the Iron Peak',
      text: 'Seven hundred years ago, our clan swore to guard the Great Magma Hearth and power the realm steam engines. We have never failed that oath.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'durgin_thane_root' }]
    });

    tree.addNode({
      id: 'durgin_farewell',
      speaker: 'High Thane Durgin of the Iron Peak',
      text: 'May your hammer strike true.',
      responses: []
    });

    return tree;
  }
}

export class SteamGuildEngineerBrantDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('brant_engineer_root');

    tree.addNode({
      id: 'brant_engineer_root',
      speaker: 'Chief Engineer Brant, Steam Crafter',
      text: '[HISSS] Watch that relief valve! If the boiler needle enters the red danger zone, tap the cooling manifold immediately!',
      responses: [
        { text: 'Teach me the Pneumatic Exoskeleton Calibration.', nextNodeId: 'brant_exoskeleton_teach' },
        { text: 'Sell me your Steam-Powered Colossus Armor.', nextNodeId: 'brant_armor_buy' },
        { text: 'Keep your pressure dials green, Brant.', nextNodeId: 'brant_farewell' }
      ]
    });

    tree.addNode({
      id: 'brant_exoskeleton_teach',
      speaker: 'Chief Engineer Brant, Steam Crafter',
      text: 'Balance the left and right piston intake ratios to exactly 1.0. Prevents hydraulic shuddering and doubles melee swing velocity.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'brant_engineer_root' }]
    });

    tree.addNode({
      id: 'brant_armor_buy',
      speaker: 'Chief Engineer Brant, Steam Crafter',
      text: 'Equipped with dual back-mounted micro boilers. Increases physical strength by 150 and unlocks ground slam seismic shockwaves. 2200 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'brant_engineer_root' }]
    });

    tree.addNode({
      id: 'brant_farewell',
      speaker: 'Chief Engineer Brant, Steam Crafter',
      text: 'Maintain high pressure and low friction!',
      responses: []
    });

    return tree;
  }
}
