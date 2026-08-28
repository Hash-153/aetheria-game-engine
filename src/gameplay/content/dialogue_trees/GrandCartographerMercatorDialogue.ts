/**
 * GrandCartographerMercatorDialogue.ts & CalligrapherShizukaDialogue.ts
 * Master Cartographer Mercator and Royal Calligrapher Shizuka Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class GrandCartographerMercatorDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('mercator_carto_root');

    tree.addNode({
      id: 'mercator_carto_root',
      speaker: 'Grand Cartographer Mercator',
      text: '[RUSTLE... VELLUM] Unroll the nautical parchment! Every reef, ley-line vortex, and titan dungeon entrance in Aetheria is cataloged upon this cylindrical conformal projection.',
      responses: [
        { text: 'How do you reveal fog-of-war on uncharted dungeon maps?', nextNodeId: 'mercator_fog_reveal_teach' },
        { text: 'Sell me your Map of the Hidden Titan Vaults.', nextNodeId: 'mercator_map_buy' },
        { text: 'Safe charting, Mercator.', nextNodeId: 'mercator_farewell' }
      ]
    });

    tree.addNode({
      id: 'mercator_fog_reveal_teach',
      speaker: 'Grand Cartographer Mercator',
      text: 'Dust the parchment with astral silver powder. The sympathetic resonance reveals subterranean secret rooms and hidden treasure chambers within three miles.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'mercator_carto_root' }]
    });

    tree.addNode({
      id: 'mercator_map_buy',
      speaker: 'Grand Cartographer Mercator',
      text: 'An illuminated parchment chart revealing all nine hidden boss chambers across the continent. 2600 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'mercator_carto_root' }]
    });

    tree.addNode({
      id: 'mercator_farewell',
      speaker: 'Grand Cartographer Mercator',
      text: 'Terra incognita awaits.',
      responses: []
    });

    return tree;
  }
}

export class CalligrapherShizukaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('shizuka_calligraphy_root');

    tree.addNode({
      id: 'shizuka_calligraphy_root',
      speaker: 'Lady Shizuka, Master of Runic Calligraphy',
      text: 'The stroke of a horsehair brush onto handmade mulberry paper carries the weight of spiritual intent. One perfect kanji character can ward off ten thousand demons.',
      responses: [
        { text: 'How do you grind authentic Pine Soot Ink?', nextNodeId: 'shizuka_ink_teach' },
        { text: 'Teach me how to inscribe Teleportation Seals.', nextNodeId: 'shizuka_teleport_seal_teach' },
        { text: 'May your brush never fray, Shizuka.', nextNodeId: 'shizuka_farewell' }
      ]
    });

    tree.addNode({
      id: 'shizuka_ink_teach',
      speaker: 'Lady Shizuka, Master of Runic Calligraphy',
      text: 'Collect soot from burning mountain pine branches. Mix with hide glue and deer musk before pressing into solid black ink sticks.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'shizuka_calligraphy_root' }]
    });

    tree.addNode({
      id: 'shizuka_teleport_seal_teach',
      speaker: 'Lady Shizuka, Master of Runic Calligraphy',
      text: 'Inscribe the glyph of spatial transposition using cinnabar red ink on starch-sized hemp vellum. Rip the paper in half to trigger instant dimensional recall.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'shizuka_calligraphy_root' }]
    });

    tree.addNode({
      id: 'shizuka_farewell',
      speaker: 'Lady Shizuka, Master of Runic Calligraphy',
      text: 'Harmonize your breath with your stroke.',
      responses: []
    });

    return tree;
  }
}
