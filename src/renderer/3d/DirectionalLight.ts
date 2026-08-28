/**
 * DirectionalLight.ts
 * 3D Sun / Directional Light for scene illumination and shadow casting.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Color } from '../../core/math/Color';

export class DirectionalLight {
  public direction: Vector3 = new Vector3(-0.5, -1.0, -0.5).normalize();
  public color: Color = new Color(1, 0.95, 0.8, 1);
  public intensity: number = 1.0;
  public castShadows: boolean = true;
}
