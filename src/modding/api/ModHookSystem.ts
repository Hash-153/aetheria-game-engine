/**
 * ModHookSystem.ts & CustomContentRegistry.ts
 * Modding API Event Hook System and Custom Item/Spell/Monster Registry.
 */

import { ItemDefinition } from '../../gameplay/inventory/Item';
import { SkillConfig } from '../../gameplay/skills/Skill';
import { MonsterProfile } from '../../gameplay/content/Bestiary';

export type ModHookCallback = (...args: any[]) => void;

export class ModHookSystem {
  private static hooks = new Map<string, ModHookCallback[]>();

  public static addHook(hookName: string, callback: ModHookCallback): void {
    if (!this.hooks.has(hookName)) {
      this.hooks.set(hookName, []);
    }
    this.hooks.get(hookName)!.push(callback);
  }

  public static triggerHook(hookName: string, ...args: any[]): void {
    const list = this.hooks.get(hookName);
    if (list) {
      for (const cb of list) {
        try {
          cb(...args);
        } catch (e: any) {
          console.error(`[ModHook Error in ${hookName}]:`, e);
        }
      }
    }
  }
}

export class CustomContentRegistry {
  public static customItems = new Map<string, ItemDefinition>();
  public static customSpells = new Map<string, SkillConfig>();
  public static customMonsters = new Map<string, MonsterProfile>();

  public static registerItem(item: ItemDefinition): void {
    this.customItems.set(item.id, item);
    ModHookSystem.triggerHook('onItemRegistered', item);
  }

  public static registerSpell(spell: SkillConfig): void {
    this.customSpells.set(spell.id, spell);
    ModHookSystem.triggerHook('onSpellRegistered', spell);
  }

  public static registerMonster(monster: MonsterProfile): void {
    this.customMonsters.set(monster.id, monster);
    ModHookSystem.triggerHook('onMonsterRegistered', monster);
  }
}
