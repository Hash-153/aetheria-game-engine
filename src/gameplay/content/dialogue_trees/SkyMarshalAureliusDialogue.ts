/**
 * SkyMarshalAureliusDialogue.ts & GliderEngineerTaliaDialogue.ts
 * Sky Marshal Aurelius and Glider Engineer Talia Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class SkyMarshalAureliusDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('aurelius_marshal_root');

    tree.addNode({
      id: 'aurelius_marshal_root',
      speaker: 'Sky Marshal Aurelius of the Grand Stratosphere Fleet',
      text: '[WHOOSH... WIND] Keep that rudder steady! We are cruising at ten thousand feet through the jet stream corridor. Man the deck cannons!',
      responses: [
        { text: 'How do you command dreadnought airships in heavy turbulence?', nextNodeId: 'aurelius_airship_command' },
        { text: 'Teach me the Stratospheric Jet Stream Navigation route.', nextNodeId: 'aurelius_jet_stream_teach' },
        { text: 'Clear skies to your fleet, Marshal.', nextNodeId: 'aurelius_farewell' }
      ]
    });

    tree.addNode({
      id: 'aurelius_airship_command',
      speaker: 'Sky Marshal Aurelius of the Grand Stratosphere Fleet',
      text: 'Trim the aileron gas cells symmetrically. Pitch thirty degrees down when diving into the cloud vortex to generate maximum aerodynamic kinetic momentum.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aurelius_marshal_root' }]
    });

    tree.addNode({
      id: 'aurelius_jet_stream_teach',
      speaker: 'Sky Marshal Aurelius of the Grand Stratosphere Fleet',
      text: 'Ride the boundary layer between warm tropical thermals and polar air currents. Triples cruising speed while reducing engine steam fuel consumption to zero.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aurelius_marshal_root' }]
    });

    tree.addNode({
      id: 'aurelius_farewell',
      speaker: 'Sky Marshal Aurelius of the Grand Stratosphere Fleet',
      text: 'The sky is our sovereign domain.',
      responses: []
    });

    return tree;
  }
}

export class GliderEngineerTaliaDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('talia_glider_root');

    tree.addNode({
      id: 'talia_glider_root',
      speaker: 'Talia, Master Aeronaut & Glider Architect',
      text: 'Examine the camber of this silk aerofoil wing! When air speeds across the upper curved surface, the pressure differential creates pure Bernoulli lift!',
      responses: [
        { text: 'How do you soar indefinitely inside thermal cloud updrafts?', nextNodeId: 'talia_thermal_soar_teach' },
        { text: 'Sell me your Wingsuit of the Sky Titan.', nextNodeId: 'talia_wingsuit_buy' },
        { text: 'Keep soaring high, Talia.', nextNodeId: 'talia_farewell' }
      ]
    });

    tree.addNode({
      id: 'talia_thermal_soar_teach',
      speaker: 'Talia, Master Aeronaut & Glider Architect',
      text: 'Bank into a fifteen-degree left turn upon entering the cumulus cloud core. Spiral upward with the warm rising air column to gain two thousand feet of altitude effortlessly.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'talia_glider_root' }]
    });

    tree.addNode({
      id: 'talia_wingsuit_buy',
      speaker: 'Talia, Master Aeronaut & Glider Architect',
      text: 'Stitched from reinforced spider silk and carbon spars. Grants infinite gliding capability and negates 100% of all falling damage. 3100 gold.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'talia_glider_root' }]
    });

    tree.addNode({
      id: 'talia_farewell',
      speaker: 'Talia, Master Aeronaut & Glider Architect',
      text: 'Fly free among the clouds.',
      responses: []
    });

    return tree;
  }
}
