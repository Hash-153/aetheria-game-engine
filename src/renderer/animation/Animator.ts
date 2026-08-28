/**
 * Animator.ts
 * Skeletal Animator component managing playback time, clip transitions, and bone evaluations.
 */

import { Component } from '../../core/ecs/Component';
import { SkeletalRig } from './SkeletalRig';
import { AnimationClip } from './AnimationClip';

export class Animator implements Component {
  public rig: SkeletalRig;
  public clips = new Map<string, AnimationClip>();
  public currentClip: AnimationClip | null = null;
  public currentTime: number = 0;
  public speed: number = 1.0;
  public isPlaying: boolean = true;

  constructor(rig: SkeletalRig) {
    this.rig = rig;
  }

  public addClip(clip: AnimationClip): void {
    this.clips.set(clip.name, clip);
  }

  public play(name: string, restart: boolean = false): void {
    const clip = this.clips.get(name);
    if (!clip) return;

    if (this.currentClip !== clip || restart) {
      this.currentClip = clip;
      this.currentTime = 0;
      this.isPlaying = true;
    }
  }

  public update(deltaTime: number): void {
    if (!this.isPlaying || !this.currentClip) return;

    this.currentTime += deltaTime * this.speed;

    if (this.currentTime >= this.currentClip.duration) {
      if (this.currentClip.loop) {
        this.currentTime = this.currentTime % this.currentClip.duration;
      } else {
        this.currentTime = this.currentClip.duration;
        this.isPlaying = false;
      }
    }

    // Evaluate tracks and apply to bones
    for (const track of this.currentClip.positionTracks) {
      const bone = this.rig.getBone(track.nodeName);
      if (bone) {
        track.evaluate(this.currentTime, bone.localPosition);
      }
    }

    for (const track of this.currentClip.rotationTracks) {
      const bone = this.rig.getBone(track.nodeName);
      if (bone) {
        track.evaluate(this.currentTime, bone.localRotation);
      }
    }

    this.rig.updateSkinningMatrices();
  }
}
