import { MicroservicesError } from "./MicroservicesError";

export class NoHostsFoundError extends MicroservicesError {
  constructor() {
    super({
      name: "NoHostsFoundError",
      message: `No registered host capable of respond to command.`
    });
  }
}