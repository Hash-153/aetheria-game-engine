/**
 * FerrymanCharonDialogue.ts & TartarusJudgeMinosDialogue.ts
 * Underworld Ferryman Charon and Tartarus Magistrate Minos Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class FerrymanCharonDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('charon_root');

    tree.addNode({
      id: 'charon_root',
      speaker: 'Charon, Ferryman of the River Styx',
      text: '...A living breath ripples the dark water. The toll across the Styx is one silver Obol placed beneath the tongue.',
      responses: [
        { text: 'I offer this minted Underworld Obol.', nextNodeId: 'charon_accept_toll' },
        { text: 'What happens to souls who cannot pay the toll?', nextNodeId: 'charon_wandering_souls_lore' },
        { text: 'I shall not cross yet, Ferryman.', nextNodeId: 'charon_farewell' }
      ]
    });

    tree.addNode({
      id: 'charon_accept_toll',
      speaker: 'Charon, Ferryman of the River Styx',
      text: '[CREAK] Step aboard the skiff. Touch not the black waters, lest the weeping spirits drag your consciousness down forever.',
      responses: [{ text: 'I am ready for the passage.', nextNodeId: 'charon_farewell' }]
    });

    tree.addNode({
      id: 'charon_wandering_souls_lore',
      speaker: 'Charon, Ferryman of the River Styx',
      text: 'They wander the misty banks for a hundred years, their memories eroding into grey mist until they forget who they once were.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'charon_root' }]
    });

    tree.addNode({
      id: 'charon_farewell',
      speaker: 'Charon, Ferryman of the River Styx',
      text: 'The oars pull onward through the silence.',
      responses: []
    });

    return tree;
  }
}

export class TartarusJudgeMinosDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('minos_judge_root');

    tree.addNode({
      id: 'minos_judge_root',
      speaker: 'Minos, Chief Magistrate of Tartarus',
      text: 'Silence in the hall of judgment! The Book of Deeds lies open before this tribunal. Step forward to receive your cosmic verdict.',
      responses: [
        { text: 'Present the Seal of Valor and Heroic Deeds.', nextNodeId: 'minos_verdict_elysium' },
        { text: 'How are souls allocated between Elysium and Tartarus?', nextNodeId: 'minos_judgment_rules' },
        { text: 'I submit to righteous justice.', nextNodeId: 'minos_farewell' }
      ]
    });

    tree.addNode({
      id: 'minos_verdict_elysium',
      speaker: 'Minos, Chief Magistrate of Tartarus',
      text: 'The golden quill inscribes your name in the Elysian Registry! You are granted immunity to necrotic curses and +25% Holy Spell Power.',
      responses: [{ text: 'I honor the tribunal.', nextNodeId: 'minos_farewell' }]
    });

    tree.addNode({
      id: 'minos_judgment_rules',
      speaker: 'Minos, Chief Magistrate of Tartarus',
      text: 'Tyrants and murderers are bound in Tartarus chains. Those of balanced deeds walk the Asphodel Meadows. Heroes ascend to Elysium.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'minos_judge_root' }]
    });

    tree.addNode({
      id: 'minos_farewell',
      speaker: 'Minos, Chief Magistrate of Tartarus',
      text: 'Justice is immutable across life and death.',
      responses: []
    });

    return tree;
  }
}
