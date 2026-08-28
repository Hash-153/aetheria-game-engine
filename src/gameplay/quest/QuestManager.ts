/**
 * QuestManager.ts
 * Quest journal and objective progress dispatcher.
 */

import { Component } from '../../core/ecs/Component';
import { Quest, QuestState } from './Quest';
import { EventBus } from '../../core/events/EventBus';

export class QuestManager implements Component {
  public activeQuests: Quest[] = [];
  public completedQuests: Quest[] = [];

  public startQuest(quest: Quest): boolean {
    if (this.activeQuests.some(q => q.id === quest.id) || this.completedQuests.some(q => q.id === quest.id)) {
      return false;
    }
    quest.state = QuestState.ACTIVE;
    this.activeQuests.push(quest);
    EventBus.global.emit('quest:started', { questId: quest.id });
    return true;
  }

  public reportProgress(objectiveId: string, amount: number = 1): void {
    for (let i = this.activeQuests.length - 1; i >= 0; i--) {
      const q = this.activeQuests[i];
      const progressed = q.progressObjective(objectiveId, amount);

      if (progressed) {
        const obj = q.objectives.find(o => o.id === objectiveId)!;
        EventBus.global.emit('quest:objective_progress', {
          questId: q.id,
          objectiveId,
          current: obj.currentCount,
          total: obj.targetCount
        });

        if (q.state === QuestState.COMPLETED) {
          this.activeQuests.splice(i, 1);
          this.completedQuests.push(q);
          EventBus.global.emit('quest:completed', {
            questId: q.id,
            rewardXp: q.rewardXP,
            rewardGold: q.rewardGold
          });
        }
      }
    }
  }
}
