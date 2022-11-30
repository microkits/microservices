import { MicroservicesErrorOptions } from "./MicroservicesError.types";

export class MicroservicesError extends Error {
  readonly name: string;
  readonly message: string;
  readonly stack?: string;

  constructor(options: MicroservicesErrorOptions) {
    super(options.message)
    this.name = options.name

    if (options.stack != null) {
      this.stack = options.stack
    }
  }
}