export interface Command {
  (...params: unknown[]): unknown;
}
