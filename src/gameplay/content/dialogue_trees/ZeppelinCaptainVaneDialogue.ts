/**
 * ZeppelinCaptainVaneDialogue.ts & HighAltitudeAeronautDialogue.ts
 * Sky Pirate Zeppelin Aeronautics and Stratospheric Balloon Explorations.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ZeppelinCaptainVaneDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('vane_root');

    tree.addNode({
      id: 'vane_root',
      speaker: 'Captain Vane of the Skystormer',
      text: 'All hands to the riggings! The trade winds blow fierce at three thousand cubits. Seeking passage aboard the flagship?',
      responses: [
        { text: 'How do you fend off Cloud Leviathans?', nextNodeId: 'vane_leviathan_tactics' },
        { text: 'Chart a course to the Floating Aether Sanctuary.', nextNodeId: 'vane_flight_booking' },
        { text: 'Clear skies, Captain.', nextNodeId: 'vane_farewell' }
      ]
    });

    tree.addNode({
      id: 'vane_leviathan_tactics',
      speaker: 'Captain Vane of the Skystormer',
      text: 'Heavy brass harpoons linked to electrical lightning generators. One shock to their gills sends them diving back into the cloud layer.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vane_root' }]
    });

    tree.addNode({
      id: 'vane_flight_booking',
      speaker: 'Captain Vane of the Skystormer',
      text: '200 gold coins and a barrel of lubricating whale oil for the steam propellers. We cast off at dawn!',
      responses: [{ text: 'Back to topics.', nextNodeId: 'vane_root' }]
    });

    tree.addNode({
      id: 'vane_farewell',
      speaker: 'Captain Vane of the Skystormer',
      text: 'Keep your eyes on the horizon.',
      responses: []
    });

    return tree;
  }
}

export class HighAltitudeAeronautDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('aeronaut_root');

    tree.addNode({
      id: 'aeronaut_root',
      speaker: 'Professor Horace the Aeronaut',
      text: 'Fascinating! The barometric mercury column dropped three inches as we ascended through the troposphere. Look at the curvature of the world!',
      responses: [
        { text: 'Teach me how to navigate using thermal updrafts.', nextNodeId: 'aeronaut_thermal_guide' },
        { text: 'Have you seen the legendary Golden Sky Castle?', nextNodeId: 'aeronaut_sky_castle_lore' },
        { text: 'Safe ballooning, Professor.', nextNodeId: 'aeronaut_farewell' }
      ]
    });

    tree.addNode({
      id: 'aeronaut_thermal_guide',
      speaker: 'Professor Horace the Aeronaut',
      text: 'Look for rising cumulus clouds over sun-warmed valleys. Ride the warm updraft spiraling upward to gain altitude without burning fuel.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aeronaut_root' }]
    });

    tree.addNode({
      id: 'aeronaut_sky_castle_lore',
      speaker: 'Professor Horace the Aeronaut',
      text: 'Through my telescope, I caught a glimpse of golden spires resting atop a perpetual thunderhead. It drifts along the northern jetstream.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'aeronaut_root' }]
    });

    tree.addNode({
      id: 'aeronaut_farewell',
      speaker: 'Professor Horace the Aeronaut',
      text: 'May the winds always be at your back.',
      responses: []
    });

    return tree;
  }
}
