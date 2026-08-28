/**
 * Quest.ts
 * Quest state model and objective tracking definitions.
 */

export enum QuestState {
  NOT_STARTED = 'NotStarted',
  ACTIVE = 'Active',
  COMPLETED = 'Completed',
  FAILED = 'Failed'
}

export interface QuestObjective {
  id: string;
  description: string;
  targetCount: number;
  currentCount: number;
  isCompleted: boolean;
}

export class Quest {
  public id: string;
  public title: string;
  public description: string;
  public state: QuestState = QuestState.NOT_STARTED;
  public objectives: QuestObjective[] = [];
  public rewardGold: number = 100;
  public rewardXP: number = 250;
  public rewardItemIds: string[] = [];

  constructor(id: string, title: string, description: string) {
    this.id = id;
    this.title = title;
    this.description = description;
  }

  public addObjective(id: string, description: string, targetCount: number = 1): this {
    this.objectives.push({
      id,
      description,
      targetCount,
      currentCount: 0,
      isCompleted: false
    });
    return this;
  }

  public progressObjective(objectiveId: string, amount: number = 1): boolean {
    const obj = this.objectives.find(o => o.id === objectiveId);
    if (!obj || obj.isCompleted) return false;

    obj.currentCount = Math.min(obj.targetCount, obj.currentCount + amount);
    if (obj.currentCount >= obj.targetCount) {
      obj.isCompleted = true;
    }

    this.checkCompletion();
    return true;
  }

  private checkCompletion(): void {
    if (this.objectives.every(o => o.isCompleted)) {
      this.state = QuestState.COMPLETED;
    }
  }
}
