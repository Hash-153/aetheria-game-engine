/**
 * ConsoleREPL.ts
 * In-game developer console and command interpreter (e.g. `god_mode`, `give_gold`, `spawn_boss`).
 */

export type CommandHandler = (args: string[]) => string;

export class ConsoleREPL {
  private commands = new Map<string, CommandHandler>();
  public history: string[] = [];

  constructor() {
    this.registerDefaults();
  }

  public registerCommand(name: string, handler: CommandHandler): void {
    this.commands.set(name.toLowerCase(), handler);
  }

  public execute(input: string): string {
    const trimmed = input.trim();
    if (!trimmed) return '';

    this.history.push(trimmed);
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    const handler = this.commands.get(cmd);
    if (handler) {
      try {
        return handler(args);
      } catch (err: any) {
        return `Error: ${err.message}`;
      }
    }

    return `Unknown command '${cmd}'. Type 'help' for a list of commands.`;
  }

  private registerDefaults(): void {
    this.registerCommand('help', () => {
      const cmds = Array.from(this.commands.keys()).join(', ');
      return `Available commands: ${cmds}`;
    });

    this.registerCommand('clear', () => {
      return '__CLEAR__';
    });
  }
}
