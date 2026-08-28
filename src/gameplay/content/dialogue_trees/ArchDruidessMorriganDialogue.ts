/**
 * ArchDruidessMorriganDialogue.ts & RuneCarverBoranDialogue.ts
 * Archdruidess Morrigan of the Sarsen Circle and Master Rune Carver Boran Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ArchDruidessMorriganDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('morrigan_druid_root');

    tree.addNode({
      id: 'morrigan_druid_root',
      speaker: 'Archdruidess Morrigan of the Sarsen Ring',
      text: 'Stand upon the central dolmen stone. Feel the subterranean Ley-line current hum through the soles of your boots.',
      responses: [
        { text: 'How do the standing stones align with the Solstice?', nextNodeId: 'morrigan_solstice_alignment' },
        { text: 'Teach me how to awaken the slumbering Earth Colossus.', nextNodeId: 'morrigan_colossus_awaken' },
        { text: 'May the stones hold fast, Morrigan.', nextNodeId: 'morrigan_farewell' }
      ]
    });

    tree.addNode({
      id: 'morrigan_solstice_alignment',
      speaker: 'Archdruidess Morrigan of the Sarsen Ring',
      text: 'At dawn on Midsummer, the rising sunbeam passes precisely through the Heel Stone into the inner horseshoe trilithon, charging all nature magic by 50%.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'morrigan_druid_root' }]
    });

    tree.addNode({
      id: 'morrigan_colossus_awaken',
      speaker: 'Archdruidess Morrigan of the Sarsen Ring',
      text: 'Chant the Song of Bedrock while anointing the five outer pillars with consecrated oak sap. The earth itself shall rise to fight by your side.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'morrigan_druid_root' }]
    });

    tree.addNode({
      id: 'morrigan_farewell',
      speaker: 'Archdruidess Morrigan of the Sarsen Ring',
      text: 'Walk gently upon the living earth.',
      responses: []
    });

    return tree;
  }
}

export class RuneCarverBoranDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('boran_carver_root');

    tree.addNode({
      id: 'boran_carver_root',
      speaker: 'Boran the Sarsen Rune Carver',
      text: '[CLINK... CLINK] Granite is stubborn, but diamond chisels and patience conquer all stones. Seeking an engraved runic talisman?',
      responses: [
        { text: 'Teach me how to engrave Ogham binding runes.', nextNodeId: 'boran_ogham_teach' },
        { text: 'Sell me your Talisman of the Standing Stones.', nextNodeId: 'boran_talisman_buy' },
        { text: 'Keep your chisel sharp, Boran.', nextNodeId: 'boran_farewell' }
      ]
    });

    tree.addNode({
      id: 'boran_ogham_teach',
      speaker: 'Boran the Sarsen Rune Carver',
      text: 'Carve each notch at a precise 45-degree angle along the central stem-line. Each stroke channels a specific elemental vibration into the rock.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'boran_carver_root' }]
    });

    tree.addNode({
      id: 'boran_talisman_buy',
      speaker: 'Boran the Sarsen Rune Carver',
      text: 'Carved from a fragment of the ancient heel stone. Increases armor by 110 and grants immunity to knockback. 850 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'boran_carver_root' }]
    });

    tree.addNode({
      id: 'boran_farewell',
      speaker: 'Boran the Sarsen Rune Carver',
      text: 'May your resolve be as unyielding as granite.',
      responses: []
    });

    return tree;
  }
}
