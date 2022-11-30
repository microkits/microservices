import { Command } from "./Command";

export class Service {
  private readonly name: string;
  private readonly commands: Map<string, Command>;

  constructor(name: string) {
    this.name = name;
    this.commands = new Map();
  }

  getName(): string {
    return this.name
  }

  addCommand(name: string, command: Command): Service {
    this.commands.set(name, command);
    return this;
  }

  hasCommand(name: string): boolean {
    return this.commands.has(name);
  }

  getCommands(): string[] {
    return Array.from(
      this.commands.keys()
    );
  }

  async dispatch(commandName: string, ...params: unknown[]) {
    const command = this.commands.get(commandName);

    if (typeof (command) == 'undefined') {
      throw new Error('TODO: Command not found!');
    }

    return new Promise((resolve, reject) => {
      try {
        resolve(command(...params));
      } catch (error) {
        reject(error);
      }
    });
  }
}