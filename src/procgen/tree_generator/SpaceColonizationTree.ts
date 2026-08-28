/**
 * SpaceColonizationTree.ts
 * 3D Procedural Tree Generation using the Space Colonization Algorithm.
 * Distributes 3D attraction points in spherical / conical volumes, grows trunk nodes,
 * computes branch radii using Leonardo da Vinci's pipe model, and generates leaves.
 */

import { Vector3 } from '../../core/math/Vector3';

export interface BranchNode {
  position: Vector3;
  parent: BranchNode | null;
  direction: Vector3;
  radius: number;
  length: number;
  children: BranchNode[];
}

export interface LeafNode {
  position: Vector3;
  normal: Vector3;
  size: number;
}

export class SpaceColonizationTree {
  public attractionPoints: Vector3[] = [];
  public rootBranch!: BranchNode;
  public branches: BranchNode[] = [];
  public leaves: LeafNode[] = [];

  public minDistance: number = 0.5;
  public maxDistance: number = 3.5;
  public branchLength: number = 0.4;
  public trunkHeight: number = 3.0;

  public generate(crownCenter: Vector3, crownRadius: number, pointCount: number = 300): void {
    this.attractionPoints = [];
    this.branches = [];
    this.leaves = [];

    // 1. Distribute 3D Attraction Points randomly within the Crown Sphere
    for (let i = 0; i < pointCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * crownRadius;

      const sinPhi = Math.sin(phi);
      const x = crownCenter.x + r * sinPhi * Math.cos(theta);
      const y = crownCenter.y + r * Math.cos(phi);
      const z = crownCenter.z + r * sinPhi * Math.sin(theta);

      this.attractionPoints.push(new Vector3(x, y, z));
    }

    // 2. Grow Initial Trunk up to crown base
    this.rootBranch = {
      position: new Vector3(crownCenter.x, 0, crownCenter.z),
      parent: null,
      direction: new Vector3(0, 1, 0),
      radius: 0.35,
      length: this.branchLength,
      children: []
    };
    this.branches.push(this.rootBranch);

    let current = this.rootBranch;
    while (current.position.y < crownCenter.y - crownRadius * 0.5) {
      const nextPos = current.position.clone().add(new Vector3(0, this.branchLength, 0));
      const nextNode: BranchNode = {
        position: nextPos,
        parent: current,
        direction: new Vector3(0, 1, 0),
        radius: 0.3,
        length: this.branchLength,
        children: []
      };
      current.children.push(nextNode);
      this.branches.push(nextNode);
      current = nextNode;
    }

    // 3. Space Colonization Iterations
    let growing = true;
    let iterations = 0;

    while (growing && iterations < 50 && this.attractionPoints.length > 0) {
      iterations++;
      const branchInfluences = new Map<BranchNode, { dirSum: Vector3; count: number }>();

      // For each attraction point, find the closest branch within maxDistance
      for (let i = this.attractionPoints.length - 1; i >= 0; i--) {
        const pt = this.attractionPoints[i];
        let closestBranch: BranchNode | null = null;
        let minDist = Infinity;

        for (const branch of this.branches) {
          const d = branch.position.distanceTo(pt);
          if (d < minDist) {
            minDist = d;
            closestBranch = branch;
          }
        }

        // If within kill distance, remove point and place leaf
        if (minDist < this.minDistance) {
          this.leaves.push({
            position: pt.clone(),
            normal: new Vector3(0, 1, 0),
            size: 0.3
          });
          this.attractionPoints.splice(i, 1);
        } else if (minDist < this.maxDistance && closestBranch) {
          if (!branchInfluences.has(closestBranch)) {
            branchInfluences.set(closestBranch, { dirSum: new Vector3(), count: 0 });
          }
          const infl = branchInfluences.get(closestBranch)!;
          const dir = Vector3.subtract(pt, closestBranch.position).normalize();
          infl.dirSum.add(dir);
          infl.count++;
        }
      }

      // Grow new branch nodes
      growing = branchInfluences.size > 0;
      for (const [branch, infl] of branchInfluences) {
        const avgDir = infl.dirSum.divideScalar(infl.count).normalize();
        const newPos = branch.position.clone().addScaledVector(avgDir, this.branchLength);

        const newBranch: BranchNode = {
          position: newPos,
          parent: branch,
          direction: avgDir,
          radius: 0.1,
          length: this.branchLength,
          children: []
        };
        branch.children.push(newBranch);
        this.branches.push(newBranch);
      }
    }

    // 4. Calculate Radii using Leonardo da Vinci's Pipe Model (r_parent^2 = sum(r_children^2))
    this.calculateRadii(this.rootBranch);
  }

  private calculateRadii(node: BranchNode): number {
    if (node.children.length === 0) {
      node.radius = 0.05;
      return node.radius;
    }

    let sumSq = 0;
    for (const child of node.children) {
      const childRadius = this.calculateRadii(child);
      sumSq += childRadius * childRadius;
    }

    node.radius = Math.max(0.05, Math.sqrt(sumSq));
    return node.radius;
  }
}
