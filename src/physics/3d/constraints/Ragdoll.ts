/**
 * Ragdoll.ts
 * Procedural Humanoid Ragdoll Generator assembling rigid bodies and joints.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { RigidBody3D, BodyType3D } from '../RigidBody3D';
import { CapsuleCollider3D } from '../CapsuleCollider3D';
import { BallSocketJoint3D, HingeJoint3D } from './BallSocketJoint3D';
import { Constraint3D } from './Constraint3D';

export class Ragdoll {
  public bodies: RigidBody3D[] = [];
  public constraints: Constraint3D[] = [];

  // Key body parts
  public head!: RigidBody3D;
  public torso!: RigidBody3D;
  public pelvis!: RigidBody3D;
  public leftUpperArm!: RigidBody3D;
  public rightUpperArm!: RigidBody3D;
  public leftUpperLeg!: RigidBody3D;
  public rightUpperLeg!: RigidBody3D;

  public build(rootPos: Vector3): void {
    // 1. Create Pelvis
    this.pelvis = new RigidBody3D(BodyType3D.DYNAMIC, 15);
    this.pelvis.position.copy(rootPos).add(new Vector3(0, 0.9, 0));
    this.pelvis.collider = new CapsuleCollider3D(0.18, 0.3);
    this.bodies.push(this.pelvis);

    // 2. Create Torso
    this.torso = new RigidBody3D(BodyType3D.DYNAMIC, 20);
    this.torso.position.copy(rootPos).add(new Vector3(0, 1.3, 0));
    this.torso.collider = new CapsuleCollider3D(0.2, 0.45);
    this.bodies.push(this.torso);

    // Spine Joint (Pelvis -> Torso)
    const spineJoint = new BallSocketJoint3D(this.pelvis, this.torso, new Vector3(0, 0.2, 0), new Vector3(0, -0.2, 0));
    this.constraints.push(spineJoint);

    // 3. Create Head
    this.head = new RigidBody3D(BodyType3D.DYNAMIC, 5);
    this.head.position.copy(rootPos).add(new Vector3(0, 1.7, 0));
    this.head.collider = new CapsuleCollider3D(0.14, 0.2);
    this.bodies.push(this.head);

    // Neck Joint (Torso -> Head)
    const neckJoint = new BallSocketJoint3D(this.torso, this.head, new Vector3(0, 0.25, 0), new Vector3(0, -0.15, 0));
    this.constraints.push(neckJoint);
  }
}
