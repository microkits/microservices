import EventEmitter from "events";
import { ConnectionFactory } from "./ConnectionFactory";
import { DiscoveryModuleOptions } from "./DiscoveryModule.types";
import { DiscoveryStrategy } from "./DiscoveryStrategy";
import { Instance } from "./Instance";
import { InstanceDiscovered } from "./InstanceDiscovery.types";
import { Service } from "./Service";

export class DiscoveryModule extends EventEmitter {
  private readonly connectionFactory: ConnectionFactory;
  private readonly discoveryStrategy: DiscoveryStrategy;

  constructor(options: DiscoveryModuleOptions) {
    super();

    this.connectionFactory = options.connectionFactory;
    this.discoveryStrategy = options.discoveryStrategy;

    this.discoveryStrategy.on("connected", (data: InstanceDiscovered) => {
      if (Array.isArray(data?.services)) {
        const connection = this.connectionFactory.create(data.id);
        const instance = new Instance(data.id, connection);

        data.services.forEach(service => {
          instance.addService(
            new Service(service.name, service.commands)
          );
        });

        this.emit("connected", instance);
      }
    });
  }

  getConnection(id: string) {
    this.connectionFactory.create(id);
  }

  discover(services: string[], timeout: number): void {
    this.discoveryStrategy.discover(services, timeout);
  }

  async start?(): Promise<void> {
    this.discoveryStrategy.start();
  }

  async stop?(): Promise<void> {
    this.discoveryStrategy.stop();
  }
}