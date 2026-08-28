/**
 * Particle.ts
 * Individual particle state representation.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';
import { IPoolable } from '../../core/collections/ObjectPool';

export class Particle implements IPoolable {
  public position: Vector2 = new Vector2();
  public velocity: Vector2 = new Vector2();
  public acceleration: Vector2 = new Vector2();

  public color: Color = new Color(1, 1, 1, 1);
  public startColor: Color = new Color(1, 1, 1, 1);
  public endColor: Color = new Color(1, 1, 1, 0);

  public size: number = 4;
  public startSize: number = 4;
  public endSize: number = 0;

  public rotation: number = 0;
  public angularVelocity: number = 0;

  public life: number = 0;
  public maxLife: number = 1.0;
  public active: boolean = false;

  public reset(): void {
    this.position.set(0, 0);
    this.velocity.set(0, 0);
    this.acceleration.set(0, 0);
    this.color.set(1, 1, 1, 1);
    this.startColor.set(1, 1, 1, 1);
    this.endColor.set(1, 1, 1, 0);
    this.size = 4;
    this.startSize = 4;
    this.endSize = 0;
    this.rotation = 0;
    this.angularVelocity = 0;
    this.life = 0;
    this.maxLife = 1.0;
    this.active = false;
  }
}
