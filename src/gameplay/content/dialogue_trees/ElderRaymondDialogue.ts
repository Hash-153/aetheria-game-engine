/**
 * ElderRaymondDialogue.ts
 * Deep Branching Dialogue Tree for Elder Raymond of the Valen Sanctuary.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ElderRaymondDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('raymond_root');

    const root: DialogueNode = {
      id: 'raymond_root',
      speaker: 'Elder Raymond',
      text: 'Greetings, child of the celestial dawn. The wards grow brittle with each eclipse. How fares your journey?',
      responses: [
        { text: 'Tell me about the Catacombs below.', nextNodeId: 'raymond_catacombs_lore' },
        { text: 'How do I restore the broken Keystones?', nextNodeId: 'raymond_keystone_guide' },
        { text: 'I am ready to accept the cleansing mission.', nextNodeId: 'raymond_quest_accept' },
        { text: 'Farewell, Elder.', nextNodeId: 'raymond_farewell' }
      ]
    };

    const catacombsLore: DialogueNode = {
      id: 'raymond_catacombs_lore',
      speaker: 'Elder Raymond',
      text: 'Long ago during the First Era, the High Priests entombed dark relic vessels beneath Valen. Now necrotic corruption stirs them from their slumber.',
      responses: [
        { text: 'Who corrupted the tombs?', nextNodeId: 'raymond_corrupter_identity' },
        { text: 'Back to previous questions.', nextNodeId: 'raymond_root' }
      ]
    };

    const corrupterIdentity: DialogueNode = {
      id: 'raymond_corrupter_identity',
      speaker: 'Elder Raymond',
      text: 'A rogue archmage named Valerius. He sought immortality in the necrotic leylines and became the Lich Monarch.',
      responses: [
        { text: 'I will put an end to Valerius.', nextNodeId: 'raymond_quest_accept' },
        { text: 'Back to main topics.', nextNodeId: 'raymond_root' }
      ]
    };

    const keystoneGuide: DialogueNode = {
      id: 'raymond_keystone_guide',
      speaker: 'Elder Raymond',
      text: 'Four Keystones exist: Light, Flame, Frost, and Void. Assemble all four at the Sunken Altar to mend spacetime itself.',
      responses: [
        { text: 'Understood. Where is the Flame Keystone?', nextNodeId: 'raymond_flame_hint' },
        { text: 'Back to main topics.', nextNodeId: 'raymond_root' }
      ]
    };

    const flameHint: DialogueNode = {
      id: 'raymond_flame_hint',
      speaker: 'Elder Raymond',
      text: 'Deep within the Molten Caldera of Ignis, guarded by the Pit Flamelord.',
      responses: [{ text: 'Back to main topics.', nextNodeId: 'raymond_root' }]
    };

    const questAccept: DialogueNode = {
      id: 'raymond_quest_accept',
      speaker: 'Elder Raymond',
      text: 'Take this enchanted celestial vial. Purge the necrotic font in the catacombs and return to me.',
      responses: [{ text: 'It will be done, Elder.', nextNodeId: 'raymond_farewell' }]
    };

    const farewell: DialogueNode = {
      id: 'raymond_farewell',
      speaker: 'Elder Raymond',
      text: 'May the celestial stars watch over your blade.',
      responses: []
    };

    tree.addNode(root);
    tree.addNode(catacombsLore);
    tree.addNode(corrupterIdentity);
    tree.addNode(keystoneGuide);
    tree.addNode(flameHint);
    tree.addNode(questAccept);
    tree.addNode(farewell);

    return tree;
  }
}
