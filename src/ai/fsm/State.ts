/**
 * State.ts
 * Base state interface for Finite State Machines (FSM).
 */

export interface State<TOwner = any> {
  name: string;
  onEnter?(owner: TOwner): void;
  onUpdate?(owner: TOwner, deltaTime: number): void;
  onExit?(owner: TOwner): void;
}
