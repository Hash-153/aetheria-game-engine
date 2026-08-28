/**
 * SkeletalRig.ts
 * Skeletal hierarchy container with bone lookups and skinning matrix palette extraction.
 */

import { Bone } from './Bone';
import { Matrix4 } from '../../core/math/Matrix4';

export class SkeletalRig {
  public rootBone: Bone;
  public bones: Bone[] = [];
  public boneMap = new Map<string, Bone>();
  public skinningMatrices: Float32Array;

  constructor(rootBone: Bone) {
    this.rootBone = rootBone;
    this.collectBones(rootBone);
    this.skinningMatrices = new Float32Array(this.bones.length * 16);
  }

  private collectBones(bone: Bone): void {
    this.bones.push(bone);
    this.boneMap.set(bone.name, bone);
    for (let i = 0; i < bone.children.length; i++) {
      this.collectBones(bone.children[i]);
    }
  }

  public getBone(name: string): Bone | undefined {
    return this.boneMap.get(name);
  }

  public updateSkinningMatrices(): void {
    this.rootBone.updateWorldMatrix();

    for (let i = 0; i < this.bones.length; i++) {
      const bone = this.bones[i];
      const skinMat = new Matrix4().copy(bone.worldMatrix).multiply(bone.inverseBindMatrix);
      this.skinningMatrices.set(skinMat.elements, i * 16);
    }
  }
}
