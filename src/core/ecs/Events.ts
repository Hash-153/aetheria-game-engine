/**
 * Events.ts
 * ECS Lifecycle events for entity creation, deletion, and component modifications.
 */

import { EntityId } from './Entity';
import { Component, ComponentTypeId } from './Component';

export interface EntityCreatedEvent {
  entityId: EntityId;
}

export interface EntityDestroyedEvent {
  entityId: EntityId;
}

export interface ComponentAddedEvent {
  entityId: EntityId;
  typeId: ComponentTypeId;
  component: Component;
}

export interface ComponentRemovedEvent {
  entityId: EntityId;
  typeId: ComponentTypeId;
}
