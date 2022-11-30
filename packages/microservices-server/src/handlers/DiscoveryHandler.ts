import { DiscoveryRequest, ServicesMessage } from "@microkits/microservices-protocol";
import { Service } from "../core/Service";

export class DiscoveryHandler {
  private readonly services: ReadonlyMap<string, Service>;

  constructor(services: ReadonlyMap<string, Service>) {
    this.services = services;
  }

  async execute(request: DiscoveryRequest): Promise<ServicesMessage> {
    const response: ServicesMessage = {
      services: []
    };

    request.services.forEach(name => {
      const service = this.services.get(name);

      if (service != null) {
        const commands = service.getCommands();

        response.services.push({
          name, commands
        })
      }
    })

    return response;
  }
}