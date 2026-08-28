/**
 * CharacterStats.ts
 * Core character attributes, current/max vitals, and modifier evaluations.
 */

import { Component } from '../../core/ecs/Component';

export class CharacterStats implements Component {
  // Vitals
  public health: number = 100;
  public maxHealth: number = 100;
  public mana: number = 50;
  public maxMana: number = 50;
  public stamina: number = 100;
  public maxStamina: number = 100;

  // Combat Stats
  public attackPower: number = 15;
  public defensePower: number = 5;
  public criticalChance: number = 0.05; // 5%
  public criticalMultiplier: number = 1.5;
  public moveSpeed: number = 160;

  // Poise & Stagger
  public poise: number = 50;
  public maxPoise: number = 50;
  public isStaggered: boolean = false;
  public staggerDuration: number = 0.8;
  public staggerTimer: number = 0;

  public isDead: boolean = false;

  public takeDamage(amount: number): boolean {
    if (this.isDead) return false;
    this.health = Math.max(0, this.health - amount);
    if (this.health <= 0) {
      this.isDead = true;
    }
    return this.isDead;
  }

  public heal(amount: number): void {
    if (this.isDead) return;
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  public useMana(amount: number): boolean {
    if (this.mana >= amount) {
      this.mana -= amount;
      return true;
    }
    return false;
  }

  public useStamina(amount: number): boolean {
    if (this.stamina >= amount) {
      this.stamina -= amount;
      return true;
    }
    return false;
  }

  public update(deltaTime: number): void {
    if (this.isDead) return;

    // Regenerate stamina and mana
    this.stamina = Math.min(this.maxStamina, this.stamina + 25 * deltaTime);
    this.mana = Math.min(this.maxMana, this.mana + 5 * deltaTime);

    // Stagger recovery
    if (this.isStaggered) {
      this.staggerTimer -= deltaTime;
      if (this.staggerTimer <= 0) {
        this.isStaggered = false;
        this.poise = this.maxPoise;
      }
    } else {
      this.poise = Math.min(this.maxPoise, this.poise + 15 * deltaTime);
    }
  }
}
