/**
 * GemMasterBalthazarDialogue.ts & GeodeProspectorVeraDialogue.ts
 * Master Lapidary Balthazar and Geode Prospector Vera Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class GemMasterBalthazarDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('balthazar_gem_root');

    tree.addNode({
      id: 'balthazar_gem_root',
      speaker: 'Master Lapidary Balthazar',
      text: '[SCRITCH... POLISH] Look at this fifty-seven-facet brilliant cut diamond! Every light ray entering through the crown table reflects internally and disperses into fiery brilliance.',
      responses: [
        { text: 'How do you cleave diamond crystals along octahedral planes?', nextNodeId: 'balthazar_cleavage_teach' },
        { text: 'Teach me the 57-Facet Brilliant Cut indexing technique.', nextNodeId: 'balthazar_faceting_teach' },
        { text: 'Keep the facets shining, Balthazar.', nextNodeId: 'balthazar_farewell' }
      ]
    });

    tree.addNode({
      id: 'balthazar_cleavage_teach',
      speaker: 'Master Lapidary Balthazar',
      text: 'Identify the {111} cleavage planes parallel to the crystal faces. Scribe a microscopic groove with a diamond point and strike lightly with a steel blade to achieve an optically flat split.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'balthazar_gem_root' }]
    });

    tree.addNode({
      id: 'balthazar_faceting_teach',
      speaker: 'Master Lapidary Balthazar',
      text: 'Set the mast angle to 41.5 degrees for pavilion facets and 34.5 degrees for crown facets. Eliminates light leakage and maximizes critical angle total internal reflection.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'balthazar_gem_root' }]
    });

    tree.addNode({
      id: 'balthazar_farewell',
      speaker: 'Master Lapidary Balthazar',
      text: 'Flawless clarity in all things.',
      responses: []
    });

    return tree;
  }
}

export class GeodeProspectorVeraDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vera_geode_root');

    tree.addNode({
      id: 'vera_geode_root',
      speaker: 'Vera the Deep Geode Prospector',
      text: 'Tap the subterranean basalt node with your geological hammer! A hollow bell-like chime means there is a giant amethyst geode cavity hiding within the rock!',
      responses: [
        { text: 'How do you extract geode spheres intact?', nextNodeId: 'vera_extraction_teach' },
        { text: 'Sell me your Diamond of the Prismatic Titan.', nextNodeId: 'vera_diamond_buy' },
        { text: 'Happy prospecting, Vera.', nextNodeId: 'vera_farewell' }
      ]
    });

    tree.addNode({
      id: 'vera_extraction_teach',
      speaker: 'Vera the Deep Geode Prospector',
      text: 'Drill relief holes around the basalt host rock using diamond core drills and water lubricant. Tap hydraulic expansion wedges to pop the geode free intact.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vera_geode_root' }]
    });

    tree.addNode({
      id: 'vera_diamond_buy',
      speaker: 'Vera the Deep Geode Prospector',
      text: 'A flawless 10-carat astral diamond. When socketed into armor, reduces incoming magic damage by 25% and increases critical strike chance by +15%. 3300 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vera_geode_root' }]
    });

    tree.addNode({
      id: 'vera_farewell',
      speaker: 'Vera the Deep Geode Prospector',
      text: 'May you strike the mother vug.',
      responses: []
    });

    return tree;
  }
}
