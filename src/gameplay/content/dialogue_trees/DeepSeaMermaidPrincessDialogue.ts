/**
 * DeepSeaMermaidPrincessDialogue.ts & AbyssalSubmarinerDialogue.ts
 * Sunken Coral Kingdom Merfolk Royalty and Steampunk Bathysphere Submariner Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class DeepSeaMermaidPrincessDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('nerida_root');

    tree.addNode({
      id: 'nerida_root',
      speaker: 'Princess Nerida of the Coral Spires',
      text: 'Surface dweller! How did you descend into the abyssal trench without the blessing of the Tidal Pearl?',
      responses: [
        { text: 'I hold the Water Keystone to heal the coral reefs.', nextNodeId: 'nerida_keystone_offer' },
        { text: 'Teach me the Siren Song of Calming Waters.', nextNodeId: 'nerida_song_info' },
        { text: 'Swim in harmony, Princess.', nextNodeId: 'nerida_farewell' }
      ]
    });

    tree.addNode({
      id: 'nerida_keystone_offer',
      speaker: 'Princess Nerida of the Coral Spires',
      text: 'The glowing light returns to our anemone gardens! Take this Prismatic Black Pearl. It grants infinite water breathing and swift swim speed.',
      responses: [{ text: 'Thank you, Princess Nerida.', nextNodeId: 'nerida_farewell' }]
    });

    tree.addNode({
      id: 'nerida_song_info',
      speaker: 'Princess Nerida of the Coral Spires',
      text: 'Hum at the harmonic frequency of ocean currents. It puts furious sea serpents into peaceful slumber for 30 seconds.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'nerida_root' }]
    });

    tree.addNode({
      id: 'nerida_farewell',
      speaker: 'Princess Nerida of the Coral Spires',
      text: 'May the tides protect your voyage.',
      responses: []
    });

    return tree;
  }
}

export class AbyssalSubmarinerDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('submariner_root');

    tree.addNode({
      id: 'submariner_root',
      speaker: 'Captain Barnaby of the Nautilus',
      text: 'Hull pressure at 95 atmospheres! Keep those rivet welds tight! Looking for a deep dive in the brass bathysphere?',
      responses: [
        { text: 'How do you survive the crushing ocean depth?', nextNodeId: 'submariner_pressure_guide' },
        { text: 'Sell me your high-intensity quartz searchlight.', nextNodeId: 'submariner_light_buy' },
        { text: 'Watch the pressure gauges, Barnaby.', nextNodeId: 'submariner_farewell' }
      ]
    });

    tree.addNode({
      id: 'submariner_pressure_guide',
      speaker: 'Captain Barnaby of the Nautilus',
      text: 'Double-walled cast iron hulls reinforced with pneumatic steam dampeners. And never surface too fast, or the decompression sickness will get you!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'submariner_root' }]
    });

    tree.addNode({
      id: 'submariner_light_buy',
      speaker: 'Captain Barnaby of the Nautilus',
      text: 'This searchlight cuts right through abyssal silt and illuminates hydrothermal vents up to 80 meters. 120 gold coins.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'submariner_root' }]
    });

    tree.addNode({
      id: 'submariner_farewell',
      speaker: 'Captain Barnaby of the Nautilus',
      text: 'Blow the ballast tanks!',
      responses: []
    });

    return tree;
  }
}
