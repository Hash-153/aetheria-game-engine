/**
 * DialogueQuestGraph.test.ts
 * Tests for node-based dialogue branching, prerequisite filtering, and quest milestone triggers.
 */

import { DialogueQuestGraph, DialogueContext } from '../src/gameplay/narrative/DialogueQuestGraph';
import { Assert } from '../src/core/diagnostics/Assert';

export function runDialogueQuestGraphTests(): void {
  console.log('--- Running Dialogue Quest Graph Tests ---');

  const graph = new DialogueQuestGraph();

  graph.addNode({
    id: 'node_intro',
    speakerName: 'Elder Varis',
    speechText: 'Greetings traveler. The Void encroaches upon our borders.',
    options: [
      {
        id: 'opt_ask_threat',
        text: 'Tell me about this threat.',
        targetNodeId: 'node_lore',
      },
      {
        id: 'opt_accept_quest',
        text: 'I will purge the Void beasts. (Requires Level 5)',
        targetNodeId: 'node_quest_start',
        prerequisites: { minLevel: 5 },
        onSelectAction: (ctx) => {
          ctx.questStates.set('quest_void_purge', 'ACTIVE');
        },
      },
    ],
  }, true);

  graph.addNode({
    id: 'node_lore',
    speakerName: 'Elder Varis',
    speechText: 'Centuries ago, the Void Core shattered...',
    options: [
      {
        id: 'opt_back',
        text: 'Let us discuss our next steps.',
        targetNodeId: 'node_intro',
      },
    ],
  });

  graph.addNode({
    id: 'node_quest_start',
    speakerName: 'Elder Varis',
    speechText: 'May the Light guide your blade. Slay 10 Abyssal Fiends.',
    options: [
      {
        id: 'opt_leave',
        text: 'Farewell.',
        targetNodeId: null,
      },
    ],
  });

  // 1. Initial State for low level player (Level 3)
  const lowLevelCtx: DialogueContext = {
    playerLevel: 3,
    questStates: new Map(),
    factionReputations: new Map(),
    activeDialogueNodeId: 'node_intro',
    history: [],
  };

  const optionsLow = graph.getAvailableOptions('node_intro', lowLevelCtx);
  Assert.isTrue(optionsLow.length === 1, 'Level 3 player should only see 1 option');
  Assert.isTrue(optionsLow[0].id === 'opt_ask_threat', 'Expected only lore option for underleveled player');

  // 2. State for qualified player (Level 5)
  const qualifiedCtx: DialogueContext = {
    playerLevel: 5,
    questStates: new Map(),
    factionReputations: new Map(),
    activeDialogueNodeId: 'node_intro',
    history: [],
  };

  const optionsQualified = graph.getAvailableOptions('node_intro', qualifiedCtx);
  Assert.isTrue(optionsQualified.length === 2, 'Level 5 player should see both options');

  // 3. Selection & Trigger Execution
  const nextNode = graph.selectOption('node_intro', 'opt_accept_quest', qualifiedCtx);
  Assert.isTrue(nextNode !== null && nextNode.id === 'node_quest_start', 'Expected transition to quest start node');
  Assert.isTrue(qualifiedCtx.questStates.get('quest_void_purge') === 'ACTIVE', 'Quest state failed to activate');

  console.log('✓ All Dialogue Quest Graph tests passed successfully.');
}
