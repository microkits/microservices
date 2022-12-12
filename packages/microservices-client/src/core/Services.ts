import { Service } from "./Service";

export class Services {
  private readonly data: Map<string, Service>;

  constructor() {
    this.data = new Map();
  }

  save(service: Service) {
    this.data.set(service.getName(), service);
  }

  get(serviceName: string) {
    return this.data.get(serviceName);
  }

  has(serviceName: string, commandName?: string) {
    const service = this.data.get(serviceName);

    if (service != null) {
      if (commandName == null) {
        return true
      }

      return service.hasCommand(commandName);
    }
  }
}