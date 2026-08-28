/**
 * NavMeshAgent.ts
 * Path follower and Local Steering Agent navigating through NavMesh waypoints.
 */

import { Vector2 } from '../../core/math/Vector2';

export class NavMeshAgent {
  public position: Vector2 = new Vector2();
  public velocity: Vector2 = new Vector2();
  public maxSpeed: number = 180.0;
  public waypoints: Vector2[] = [];
  public currentWaypointIndex: number = 0;
  public waypointArrivalRadius: number = 12.0;

  public setPath(path: Vector2[]): void {
    this.waypoints = path;
    this.currentWaypointIndex = 0;
  }

  public update(deltaTime: number): void {
    if (this.currentWaypointIndex >= this.waypoints.length) {
      this.velocity.set(0, 0);
      return;
    }

    const target = this.waypoints[this.currentWaypointIndex];
    const dist = this.position.distanceTo(target);

    if (dist <= this.waypointArrivalRadius) {
      this.currentWaypointIndex++;
      if (this.currentWaypointIndex >= this.waypoints.length) {
        this.velocity.set(0, 0);
        return;
      }
    }

    const dir = Vector2.subtract(target, this.position).normalize();
    this.velocity = dir.scale(this.maxSpeed);
    this.position.addScaledVector(this.velocity, deltaTime);
  }
}
