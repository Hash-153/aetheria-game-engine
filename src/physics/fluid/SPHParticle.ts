/**
 * SPHParticle.ts
 * Physical state of a fluid particle in SPH simulation.
 */

import { Vector2 } from '../../core/math/Vector2';

export class SPHParticle {
  public id: number;
  public position: Vector2 = new Vector2();
  public velocity: Vector2 = new Vector2();
  public acceleration: Vector2 = new Vector2();
  public force: Vector2 = new Vector2();

  public density: number = 0;
  public pressure: number = 0;
  public mass: number = 1.0;

  constructor(id: number, x: number = 0, y: number = 0) {
    this.id = id;
    this.position.set(x, y);
  }
}
