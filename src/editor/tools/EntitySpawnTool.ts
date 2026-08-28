/**
 * EntitySpawnTool.ts & LightPlacementTool.ts
 * Visual Level Editor tools for placing monsters, chests, items, and lighting nodes.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';

export interface PlacedEntityData {
  type: string;
  position: Vector2;
  properties: Record<string, any>;
}

export class EntitySpawnTool {
  public selectedType: string = 'mon_skeleton_scout';
  public placedEntities: PlacedEntityData[] = [];

  public spawnAt(worldPos: Vector2, properties: Record<string, any> = {}): PlacedEntityData {
    const entity: PlacedEntityData = {
      type: this.selectedType,
      position: worldPos.clone(),
      properties
    };
    this.placedEntities.push(entity);
    return entity;
  }

  public removeAt(worldPos: Vector2, radius: number = 20): void {
    this.placedEntities = this.placedEntities.filter(
      e => e.position.distanceTo(worldPos) > radius
    );
  }
}

export class LightPlacementTool {
  public lightColor: Color = new Color(1, 0.9, 0.6, 1);
  public lightRadius: number = 200;
  public lightIntensity: number = 1.0;

  public createLight(worldPos: Vector2) {
    return {
      position: worldPos.clone(),
      radius: this.lightRadius,
      color: this.lightColor.clone(),
      intensity: this.lightIntensity
    };
  }
}
