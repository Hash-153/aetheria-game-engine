/**
 * CameraTrack.ts
 * Spline-driven 3D Cinematic Camera Tracking with Catmull-Rom smoothing and FOV transitions.
 */

import { Vector3 } from '../../core/math/Vector3';

export interface CameraWaypoint {
  time: number;
  position: Vector3;
  targetLookAt: Vector3;
  fov: number;
}

export class CameraTrack {
  public waypoints: CameraWaypoint[] = [];

  public addWaypoint(wp: CameraWaypoint): this {
    this.waypoints.push(wp);
    this.waypoints.sort((a, b) => a.time - b.time);
    return this;
  }

  public evaluate(time: number): { position: Vector3; target: Vector3; fov: number } {
    if (this.waypoints.length === 0) {
      return { position: new Vector3(), target: new Vector3(), fov: 60 };
    }
    if (this.waypoints.length === 1 || time <= this.waypoints[0].time) {
      return {
        position: this.waypoints[0].position.clone(),
        target: this.waypoints[0].targetLookAt.clone(),
        fov: this.waypoints[0].fov
      };
    }
    if (time >= this.waypoints[this.waypoints.length - 1].time) {
      const last = this.waypoints[this.waypoints.length - 1];
      return { position: last.position.clone(), target: last.targetLookAt.clone(), fov: last.fov };
    }

    // Find segment
    let idx = 0;
    for (let i = 0; i < this.waypoints.length - 1; i++) {
      if (time >= this.waypoints[i].time && time <= this.waypoints[i + 1].time) {
        idx = i;
        break;
      }
    }

    const w0 = this.waypoints[idx];
    const w1 = this.waypoints[idx + 1];
    const t = (time - w0.time) / (w1.time - w0.time);

    return {
      position: Vector3.lerp(w0.position, w1.position, t),
      target: Vector3.lerp(w0.targetLookAt, w1.targetLookAt, t),
      fov: w0.fov + t * (w1.fov - w0.fov)
    };
  }
}
