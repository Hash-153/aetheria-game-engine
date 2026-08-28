/**
 * BlacksmithTorvinDialogue.ts & AlchemistElenaDialogue.ts
 * Branching Merchant Dialogues, Blacksmith Forge Lore, and Alchemy Formula Secrets.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class BlacksmithTorvinDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('torvin_root');

    tree.addNode({
      id: 'torvin_root',
      speaker: 'Torvin Ironbrow',
      text: 'Need cold steel or reinforced plate? The forge is roaring hot.',
      responses: [
        { text: 'Can you reforged my weapon?', nextNodeId: 'torvin_reforge_info' },
        { text: 'What metals do you work with?', nextNodeId: 'torvin_metals_info' },
        { text: 'Just browsing your wares.', nextNodeId: 'torvin_farewell' }
      ]
    });

    tree.addNode({
      id: 'torvin_reforge_info',
      speaker: 'Torvin Ironbrow',
      text: 'Bring me 100 gold and some astral dust, and I will reshape the enchantments on any blade in your pack.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'torvin_root' }]
    });

    tree.addNode({
      id: 'torvin_metals_info',
      speaker: 'Torvin Ironbrow',
      text: 'Standard iron, dwarven mithril, volcanic obsidian, and star-forged adamantine.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'torvin_root' }]
    });

    tree.addNode({
      id: 'torvin_farewell',
      speaker: 'Torvin Ironbrow',
      text: 'Keep your edges sharp and your shield high.',
      responses: []
    });

    return tree;
  }
}

export class AlchemistElenaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('elena_root');

    tree.addNode({
      id: 'elena_root',
      speaker: 'Elena the Herbalist',
      text: 'Ah, mind the cauldrons! What remedies or reagents seek you today?',
      responses: [
        { text: 'Teach me the art of potion brewing.', nextNodeId: 'elena_brewing_tips' },
        { text: 'Do you have healing draughts for sale?', nextNodeId: 'elena_shop_hint' },
        { text: 'Goodbye, Elena.', nextNodeId: 'elena_farewell' }
      ]
    });

    tree.addNode({
      id: 'elena_brewing_tips',
      speaker: 'Elena the Herbalist',
      text: 'Keep the flame steady between 90 and 110 degrees Celsius. Let it overheat, and the herbs will combust into caustic smoke!',
      responses: [{ text: 'Thank you for the advice.', nextNodeId: 'elena_root' }]
    });

    tree.addNode({
      id: 'elena_shop_hint',
      speaker: 'Elena the Herbalist',
      text: 'I always keep a batch of minor and greater rejuvenation draughts on the shelf.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'elena_root' }]
    });

    tree.addNode({
      id: 'elena_farewell',
      speaker: 'Elena the Herbalist',
      text: 'Walk softly in the forest; nature provides if you know where to look.',
      responses: []
    });

    return tree;
  }
}
