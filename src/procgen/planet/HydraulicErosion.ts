/**
 * HydraulicErosion.ts & PlateTectonics.ts
 * Particle-based Hydraulic Water Droplet Erosion and Tectonic Plate crust simulations.
 */

import { Vector2 } from '../../core/math/Vector2';
import { MathUtils } from '../../core/math/MathUtils';

export class HydraulicErosion {
  public inertia: number = 0.05;
  public capacityFactor: number = 4.0;
  public minCapacity: number = 0.01;
  public erodeSpeed: number = 0.3;
  public depositSpeed: number = 0.3;
  public evaporateSpeed: number = 0.01;
  public gravity: number = 9.81;
  public maxDropletLifetime: number = 30;

  /** Simulates thousands of raindrop erosion cycles across a 2D heightmap */
  public erode(heightmap: number[][], numIterations: number = 10000): void {
    const height = heightmap.length;
    const width = heightmap[0].length;

    for (let iter = 0; iter < numIterations; iter++) {
      let posX = MathUtils.randomRange(1, width - 2);
      let posY = MathUtils.randomRange(1, height - 2);
      let dirX = 0;
      let dirY = 0;
      let speed = 1.0;
      let water = 1.0;
      let sediment = 0.0;

      for (let step = 0; step < this.maxDropletLifetime; step++) {
        const nodeX = Math.floor(posX);
        const nodeY = Math.floor(posY);
        const u = posX - nodeX;
        const v = posY - nodeY;

        // Calculate gradient slope (gx, gy)
        const h00 = heightmap[nodeY][nodeX];
        const h10 = heightmap[nodeY][nodeX + 1];
        const h01 = heightmap[nodeY + 1][nodeX];
        const h11 = heightmap[nodeY + 1][nodeX + 1];

        const gx = (h10 - h00) * (1 - v) + (h11 - h01) * v;
        const gy = (h01 - h00) * (1 - u) + (h11 - h10) * u;

        // Update direction with inertia
        dirX = dirX * this.inertia - gx * (1 - this.inertia);
        dirY = dirY * this.inertia - gy * (1 - this.inertia);

        const len = Math.sqrt(dirX * dirX + dirY * dirY);
        if (len === 0) break;
        dirX /= len;
        dirY /= len;

        const nextPosX = posX + dirX;
        const nextPosY = posY + dirY;

        if (nextPosX < 0 || nextPosX >= width - 1 || nextPosY < 0 || nextPosY >= height - 1) break;

        // Height difference
        const nextH = heightmap[Math.floor(nextPosY)][Math.floor(nextPosX)];
        const curH = (h00 * (1 - u) + h10 * u) * (1 - v) + (h01 * (1 - u) + h11 * u) * v;
        const deltaH = nextH - curH;

        // Compute carrying capacity
        const capacity = Math.max(-deltaH * speed * water * this.capacityFactor, this.minCapacity);

        if (sediment > capacity || deltaH > 0) {
          // Deposit sediment
          const amountToDeposit = (deltaH > 0) ? Math.min(deltaH, sediment) : (sediment - capacity) * this.depositSpeed;
          sediment -= amountToDeposit;
          heightmap[nodeY][nodeX] += amountToDeposit * (1 - u) * (1 - v);
          heightmap[nodeY][nodeX + 1] += amountToDeposit * u * (1 - v);
          heightmap[nodeY + 1][nodeX] += amountToDeposit * (1 - u) * v;
          heightmap[nodeY + 1][nodeX + 1] += amountToDeposit * u * v;
        } else {
          // Erode terrain
          const amountToErode = Math.min((capacity - sediment) * this.erodeSpeed, -deltaH);
          sediment += amountToErode;
          heightmap[nodeY][nodeX] -= amountToErode * (1 - u) * (1 - v);
          heightmap[nodeY][nodeX + 1] -= amountToErode * u * (1 - v);
          heightmap[nodeY + 1][nodeX] -= amountToErode * (1 - u) * v;
          heightmap[nodeY + 1][nodeX + 1] -= amountToErode * u * v;
        }

        speed = Math.sqrt(Math.max(0, speed * speed + deltaH * this.gravity));
        water *= (1 - this.evaporateSpeed);
        posX = nextPosX;
        posY = nextPosY;
      }
    }
  }
}

export interface TectonicPlate {
  id: number;
  center: Vector2;
  velocity: Vector2;
  isOceanic: boolean;
}

export class PlateTectonics {
  public plates: TectonicPlate[] = [];

  constructor(plateCount: number = 8, mapWidth: number = 512, mapHeight: number = 512) {
    for (let i = 0; i < plateCount; i++) {
      this.plates.push({
        id: i,
        center: new Vector2(Math.random() * mapWidth, Math.random() * mapHeight),
        velocity: new Vector2((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2),
        isOceanic: Math.random() > 0.4
      });
    }
  }
}
