/**
 * PhysicsMaterial2D.ts
 * Physical properties defining surface friction, restitution, and density.
 */

export class PhysicsMaterial2D {
  public density: number;
  public friction: number;
  public restitution: number;

  constructor(density: number = 1.0, friction: number = 0.3, restitution: number = 0.2) {
    this.density = density;
    this.friction = friction;
    this.restitution = restitution;
  }

  public static readonly DEFAULT = Object.freeze(new PhysicsMaterial2D(1.0, 0.3, 0.2));
  public static readonly BOUNCY = Object.freeze(new PhysicsMaterial2D(1.0, 0.2, 0.85));
  public static readonly ICE = Object.freeze(new PhysicsMaterial2D(1.0, 0.05, 0.1));
  public static readonly RUBBER = Object.freeze(new PhysicsMaterial2D(1.2, 0.8, 0.7));
  public static readonly METAL = Object.freeze(new PhysicsMaterial2D(7.8, 0.4, 0.1));
}
