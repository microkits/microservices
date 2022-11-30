export class Dependencies {
  private readonly data: Set<string>;

  constructor() {
    this.data = new Set();
  }

  getAll(): string[] {
    return Array.from(this.data);
  }

  add(dependency: string) {
    this.data.add(dependency);
  }

  some(predicate: (dependency: string) => boolean) {
    return Array.from(this.data).some(predicate);
  }
}
