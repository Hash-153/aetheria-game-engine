/**
 * FireLordIgnisDialogue.ts & GlacialSentinelDialogue.ts
 * Primal Elemental Titan Parleys: Molten Core Lord and Absolute Zero Glacial Sentinel.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class FireLordIgnisDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('ignis_root');

    tree.addNode({
      id: 'ignis_root',
      speaker: 'Ignis, The Molten Sovereign',
      text: 'MORTAL CREATURE OF WATER AND CLAY! You dare tread upon the molten heart of the earth without turning to ash?',
      responses: [
        { text: 'I hold the Flame Keystone to calm the caldera.', nextNodeId: 'ignis_keystone_reveal' },
        { text: 'I come seeking the essence of Sunfire.', nextNodeId: 'ignis_sunfire_info' },
        { text: 'I fear not your heat, Lord of Flame!', nextNodeId: 'ignis_challenge' }
      ]
    });

    tree.addNode({
      id: 'ignis_keystone_reveal',
      speaker: 'Ignis, The Molten Sovereign',
      text: 'HA! The ancient binding seal... very well. The magma flows shall spare your cities for another century.',
      responses: [{ text: 'Thank you, Sovereign Ignis.', nextNodeId: 'ignis_farewell' }]
    });

    tree.addNode({
      id: 'ignis_sunfire_info',
      speaker: 'Ignis, The Molten Sovereign',
      text: 'Plunge your blade into the central lava geyser. If your steel does not melt into slag, it shall ignite forever.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'ignis_root' }]
    });

    tree.addNode({
      id: 'ignis_challenge',
      speaker: 'Ignis, The Molten Sovereign',
      text: 'THEN BURN IN PERPETUAL INCINERATION!',
      responses: []
    });

    tree.addNode({
      id: 'ignis_farewell',
      speaker: 'Ignis, The Molten Sovereign',
      text: 'DEPART BEFORE THE CALDERA OVERFLOWS!',
      responses: []
    });

    return tree;
  }
}

export class GlacialSentinelDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('sentinel_root');

    tree.addNode({
      id: 'sentinel_root',
      speaker: 'Ymir, The Glacial Sentinel',
      text: '*Deep grinding stone sounds...* Thermal activity detected. Biological entity must not disrupt the eternal frost seal.',
      responses: [
        { text: 'I bring the Frost Core to reinforce your seal.', nextNodeId: 'sentinel_frost_core' },
        { text: 'Why do you guard the peak so fiercely?', nextNodeId: 'sentinel_duty_info' },
        { text: 'Stand down, guardian.', nextNodeId: 'sentinel_farewell' }
      ]
    });

    tree.addNode({
      id: 'sentinel_frost_core',
      speaker: 'Ymir, The Glacial Sentinel',
      text: 'Frost Core accepted. Core temperature calibrated to minus 200 Kelvin. Planetary cooling sustained.',
      responses: [{ text: 'Duty fulfilled.', nextNodeId: 'sentinel_farewell' }]
    });

    tree.addNode({
      id: 'sentinel_duty_info',
      speaker: 'Ymir, The Glacial Sentinel',
      text: 'Beneath this mountain of ice rests the Abyssal Leviathan. Should the glaciers melt, the oceans will swallow the continents.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'sentinel_root' }]
    });

    tree.addNode({
      id: 'sentinel_farewell',
      speaker: 'Ymir, The Glacial Sentinel',
      text: 'Maintain low thermal signature.',
      responses: []
    });

    return tree;
  }
}
