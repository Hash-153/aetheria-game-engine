/**
 * ExperienceSystem.ts
 * RPG Level progression, XP scaling curve, and skill point allocation.
 */

import { Component } from '../../core/ecs/Component';

export class ExperienceSystem implements Component {
  public level: number = 1;
  public currentXP: number = 0;
  public nextLevelXP: number = 100;
  public skillPoints: number = 0;

  public addXP(amount: number): boolean {
    this.currentXP += amount;
    let leveledUp = false;

    while (this.currentXP >= this.nextLevelXP) {
      this.currentXP -= this.nextLevelXP;
      this.level++;
      this.skillPoints += 1;
      this.nextLevelXP = Math.floor(100 * Math.pow(1.25, this.level - 1));
      leveledUp = true;
    }

    return leveledUp;
  }
}
