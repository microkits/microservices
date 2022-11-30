import { DispatchRequest, DispatchResponse } from "@microkits/microservices-protocol";
import { Service } from "../core/Service";

export class DispatchHandler {
  private readonly services: ReadonlyMap<string, Service>;

  constructor(services: ReadonlyMap<string, Service>) {
    this.services = services;
  }

  async execute(request: DispatchRequest): Promise<DispatchResponse> {
    const startTime = Date.now();
    const service = this.services.get(request.service);

    if (service != null) {
      return service.dispatch(request.command, ...request.params)
        .then(response => ({
          success: true,
          ellapsed: Date.now() - startTime,
          data: response
        }))
        .catch(error => ({
          success: false,
          ellapsed: Date.now() - startTime,
          data: {
            name: error.name,
            message: error.message,
            stack: error.stack
          }
        }));
    }

    throw new Error("TODO: Service not found.");
  }
}