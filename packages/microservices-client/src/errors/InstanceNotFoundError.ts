import { MicroservicesError } from "./MicroservicesError";

export class InstanceNotFoundError extends MicroservicesError {
  constructor(id: string) {
    super({
      name: "InstanceNotFoundError",
      message: `No instance found with id ${id}.`
    });
  }
}