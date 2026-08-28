/**
 * SeerOfProphecyDialogue.ts & BountyGuildMasterDialogue.ts
 * Ancient Celestial Prophecies and Bounty Hunter Guildmaster Contracts.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class SeerOfProphecyDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('seer_root');

    tree.addNode({
      id: 'seer_root',
      speaker: 'Seer Maeve of the Blind Eye',
      text: 'I see threads of fate converging around your shadow, traveler. What omen do you wish to unravel?',
      responses: [
        { text: 'What do the stars say about the Void Rift?', nextNodeId: 'seer_rift_omen' },
        { text: 'Where lies the final Keystone?', nextNodeId: 'seer_keystone_omen' },
        { text: 'I make my own fate.', nextNodeId: 'seer_farewell' }
      ]
    });

    tree.addNode({
      id: 'seer_rift_omen',
      speaker: 'Seer Maeve of the Blind Eye',
      text: 'A celestial eclipse will drown the sun in purple fire. When the six moons align, the door between dimensions shall shatter.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'seer_root' }]
    });

    tree.addNode({
      id: 'seer_keystone_omen',
      speaker: 'Seer Maeve of the Blind Eye',
      text: 'The Keystone of Light sleeps in the chest of the Astral Sovereign, encased in perpetual starlight.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'seer_root' }]
    });

    tree.addNode({
      id: 'seer_farewell',
      speaker: 'Seer Maeve of the Blind Eye',
      text: 'Walk in twilight, child of fate.',
      responses: []
    });

    return tree;
  }
}

export class BountyGuildMasterDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('bounty_master_root');

    tree.addNode({
      id: 'bounty_master_root',
      speaker: 'Guildmaster Kaelen',
      text: 'Gold for blood, hunter. The bounty board is full of contracts on abominations and rogue warlocks.',
      responses: [
        { text: 'Show me the highest bounty currently listed.', nextNodeId: 'bounty_top_contract' },
        { text: 'What is the extermination license fee?', nextNodeId: 'bounty_license_info' },
        { text: 'Farewell, Kaelen.', nextNodeId: 'bounty_farewell' }
      ]
    });

    tree.addNode({
      id: 'bounty_top_contract',
      speaker: 'Guildmaster Kaelen',
      text: 'The Shadowfang Alpha in the Gloom Mire. It has devoured three merchant convoys this fortnight. 800 gold for its pelt.',
      responses: [{ text: 'Consider it done.', nextNodeId: 'bounty_farewell' }]
    });

    tree.addNode({
      id: 'bounty_license_info',
      speaker: 'Guildmaster Kaelen',
      text: 'Once you claim 10 bounties, the Crown grants you the Master Inquisitor badge, allowing bounty hunting in all 12 realms.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'bounty_master_root' }]
    });

    tree.addNode({
      id: 'bounty_farewell',
      speaker: 'Guildmaster Kaelen',
      text: 'Good hunting. Bring proof of your kills.',
      responses: []
    });

    return tree;
  }
}
