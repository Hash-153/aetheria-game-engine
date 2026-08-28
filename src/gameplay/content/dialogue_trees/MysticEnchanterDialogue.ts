/**
 * MysticEnchanterDialogue.ts & GuildRegistrarDialogue.ts
 * Enchanting Altar Consultations and Guild Charter Registration.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class MysticEnchanterDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('enchanter_root');

    tree.addNode({
      id: 'enchanter_root',
      speaker: 'Master Enchanter Vanessa',
      text: 'The celestial runes dance upon the fabric of reality. Do you wish to empower your equipment with astral glyphs?',
      responses: [
        { text: 'How does item disenchanting work?', nextNodeId: 'enchanter_disenchant_info' },
        { text: 'What are the rare primal glyphs?', nextNodeId: 'enchanter_glyphs_info' },
        { text: 'Farewell, Vanessa.', nextNodeId: 'enchanter_farewell' }
      ]
    });

    tree.addNode({
      id: 'enchanter_disenchant_info',
      speaker: 'Master Enchanter Vanessa',
      text: 'By breaking down magical artifacts at the altar, their latent enchantments are distilled into pure astral dust.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'enchanter_root' }]
    });

    tree.addNode({
      id: 'enchanter_glyphs_info',
      speaker: 'Master Enchanter Vanessa',
      text: 'Glyphs of Sunfire ignite your strikes, while Glyphs of Glacial Spire freeze foes on critical impact.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'enchanter_root' }]
    });

    tree.addNode({
      id: 'enchanter_farewell',
      speaker: 'Master Enchanter Vanessa',
      text: 'May your enchantments never fade.',
      responses: []
    });

    return tree;
  }
}

export class GuildRegistrarDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('guild_root');

    tree.addNode({
      id: 'guild_root',
      speaker: 'Lord Marshal Roderick',
      text: 'Looking to form a brotherhood of champions? The Kingdom grants charters to worthy leaders with 1,000 gold pieces.',
      responses: [
        { text: 'What benefits does a Guild offer?', nextNodeId: 'guild_perks_info' },
        { text: 'I wish to register a new Guild Charter.', nextNodeId: 'guild_charter_buy' },
        { text: 'Good day, Marshal.', nextNodeId: 'guild_farewell' }
      ]
    });

    tree.addNode({
      id: 'guild_perks_info',
      speaker: 'Lord Marshal Roderick',
      text: 'Guilds unlock shared vault storage, bonus combat experience perks, and access to the Guild Fortress.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'guild_root' }]
    });

    tree.addNode({
      id: 'guild_charter_buy',
      speaker: 'Lord Marshal Roderick',
      text: 'Present your charter signatures and the royal stamp fee, and your guild shall be recorded in the royal annals.',
      responses: [{ text: 'Understood.', nextNodeId: 'guild_root' }]
    });

    tree.addNode({
      id: 'guild_farewell',
      speaker: 'Lord Marshal Roderick',
      text: 'Unity brings strength. May your guild prosper.',
      responses: []
    });

    return tree;
  }
}
