/**
 * PointLight.ts
 * 3D Omnidirectional Point Light with distance attenuation.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Color } from '../../core/math/Color';

export class PointLight3D {
  public position: Vector3 = new Vector3();
  public color: Color = new Color(1, 1, 1, 1);
  public intensity: number = 1.0;
  public range: number = 15.0;
}
