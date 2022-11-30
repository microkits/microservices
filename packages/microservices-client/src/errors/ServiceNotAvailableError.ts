import { MicroservicesError } from "./MicroservicesError";

export class ServiceNotAvailableError extends MicroservicesError {
  constructor(service: string) {
    super({
      name: "ServiceNotAvailableError",
      message: `Service ${service} is not available.`
    });
  }
}