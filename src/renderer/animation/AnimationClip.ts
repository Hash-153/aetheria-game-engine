/**
 * AnimationClip.ts
 * Container for multi-track skeletal and object animations with loop settings and animation events.
 */

import { Vector3Track, QuaternionTrack } from './AnimationTrack';

export interface AnimationEvent {
  time: number;
  name: string;
}

export class AnimationClip {
  public name: string;
  public duration: number;
  public loop: boolean;
  public positionTracks: Vector3Track[] = [];
  public rotationTracks: QuaternionTrack[] = [];
  public events: AnimationEvent[] = [];

  constructor(name: string, duration: number = 1.0, loop: boolean = true) {
    this.name = name;
    this.duration = duration;
    this.loop = loop;
  }

  public addPositionTrack(track: Vector3Track): void {
    this.positionTracks.push(track);
  }

  public addRotationTrack(track: QuaternionTrack): void {
    this.rotationTracks.push(track);
  }

  public addEvent(time: number, name: string): void {
    this.events.push({ time, name });
    this.events.sort((a, b) => a.time - b.time);
  }
}
