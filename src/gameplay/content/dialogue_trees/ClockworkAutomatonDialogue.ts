/**
 * ClockworkAutomatonDialogue.ts & TimeKeeperChronoDialogue.ts
 * Titan Machine Core AI and Chronomancer Temporal Paradox Parleys.
 */

import { DialogueTree, DialogueNode } from '../../quest/DialogueTree';

export class ClockworkAutomatonDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('unit709_root');

    tree.addNode({
      id: 'unit709_root',
      speaker: 'Sentinel Unit-709',
      text: '[BEEP-CLICK] Identity verification in progress... Biological entity detected. State administrative access code.',
      responses: [
        { text: 'Override Code: TITAN-PRIME-001.', nextNodeId: 'unit709_override_success' },
        { text: 'What is the status of the Great Cog Mechanism?', nextNodeId: 'unit709_status_query' },
        { text: 'Power down, automaton.', nextNodeId: 'unit709_farewell' }
      ]
    });

    tree.addNode({
      id: 'unit709_override_success',
      speaker: 'Sentinel Unit-709',
      text: '[CHIME] Override acknowledged. Hostility protocols deactivated. Machine core standing by for maintenance commands.',
      responses: [{ text: 'Disarm the steam pressure traps.', nextNodeId: 'unit709_traps_disarm' }]
    });

    tree.addNode({
      id: 'unit709_traps_disarm',
      speaker: 'Sentinel Unit-709',
      text: 'Steam valves set to safe venting cycle. Main gear train unlocked.',
      responses: [{ text: 'Excellent.', nextNodeId: 'unit709_farewell' }]
    });

    tree.addNode({
      id: 'unit709_status_query',
      speaker: 'Sentinel Unit-709',
      text: 'Mainspring tension: 87.4%. Gear alignment error: 0.002mm. Operational status: NOMINAL.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'unit709_root' }]
    });

    tree.addNode({
      id: 'unit709_farewell',
      speaker: 'Sentinel Unit-709',
      text: '[WHIRR] Resuming perimeter surveillance routine.',
      responses: []
    });

    return tree;
  }
}

export class TimeKeeperChronoDialogue {
  public static buildTree(): DialogueTree {
    const tree = new DialogueTree('chrono_root');

    tree.addNode({
      id: 'chrono_root',
      speaker: 'Chronomancer Chronos',
      text: 'Ah, I have been expecting you... yesterday, tomorrow, and right now. The timeline is fraying like frayed velvet.',
      responses: [
        { text: 'Teach me the Chrono Warp incantation.', nextNodeId: 'chrono_warp_info' },
        { text: 'Can we undo the destruction of the Old Kingdom?', nextNodeId: 'chrono_paradox_warning' },
        { text: 'Farewell, Chronos.', nextNodeId: 'chrono_farewell' }
      ]
    });

    tree.addNode({
      id: 'chrono_warp_info',
      speaker: 'Chronomancer Chronos',
      text: 'When lethal damage strikes you, Chrono Warp rewinds your physical position and health to 4 seconds prior. 5 minute cooldown.',
      responses: [{ text: 'Invaluable magic.', nextNodeId: 'chrono_farewell' }]
    });

    tree.addNode({
      id: 'chrono_paradox_warning',
      speaker: 'Chronomancer Chronos',
      text: 'Never! Changing a fixed anchor event in history would shatter the causal fabric of reality into infinite void shards.',
      responses: [{ text: 'Back to topics.', nextNodeId: 'chrono_root' }]
    });

    tree.addNode({
      id: 'chrono_farewell',
      speaker: 'Chronomancer Chronos',
      text: 'Until we meet again... or did we already?',
      responses: []
    });

    return tree;
  }
}
