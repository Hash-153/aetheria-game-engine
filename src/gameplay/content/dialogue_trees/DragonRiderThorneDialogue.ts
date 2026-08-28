/**
 * DragonRiderThorneDialogue.ts & TinkererGimbleDialogue.ts
 * Dragonrider Aerial Lore and Gnomish Engineering Contraptions.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class DragonRiderThorneDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('thorne_root');

    tree.addNode({
      id: 'thorne_root',
      speaker: 'Commander Thorne the Dragonrider',
      text: 'Hear the thunder of drakewings! Only those who possess an unbreakable will can bond with a crimson fire drake.',
      responses: [
        { text: 'How do I bond with an unhatched drake egg?', nextNodeId: 'thorne_egg_bonding' },
        { text: 'Teach me aerial dive-bomb maneuvers.', nextNodeId: 'thorne_aerial_tactics' },
        { text: 'Fly high, Commander.', nextNodeId: 'thorne_farewell' }
      ]
    });

    tree.addNode({
      id: 'thorne_egg_bonding',
      speaker: 'Commander Thorne the Dragonrider',
      text: 'Incubate the egg in pure volcanic magma for seven days, feeding it dragonroot leaves until the shell cracks.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thorne_root' }]
    });

    tree.addNode({
      id: 'thorne_aerial_tactics',
      speaker: 'Commander Thorne the Dragonrider',
      text: 'Fold the wings in high altitude and dive straight toward enemy lines, releasing dragonbreath right before pulling up.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'thorne_root' }]
    });

    tree.addNode({
      id: 'thorne_farewell',
      speaker: 'Commander Thorne the Dragonrider',
      text: 'May the thermals carry you higher than the clouds.',
      responses: []
    });

    return tree;
  }
}

export class TinkererGimbleDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('gimble_root');

    tree.addNode({
      id: 'gimble_root',
      speaker: 'Chief Engineer Gimble Cogsworth',
      text: 'Tick-tock! Mind the gear springs! Need automated spider sentinels or proximity detonators?',
      responses: [
        { text: 'How do clockwork spider drones operate?', nextNodeId: 'gimble_drone_info' },
        { text: 'Sell me your spring-loaded landmines.', nextNodeId: 'gimble_mines_info' },
        { text: 'Goodbye, Gimble.', nextNodeId: 'gimble_farewell' }
      ]
    });

    tree.addNode({
      id: 'gimble_drone_info',
      speaker: 'Chief Engineer Gimble Cogsworth',
      text: 'Wind the brass key thrice, and the spider automaton scuttles forward, firing needle darts at any hostile creature in sight.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'gimble_root' }]
    });

    tree.addNode({
      id: 'gimble_mines_info',
      speaker: 'Chief Engineer Gimble Cogsworth',
      text: 'Bury the trigger plate under dirt; when an ogre steps on it, spring-loaded shrapnel shreds everything in a 5-meter radius.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'gimble_root' }]
    });

    tree.addNode({
      id: 'gimble_farewell',
      speaker: 'Chief Engineer Gimble Cogsworth',
      text: 'Keep your gears well-greased!',
      responses: []
    });

    return tree;
  }
}
