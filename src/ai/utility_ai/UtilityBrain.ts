/**
 * UtilityBrain.ts
 * Master Utility AI Decision Selector with hysteresis momentum and action history.
 */

import { UtilityAction } from './UtilityAction';

export class UtilityBrain<TContext = any> {
  public actions: UtilityAction<TContext>[] = [];
  public currentAction: UtilityAction<TContext> | null = null;
  public momentumBonus: number = 0.15; // Prevents flip-flopping between similar scoring actions

  public addAction(action: UtilityAction<TContext>): this {
    this.actions.push(action);
    return this;
  }

  public update(context: TContext, deltaTime: number): void {
    let highestScore = -1;
    let bestAction: UtilityAction<TContext> | null = null;

    for (const action of this.actions) {
      let score = action.evaluateScore(context);

      // Apply hysteresis momentum bonus if this was the active action
      if (action === this.currentAction) {
        score += this.momentumBonus;
      }

      if (score > highestScore) {
        highestScore = score;
        bestAction = action;
      }
    }

    this.currentAction = bestAction;

    if (this.currentAction) {
      this.currentAction.execute(context, deltaTime);
    }
  }
}
