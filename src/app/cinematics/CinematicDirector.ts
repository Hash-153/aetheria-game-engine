/**
 * CinematicDirector.ts
 * Master Director managing active cutscene playback, letterbox fading, and player control lockout.
 */

import { CameraTrack } from './CameraTrack';
import { Vector3 } from '../../core/math/Vector3';

export class CinematicDirector {
  public isPlaying: boolean = false;
  public currentTime: number = 0;
  public duration: number = 0;
  public cameraTrack: CameraTrack = new CameraTrack();
  public onComplete?: () => void;

  public playCutscene(cameraTrack: CameraTrack, duration: number, onComplete?: () => void): void {
    this.cameraTrack = cameraTrack;
    this.duration = duration;
    this.currentTime = 0;
    this.isPlaying = true;
    this.onComplete = onComplete;
  }

  public update(deltaTime: number): { cameraPos: Vector3; targetLookAt: Vector3; fov: number } | null {
    if (!this.isPlaying) return null;

    this.currentTime += deltaTime;

    if (this.currentTime >= this.duration) {
      this.isPlaying = false;
      if (this.onComplete) this.onComplete();
    }

    return this.cameraTrack.evaluate(this.currentTime);
  }
}
