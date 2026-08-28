/**
 * BlendTree.ts
 * 1D / 2D Animation Blend Tree for seamless locomotion blending (e.g. Idle -> Walk -> Run).
 */

import { AnimationClip } from './AnimationClip';

export interface BlendNode1D {
  clip: AnimationClip;
  threshold: number;
}

export class BlendTree1D {
  public nodes: BlendNode1D[] = [];

  public addNode(clip: AnimationClip, threshold: number): void {
    this.nodes.push({ clip, threshold });
    this.nodes.sort((a, b) => a.threshold - b.threshold);
  }

  public getBlendWeights(parameter: number): Array<{ clip: AnimationClip; weight: number }> {
    if (this.nodes.length === 0) return [];
    if (this.nodes.length === 1 || parameter <= this.nodes[0].threshold) {
      return [{ clip: this.nodes[0].clip, weight: 1.0 }];
    }
    const last = this.nodes[this.nodes.length - 1];
    if (parameter >= last.threshold) {
      return [{ clip: last.clip, weight: 1.0 }];
    }

    for (let i = 0; i < this.nodes.length - 1; i++) {
      const n0 = this.nodes[i];
      const n1 = this.nodes[i + 1];

      if (parameter >= n0.threshold && parameter <= n1.threshold) {
        const t = (parameter - n0.threshold) / (n1.threshold - n0.threshold);
        return [
          { clip: n0.clip, weight: 1 - t },
          { clip: n1.clip, weight: t }
        ];
      }
    }

    return [{ clip: last.clip, weight: 1.0 }];
  }
}
