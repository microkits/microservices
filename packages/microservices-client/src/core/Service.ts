
export class Service {
  private readonly name: string;
  private readonly commands: Set<string>;

  constructor(name: string, commands?: string[]) {
    this.name = name;
    this.commands = new Set(commands);
  }

  getName() {
    return this.name;
  }

  addCommand(name: string) {
    this.commands.add(name);
  }

  hasCommand(name: string) {
    return this.commands.has(name);
  }
}