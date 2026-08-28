/**
 * ModManager.ts & ScriptHookRegistry.ts
 * Data-driven modding and script hook system for custom weapons, monsters, and event overrides.
 */

export interface GameMod {
  id: string;
  name: string;
  version: string;
  author: string;
  description: string;
  init(registry: ScriptHookRegistry): void;
}

export type HookCallback = (...args: any[]) => any;

export class ScriptHookRegistry {
  private hooks = new Map<string, HookCallback[]>();

  public registerHook(hookName: string, callback: HookCallback): void {
    if (!this.hooks.has(hookName)) {
      this.hooks.set(hookName, []);
    }
    this.hooks.get(hookName)!.push(callback);
  }

  public invokeHook(hookName: string, ...args: any[]): any[] {
    const callbacks = this.hooks.get(hookName);
    if (!callbacks) return [];
    return callbacks.map(cb => cb(...args));
  }
}

export class ModManager {
  private mods = new Map<string, GameMod>();
  public hookRegistry = new ScriptHookRegistry();

  public installMod(mod: GameMod): void {
    if (this.mods.has(mod.id)) return;
    this.mods.set(mod.id, mod);
    mod.init(this.hookRegistry);
    console.log(`[ModManager] Loaded mod '${mod.name}' v${mod.version} by ${mod.author}`);
  }

  public getLoadedMods(): readonly GameMod[] {
    return Array.from(this.mods.values());
  }
}
