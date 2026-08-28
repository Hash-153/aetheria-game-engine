/**
 * ColossusClimberWandererDialogue.ts & TitanArchitectDaedalusDialogue.ts
 * Wanderer Slaying Titans and Ancient Titan Architect Colossus Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ColossusClimberWandererDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('wanderer_root');

    tree.addNode({
      id: 'wanderer_root',
      speaker: 'The Shadow Wanderer',
      text: 'The colossi walk across the forbidden lands... majestic and ancient. Yet to resurrect what was lost, their stone hearts must be pierced.',
      responses: [
        { text: 'How do you pinpoint their glowing vital sigils?', nextNodeId: 'wanderer_sigil_glow' },
        { text: 'Is there another way without destroying them?', nextNodeId: 'wanderer_moral_burden' },
        { text: 'Farewell, Wanderer.', nextNodeId: 'wanderer_farewell' }
      ]
    });

    tree.addNode({
      id: 'wanderer_sigil_glow',
      speaker: 'The Shadow Wanderer',
      text: 'Raise the Ancient Sword of Light into the sunbeam. The reflected light focuses directly upon their weakest armor seam.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'wanderer_root' }]
    });

    tree.addNode({
      id: 'wanderer_moral_burden',
      speaker: 'The Shadow Wanderer',
      text: 'None. A terrible price for a desperate wish. Every colossus that falls darkens the spirit of the world.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'wanderer_root' }]
    });

    tree.addNode({
      id: 'wanderer_farewell',
      speaker: 'The Shadow Wanderer',
      text: 'May the wind carry your prayers.',
      responses: []
    });

    return tree;
  }
}

export class TitanArchitectDaedalusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('daedalus_root');

    tree.addNode({
      id: 'daedalus_root',
      speaker: 'Daedalus, Master Titan Artisan',
      text: 'Behold the culmination of celestial engineering! Stone, basalt, and celestial ether forged into living guardians to protect the planetary seal.',
      responses: [
        { text: 'What fuels the perpetual motion of the Colossi?', nextNodeId: 'daedalus_core_energy' },
        { text: 'Can the Colossi be reprogrammed?', nextNodeId: 'daedalus_reprogram_info' },
        { text: 'Honor the craft, Daedalus.', nextNodeId: 'daedalus_farewell' }
      ]
    });

    tree.addNode({
      id: 'daedalus_core_energy',
      speaker: 'Daedalus, Master Titan Artisan',
      text: 'Each colossus harbors a fragment of a dying star at its center, channeling nuclear fusion into kinetic motion.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'daedalus_root' }]
    });

    tree.addNode({
      id: 'daedalus_reprogram_info',
      speaker: 'Daedalus, Master Titan Artisan',
      text: 'Insert the Master Titan Key into their crown aperture to restore original guardian peaceful protocols.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'daedalus_root' }]
    });

    tree.addNode({
      id: 'daedalus_farewell',
      speaker: 'Daedalus, Master Titan Artisan',
      text: 'Build for eternity.',
      responses: []
    });

    return tree;
  }
}
