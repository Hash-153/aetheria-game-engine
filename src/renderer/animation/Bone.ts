/**
 * Bone.ts
 * Skeletal joint node in bone hierarchy.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { Matrix4 } from '../../core/math/Matrix4';

export class Bone {
  public name: string;
  public parent: Bone | null = null;
  public children: Bone[] = [];

  public localPosition: Vector3 = new Vector3();
  public localRotation: Quaternion = new Quaternion();
  public localScale: Vector3 = new Vector3(1, 1, 1);

  public localMatrix = new Matrix4();
  public worldMatrix = new Matrix4();
  public inverseBindMatrix = new Matrix4();

  constructor(name: string) {
    this.name = name;
  }

  public addChild(child: Bone): void {
    child.parent = this;
    this.children.push(child);
  }

  public updateWorldMatrix(): void {
    this.localMatrix.compose(this.localPosition, this.localRotation, this.localScale);

    if (this.parent) {
      this.worldMatrix.copy(this.parent.worldMatrix).multiply(this.localMatrix);
    } else {
      this.worldMatrix.copy(this.localMatrix);
    }

    for (let i = 0; i < this.children.length; i++) {
      this.children[i].updateWorldMatrix();
    }
  }
}
