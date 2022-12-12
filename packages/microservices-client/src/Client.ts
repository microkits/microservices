import { ClientOptions } from "./Client.types";
import { Configuration } from "./config/Configuration";
import { Instances } from "./core/Instances";
import { DiscoveryModule } from "./core/DiscoveryModule";
import { ServiceNotAvailableError } from "./errors/ServiceNotAvailableError";
import { Instance } from "./core/Instance";
import { DiscoveryModuleOptions } from "./core/DiscoveryModule.types";
import { InstanceNotFoundError } from "./errors/InstanceNotFoundError";

export class Client {
  private readonly consumers: Map<string, unknown>;
  private readonly modules: DiscoveryModule[];
  private readonly instances: Instances;
  private readonly dispatchTimeout: number;
  private readonly discoverTimeout: number;
  private started: boolean;

  constructor(options?: ClientOptions) {
    this.consumers = new Map();
    this.modules = [];

    if (options == null) {
      options = {}
    }

    options.loadBalancer = options.loadBalancer ?? {
      type: "RANDOM"
    }

    options.statusChecker = options.statusChecker ?? {
      type: "DEFAULT",
      options: {
        timeUntilOffline: 60000,
        timeUntilSuspect: 15000
      }
    }

    options.refreshInterval = options.refreshInterval ?? 10000;
    options.removalInterval = options.removalInterval ?? 5000;
    options.dispatchTimeout = options.dispatchTimeout ?? 2000;
    options.discoverTimeout = options.discoverTimeout ?? 2000;
    options.refreshTimeout = options.refreshTimeout ?? 2000

    this.dispatchTimeout = options.dispatchTimeout;
    this.discoverTimeout = options.discoverTimeout;

    this.instances = new Instances({
      loadBalancer: Configuration.createLoadBalancer(options.loadBalancer),
      statusChecker: Configuration.createStatusChecker(options.statusChecker),
      refreshInterval: options.refreshInterval,
      removalInterval: options.removalInterval,
      refreshTimeout: options.refreshTimeout
    });
  }

  getConsumer<T = any>(service: string): T {
    let consumer = this.consumers.get(service);

    if (consumer == null) {
      consumer = new Proxy({}, {
        get: (_, property) => (
          (...params: unknown[]) => (
            this.dispatch(service, property.toString(), ...params)
          )
        )
      });

      this.consumers.set(service, consumer);

      if (this.started)
        this.discover();
    }

    return consumer as T;
  }

  addDiscoveryModule(module: DiscoveryModule | DiscoveryModuleOptions) {
    if (!(module instanceof DiscoveryModule)) {
      module = new DiscoveryModule(module);
    }

    module.on("connected", (instance: Instance) => {
      const services = Array.from(
        this.consumers.keys()
      );

      const hasService = services.some((service) => (
        instance.hasService(service)
      ));

      if (hasService) {
        this.instances.save(instance);
      }
    });

    this.modules.push(module);
  }

  discover() {
    if (this.consumers.size > 0) {
      const services = Array.from(
        this.consumers.keys()
      );

      this.modules.forEach((module) => {
        module.discover(services, this.discoverTimeout);
      });
    }
  }

  async dispatch(service: string, command: string, ...params: unknown[]): Promise<unknown> {
    const instance = this.instances.getNextInstance(service, command);

    if (instance == null) {
      throw new ServiceNotAvailableError(service);
    }

    const timeout = this.dispatchTimeout;
    return instance.dispatch({ service, command, params, timeout });
  }

  async ping(id: string, timeout: number): Promise<number> {
    const instance = this.instances.get(id);

    if (instance == null) {
      throw new InstanceNotFoundError(id);
    }

    return instance.ping({ timeout });
  }

  async start() {
    await Promise.all(
      this.modules.map(module => (
        module.start()
      ))
    );

    this.started = true;

    this.discover();
  }

  async stop() {
    await Promise.all(
      this.modules.map(module => (
        module.stop()
      ))
    );

    this.started = false;
  }
}