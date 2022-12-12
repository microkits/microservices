import { MicroservicesError } from "../errors/MicroservicesError";
import { InstanceConnection } from "./InstanceConnection";
import { Service } from "./Service";
import {
  DispatchOptions,
  InstanceHealth,
  PingOptions,
  RefreshOptions
} from "./Instance.types";
import { Services } from "./Services";

export class Instance {
  private services: Services;
  private health: InstanceHealth;

  constructor(
    private readonly id: string,
    private readonly connection: InstanceConnection
  ) {
    this.services = new Services();
  }

  getId() {
    return this.id;
  }

  getHealth(): InstanceHealth {
    return this.health;
  }

  addService(service: Service): Instance {
    this.services.save(service);
    return this;
  }

  addServices(services: Service[]): Instance {
    if (Array.isArray(services)) {
      services.forEach((service) => {
        this.addService(service);
      });
    }
    return this;
  }

  hasService(serviceName: string): boolean {
    return this.services.has(serviceName);
  }

  hasServiceAndCommand(serviceName: string, commandName: string): boolean {
    const service = this.services.get(serviceName);

    if (service != null) {
      return service.hasCommand(commandName);
    }

    return false;
  }

  async dispatch(options: DispatchOptions): Promise<unknown> {
    const request = {
      service: options.service,
      command: options.command,
      params: options.params
    };

    const response = await this.connection?.
      sendDispatchRequest(request, options.timeout);

    if (typeof (response) != "undefined") {
      if (!response.success) {
        throw new MicroservicesError(response.data as Error);
      }
    }

    return response.data;
  }

  async ping(options: PingOptions): Promise<number> {
    const request = {
      timestamp: Date.now()
    };

    const response = await this.connection?.
      sendPingRequest(request, options.timeout);

    if (typeof (response) != "undefined") {
      return (Date.now() - response.timestamp) / 2;
    }
  }

  async refresh(options: RefreshOptions) {
    const request = {
      timestamp: Date.now()
    };

    const startTime = Date.now();
    const response = await this.connection?.
      sendHealthInfoRequest(request, options.timeout);
    const finishTime = Date.now();

    if (typeof (response) != "undefined") {
      this.health = {
        timestamp: finishTime,
        cpu: {
          cores: response.cpu.cores,
          usage: response.cpu.usage
        },
        memory: {
          free: response.memory.free,
          usage: response.memory.usage,
          total: response.memory.total
        },
        network: {
          latency: (finishTime - startTime) / 2
        }
      };
    }
  }
}
