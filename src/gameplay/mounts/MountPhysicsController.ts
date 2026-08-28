/**
 * MountPhysicsController.ts
 * Four-Legged Kinematics & Mount Acceleration Controller
 * Advanced physics and movement mechanics for terrestrial steeds, aerial gliders, and naval ships.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum MountType {
  WARHORSE = 'warhorse',
  GRIFFIN = 'griffin',
  DRAKE = 'drake',
  DIREWOLF = 'direwolf',
  MECHANOSTRIDER = 'mechanostrider'
}

export interface MountAttributes {
  type: MountType;
  maxSpeed: number;
  acceleration: number;
  turnRate: number;
  staminaMax: number;
  staminaRegen: number;
  gallopMultiplier: number;
  jumpImpulse: number;
}

export class MountPhysicsController {
  public position = new Vector2();
  public velocity = new Vector2();
  public headingAngle: number = 0;
  public currentStamina: number = 100;
  public isGalloping: boolean = false;
  public attributes: MountAttributes;

  constructor(type: MountType = MountType.WARHORSE) {
    this.attributes = this.getDefaultAttributes(type);
    this.currentStamina = this.attributes.staminaMax;
  }

  private getDefaultAttributes(type: MountType): MountAttributes {
    switch (type) {
      case MountType.GRIFFIN:
        return { type, maxSpeed: 380, acceleration: 240, turnRate: 3.8, staminaMax: 150, staminaRegen: 15, gallopMultiplier: 1.6, jumpImpulse: 400 };
      case MountType.DRAKE:
        return { type, maxSpeed: 420, acceleration: 280, turnRate: 3.2, staminaMax: 200, staminaRegen: 12, gallopMultiplier: 1.7, jumpImpulse: 450 };
      case MountType.DIREWOLF:
        return { type, maxSpeed: 340, acceleration: 320, turnRate: 4.5, staminaMax: 120, staminaRegen: 20, gallopMultiplier: 1.5, jumpImpulse: 320 };
      default:
        return { type: MountType.WARHORSE, maxSpeed: 300, acceleration: 200, turnRate: 3.5, staminaMax: 100, staminaRegen: 18, gallopMultiplier: 1.45, jumpImpulse: 280 };
    }
  }

  public update(deltaTime: number, steerInput: number, throttleInput: number, sprintInput: boolean): void {
    // Steer angle
    this.headingAngle += steerInput * this.attributes.turnRate * deltaTime;

    // Gallop stamina handling
    if (sprintInput && this.currentStamina > 0 && throttleInput > 0) {
      this.isGalloping = true;
      this.currentStamina = Math.max(0, this.currentStamina - (20 * deltaTime));
    } else {
      this.isGalloping = false;
      this.currentStamina = Math.min(this.attributes.staminaMax, this.currentStamina + (this.attributes.staminaRegen * deltaTime));
    }

    const speedTarget = throttleInput * this.attributes.maxSpeed * (this.isGalloping ? this.attributes.gallopMultiplier : 1.0);
    const forward = new Vector2(Math.cos(this.headingAngle), Math.sin(this.headingAngle));
    const targetVel = forward.scale(speedTarget);

    this.velocity.lerp(targetVel, Math.min(1.0, this.attributes.acceleration * deltaTime * 0.05));
    this.position.add(this.velocity.clone().scale(deltaTime));
  }

  public dismount(): void {
    this.velocity.set(0, 0);
    this.isGalloping = false;
  }
}
