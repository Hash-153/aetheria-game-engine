/**
 * LavaSmithHephaestusDialogue.ts & GeomancerPyraDialogue.ts
 * Volcanic Master Smith Hephaestus and Geomancer Pyra Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class LavaSmithHephaestusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('hephaestus_smith_root');

    tree.addNode({
      id: 'hephaestus_smith_root',
      speaker: 'Master Hephaestus of the Volcanic Core',
      text: '[CLANG... HISS] The liquid obsidian boils at fourteen hundred Kelvin! Speak swift, mortal, before the furnace heat scorches your brows!',
      responses: [
        { text: 'How do you forge blades directly from living magma?', nextNodeId: 'hephaestus_magma_forge_teach' },
        { text: 'Teach me the Volcanic Ash Tempering process.', nextNodeId: 'hephaestus_tempering_teach' },
        { text: 'Keep the magma roaring, Hephaestus.', nextNodeId: 'hephaestus_farewell' }
      ]
    });

    tree.addNode({
      id: 'hephaestus_magma_forge_teach',
      speaker: 'Master Hephaestus of the Volcanic Core',
      text: 'Scoop the white-hot basalt crucible with diamond tongs. Hammer the glowing slag before crystallization sets in. Fuses magma fire directly into the steel.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'hephaestus_smith_root' }]
    });

    tree.addNode({
      id: 'hephaestus_tempering_teach',
      speaker: 'Master Hephaestus of the Volcanic Core',
      text: 'Quench the red blade in black volcanic ash and dragon oil. Hardens the cutting edge while retaining ductile toughness.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'hephaestus_smith_root' }]
    });

    tree.addNode({
      id: 'hephaestus_farewell',
      speaker: 'Master Hephaestus of the Volcanic Core',
      text: 'May your strike ring with the thunder of the caldera.',
      responses: []
    });

    return tree;
  }
}

export class GeomancerPyraDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('pyra_geomancer_root');

    tree.addNode({
      id: 'pyra_geomancer_root',
      speaker: 'Pyra, Geomancer of the Magma Vents',
      text: 'The earth pulses with immense molten power beneath our feet. Can you sense the subterranean magma reservoirs waiting to rupture?',
      responses: [
        { text: 'How do you channel geothermal magma geysers?', nextNodeId: 'pyra_geyser_channel' },
        { text: 'Sell me your Heart of the Pyroclastic Titan.', nextNodeId: 'pyra_heart_buy' },
        { text: 'Walk carefully along the magma crust, Pyra.', nextNodeId: 'pyra_farewell' }
      ]
    });

    tree.addNode({
      id: 'pyra_geyser_channel',
      speaker: 'Pyra, Geomancer of the Magma Vents',
      text: 'Drive your staff into a fractured basalt crust plate. Release the trapped steam overpressure to summon a 20-meter eruption of molten rock.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'pyra_geomancer_root' }]
    });

    tree.addNode({
      id: 'pyra_heart_buy',
      speaker: 'Pyra, Geomancer of the Magma Vents',
      text: 'A glowing volcanic core that grants 100% immunity to all fire and lava damage, reflecting 50 fire damage to melee attackers. 3400 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'pyra_geomancer_root' }]
    });

    tree.addNode({
      id: 'pyra_farewell',
      speaker: 'Pyra, Geomancer of the Magma Vents',
      text: 'Burn with unyielding fire.',
      responses: []
    });

    return tree;
  }
}
