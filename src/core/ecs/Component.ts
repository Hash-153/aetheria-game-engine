/**
 * Component.ts
 * Type-safe component interface and dynamic component registry.
 * Assigns dense unique 0-indexed integer IDs to component constructors for bitmask matching.
 */

export type ComponentTypeId = number;

export interface Component {
  // Marker interface for ECS components
}

export type ComponentConstructor<T extends Component = Component> = new (...args: any[]) => T;

export class ComponentRegistry {
  private static nextTypeId: ComponentTypeId = 0;
  private static typeMap = new Map<ComponentConstructor<any>, ComponentTypeId>();
  private static nameMap = new Map<string, ComponentTypeId>();
  private static constructorMap = new Map<ComponentTypeId, ComponentConstructor<any>>();

  /** Registers or retrieves the unique numeric Type ID for a component class */
  public static register<T extends Component>(ctor: ComponentConstructor<T>): ComponentTypeId {
    let id = this.typeMap.get(ctor);
    if (id === undefined) {
      id = this.nextTypeId++;
      this.typeMap.set(ctor, id);
      this.nameMap.set(ctor.name, id);
      this.constructorMap.set(id, ctor);
    }
    return id;
  }

  public static getTypeId<T extends Component>(ctor: ComponentConstructor<T>): ComponentTypeId {
    const id = this.typeMap.get(ctor);
    if (id === undefined) {
      return this.register(ctor);
    }
    return id;
  }

  public static getConstructor(typeId: ComponentTypeId): ComponentConstructor<any> | undefined {
    return this.constructorMap.get(typeId);
  }

  public static getRegisteredCount(): number {
    return this.nextTypeId;
  }
}
