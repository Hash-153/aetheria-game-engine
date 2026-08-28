/**
 * GlassMasterCorvusDialogue.ts & PyroclasticEnchanterVestaDialogue.ts
 * Master Glassblower Corvus and Pyroclastic Enchanter Vesta Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class GlassMasterCorvusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('corvus_glass_root');

    tree.addNode({
      id: 'corvus_glass_root',
      speaker: 'Master Glassblower Corvus of the Obsidian Kilns',
      text: '[BLOW... GLOW] Rotate the iron blowpipe continuously! If the molten obsidian ribbon cools unevenly by even ten degrees, internal thermal stress will shatter the entire vessel.',
      responses: [
        { text: 'How do you anneal volcanic glass to prevent thermal shock?', nextNodeId: 'corvus_annealing_teach' },
        { text: 'Teach me the Obsidian Razor Flaking technique.', nextNodeId: 'corvus_flaking_teach' },
        { text: 'Keep the kilns roaring, Corvus.', nextNodeId: 'corvus_farewell' }
      ]
    });

    tree.addNode({
      id: 'corvus_annealing_teach',
      speaker: 'Master Glassblower Corvus of the Obsidian Kilns',
      text: 'Place the shaped vitreous piece in the annealing lehr at 800 Kelvin. Reduce the temperature by exactly one degree per minute over ten hours to allow molecular lattice relaxation.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'corvus_glass_root' }]
    });

    tree.addNode({
      id: 'corvus_flaking_teach',
      speaker: 'Master Glassblower Corvus of the Obsidian Kilns',
      text: 'Use an antler pressure flaker against the obsidian core edge. Removes microscopic conchoidal flakes, creating a cutting edge three nanometers thin—sharper than any steel scalpel.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'corvus_glass_root' }]
    });

    tree.addNode({
      id: 'corvus_farewell',
      speaker: 'Master Glassblower Corvus of the Obsidian Kilns',
      text: 'Fragile as glass, yet sharper than steel.',
      responses: []
    });

    return tree;
  }
}

export class PyroclasticEnchanterVestaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vesta_pyro_root');

    tree.addNode({
      id: 'vesta_pyro_root',
      speaker: 'Lady Vesta, Pyroclastic Enchanter',
      text: 'Molten volcanic glass is the perfect substrate for holding elemental fire. When etched with runic silver foil while still malleable, it stores solar heat forever.',
      responses: [
        { text: 'How do you enchant glass mirrors to deflect enemy spells?', nextNodeId: 'vesta_mirror_teach' },
        { text: 'Sell me your Dagger of the Obsidian Razor.', nextNodeId: 'vesta_dagger_buy' },
        { text: 'May the fire guide you, Vesta.', nextNodeId: 'vesta_farewell' }
      ]
    });

    tree.addNode({
      id: 'vesta_mirror_teach',
      speaker: 'Lady Vesta, Pyroclastic Enchanter',
      text: 'Silver the back of an annealed obsidian plate with pure mercury-amalgam. The vitreous refractive index reflects magical projectile spells directly back at the caster.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vesta_pyro_root' }]
    });

    tree.addNode({
      id: 'vesta_dagger_buy',
      speaker: 'Lady Vesta, Pyroclastic Enchanter',
      text: 'Flaked from deep black volcanic glass. Critical strikes inflict severe lacerating bleed, dealing 150 damage over 6 seconds. 2900 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vesta_pyro_root' }]
    });

    tree.addNode({
      id: 'vesta_farewell',
      speaker: 'Lady Vesta, Pyroclastic Enchanter',
      text: 'Let the fire temper your resolve.',
      responses: []
    });

    return tree;
  }
}
