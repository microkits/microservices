import EventEmitter from "events";
import { ConnectionFactory } from "./ConnectionFactory";
import { DiscoveryModuleOptions } from "./DiscoveryModule.types";
import { Instance } from "./Instance";
import { InstanceDiscovery } from "./InstanceDiscovery";
import { InstanceDiscovered } from "./InstanceDiscovery.types";
import { Service } from "./Service";

export class DiscoveryModule extends EventEmitter {
  private readonly connectionFactory: ConnectionFactory;
  private readonly instanceDiscovery: InstanceDiscovery;

  constructor(options: DiscoveryModuleOptions) {
    super();

    this.connectionFactory = options.connectionFactory;
    this.instanceDiscovery = options.instanceDiscovery;

    this.instanceDiscovery.on("connected", (data: InstanceDiscovered) => {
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

  discover(services: string[], timeout: number): void {
    this.instanceDiscovery.discover(services, timeout);
  }

  async start?(): Promise<void> {
    this.instanceDiscovery.start();
  }

  async stop?(): Promise<void> {
    this.instanceDiscovery.stop();
  }
}