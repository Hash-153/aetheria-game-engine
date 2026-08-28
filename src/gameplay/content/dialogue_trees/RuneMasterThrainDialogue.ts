/**
 * RuneMasterThrainDialogue.ts & HighPriestessSeraphinaDialogue.ts
 * Dwarven Runemaster Lore and Celestial Temple High Priestess Blessings.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class RuneMasterThrainDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('thrain_root');

    tree.addNode({
      id: 'thrain_root',
      speaker: 'Runemaster Thrain Ironfoot',
      text: 'By the beard of the mountain ancestors! The titan runes are humming again. Seeking knowledge of ancient runewords?',
      responses: [
        { text: 'Teach me the Enigma runeword.', nextNodeId: 'thrain_enigma_secret' },
        { text: 'Where can I find high-tier Zod and Ber runes?', nextNodeId: 'thrain_runes_location' },
        { text: 'May your anvil never crack, Thrain.', nextNodeId: 'thrain_farewell' }
      ]
    });

    tree.addNode({
      id: 'thrain_enigma_secret',
      speaker: 'Runemaster Thrain Ironfoot',
      text: 'Jah, Ith, and Ber inscribed into a 3-socket body plate. It bends spacetime itself to allow the wearer to blink across space.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thrain_root' }]
    });

    tree.addNode({
      id: 'thrain_runes_location',
      speaker: 'Runemaster Thrain Ironfoot',
      text: 'Only the highest difficulty bosses in the Abyssal Void Rift drop primordial runes of that caliber.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thrain_root' }]
    });

    tree.addNode({
      id: 'thrain_farewell',
      speaker: 'Runemaster Thrain Ironfoot',
      text: 'Strike true and honor the stone.',
      responses: []
    });

    return tree;
  }
}

export class HighPriestessSeraphinaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('seraphina_root');

    tree.addNode({
      id: 'seraphina_root',
      speaker: 'High Priestess Seraphina',
      text: 'Peace be with you, child of light. Do you seek sanctuary or sacred healing for your wounds?',
      responses: [
        { text: 'I need a blessing of radiant protection.', nextNodeId: 'seraphina_blessing_grant' },
        { text: 'Tell me of the Cathedral of the Dawn.', nextNodeId: 'seraphina_cathedral_lore' },
        { text: 'Farewell, Priestess.', nextNodeId: 'seraphina_farewell' }
      ]
    });

    tree.addNode({
      id: 'seraphina_blessing_grant',
      speaker: 'High Priestess Seraphina',
      text: 'May the radiant dawn shield you from darkness: +20% Holy resistance and +50 maximum health for 1 hour.',
      responses: []
    });

    tree.addNode({
      id: 'seraphina_cathedral_lore',
      speaker: 'High Priestess Seraphina',
      text: 'The cathedral was built upon the First Era sun well, where the Titans first breathed celestial light into this continent.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'seraphina_root' }]
    });

    tree.addNode({
      id: 'seraphina_farewell',
      speaker: 'High Priestess Seraphina',
      text: 'Go forth with a pure heart.',
      responses: []
    });

    return tree;
  }
}
