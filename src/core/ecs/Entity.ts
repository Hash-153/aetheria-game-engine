/**
 * Entity.ts
 * Generational Entity ID representation.
 * Combines 20-bit index and 12-bit generation to avoid stale references when entities are recycled.
 */

export type EntityId = number;

export class Entity {
  public readonly id: EntityId;
  public readonly index: number;
  public readonly generation: number;

  private static readonly INDEX_MASK = 0xfffff; // 20 bits (~1,048,575 entities)
  private static readonly GENERATION_SHIFT = 20;
  private static readonly GENERATION_MASK = 0xfff; // 12 bits (4095 generations)

  constructor(id: EntityId) {
    this.id = id;
    this.index = id & Entity.INDEX_MASK;
    this.generation = (id >>> Entity.GENERATION_SHIFT) & Entity.GENERATION_MASK;
  }

  public static create(index: number, generation: number): EntityId {
    return ((generation & Entity.GENERATION_MASK) << Entity.GENERATION_SHIFT) | (index & Entity.INDEX_MASK);
  }

  public static getIndex(id: EntityId): number {
    return id & Entity.INDEX_MASK;
  }

  public static getGeneration(id: EntityId): number {
    return (id >>> Entity.GENERATION_SHIFT) & Entity.GENERATION_MASK;
  }

  public equals(other: Entity | EntityId): boolean {
    if (typeof other === 'number') {
      return this.id === other;
    }
    return this.id === other.id;
  }

  public toString(): string {
    return `Entity(idx:${this.index}, gen:${this.generation})`;
  }
}
