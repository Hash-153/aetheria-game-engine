/**
 * FortressWallConstructionManager.ts
 * Server-Wide Fortress Wall Construction, Stone Deliveries, and Gatehouse Upgrades.
 */

export interface FortressWallSegment {
  segmentId: string;
  currentStoneBlocks: number;
  targetStoneBlocks: number;
  fortificationTier: number;
  isFullyConstructed: boolean;
}

export class FortressWallConstructionManager {
  public segments = new Map<string, FortressWallSegment>();

  constructor() {
    this.segments.set('wall_north_curtain', {
      segmentId: 'wall_north_curtain',
      currentStoneBlocks: 0,
      targetStoneBlocks: 100,
      fortificationTier: 0,
      isFullyConstructed: false
    });
    this.segments.set('wall_main_gatehouse', {
      segmentId: 'wall_main_gatehouse',
      currentStoneBlocks: 0,
      targetStoneBlocks: 150,
      fortificationTier: 0,
      isFullyConstructed: false
    });
  }

  public deliverStoneBlocks(segmentId: string, count: number): { isCompleted: boolean; currentCount: number; tier: number } {
    const seg = this.segments.get(segmentId);
    if (!seg) return { isCompleted: false, currentCount: 0, tier: 0 };

    seg.currentStoneBlocks += count;
    if (seg.currentStoneBlocks >= seg.targetStoneBlocks) {
      seg.isFullyConstructed = true;
      seg.fortificationTier = 1;
    }

    return { isCompleted: seg.isFullyConstructed, currentCount: seg.currentStoneBlocks, tier: seg.fortificationTier };
  }
}
