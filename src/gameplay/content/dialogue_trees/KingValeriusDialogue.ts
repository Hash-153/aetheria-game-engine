/**
 * KingValeriusDialogue.ts & ArchonOfLightDialogue.ts
 * Climactic Final Boss Confrontation and Celestial Patron Dialogue Trees.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class KingValeriusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('valerius_root');

    tree.addNode({
      id: 'valerius_root',
      speaker: 'Lich King Valerius',
      text: 'You stand before the sovereign of eternity. You believe your crude celestial keystones can halt the inevitable march of decay?',
      responses: [
        { text: 'Your tyranny ends today, Valerius!', nextNodeId: 'valerius_defiance' },
        { text: 'Why did you corrupt the sacred fonts?', nextNodeId: 'valerius_motivation' },
        { text: 'Join forces with me instead.', nextNodeId: 'valerius_dark_pact' }
      ]
    });

    tree.addNode({
      id: 'valerius_defiance',
      speaker: 'Lich King Valerius',
      text: 'Brave words from a fragile creature of flesh and bone. Let us see if your spirit survives the frost of the void!',
      responses: [{ text: '[Initiate Combat]', nextNodeId: 'valerius_combat_start' }]
    });

    tree.addNode({
      id: 'valerius_motivation',
      speaker: 'Lich King Valerius',
      text: 'The celestial gods abandoned this world to wither! I gave humanity immortality—unending, painless, beyond death.',
      responses: [
        { text: 'That is not life; it is a cursed existence.', nextNodeId: 'valerius_defiance' },
        { text: 'Perhaps you are right...', nextNodeId: 'valerius_dark_pact' }
      ]
    });

    tree.addNode({
      id: 'valerius_dark_pact',
      speaker: 'Lich King Valerius',
      text: 'A pragmatist. Kneel, pledge your loyalty to the Void, and rule at my side as the Death Harbinger.',
      responses: [{ text: 'I accept the dark power.', nextNodeId: 'valerius_ending_void' }]
    });

    tree.addNode({
      id: 'valerius_combat_start',
      speaker: 'Lich King Valerius',
      text: 'Arise, champions of the buried! Feast upon their marrow!',
      responses: []
    });

    tree.addNode({
      id: 'valerius_ending_void',
      speaker: 'Lich King Valerius',
      text: 'It is done. Together, we shall extinguish the sun.',
      responses: []
    });

    return tree;
  }
}

export class ArchonOfLightDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('archon_root');

    tree.addNode({
      id: 'archon_root',
      speaker: 'Celestial Archon Aurelia',
      text: 'Mortal champion, the stars shine upon your deeds. The balance teeters upon the edge of the abyss.',
      responses: [
        { text: 'Bestow your blessing upon my blade.', nextNodeId: 'archon_blessing' },
        { text: 'What lies beyond the Void Rift?', nextNodeId: 'archon_void_truth' }
      ]
    });

    tree.addNode({
      id: 'archon_blessing',
      speaker: 'Celestial Archon Aurelia',
      text: 'Receive the Dawnbringer aura: all your holy abilities shall scorch undead legions with double fervor.',
      responses: []
    });

    tree.addNode({
      id: 'archon_void_truth',
      speaker: 'Celestial Archon Aurelia',
      text: 'The void is the echo of uncreated realities. Only a heart anchored in unwavering purpose can survive its pull.',
      responses: []
    });

    return tree;
  }
}
