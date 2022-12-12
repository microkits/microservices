import { InstancesOptions } from "./Instances.types";
import { LoadBalancer } from "../balancers/LoadBalancer";
import { StatusChecker } from "../checkers/StatusChecker";
import { Instance } from "./Instance";

export class Instances {
  private readonly data: Map<string, Instance>;
  private readonly loadBalancer: LoadBalancer;
  private readonly statusChecker: StatusChecker;

  constructor(options: InstancesOptions) {
    this.data = new Map();
    this.loadBalancer = options.loadBalancer;
    this.statusChecker = options.statusChecker;

    setInterval(() => {
      const instances = Array.from(
        this.data.values()
      );

      Promise.all(
        instances.map(instance => (
          instance.refresh({
            timeout: options.refreshTimeout
          })
        ))
      );
    }, options.refreshInterval);

    setInterval(() => {
      this.delete((instance) => (
        this.statusChecker?.isOffline(instance)
      ));
    }, options.removalInterval);
  }

  private find(filter: (instance: Instance) => boolean): Instance[] {
    const found: Instance[] = [];

    this.data.forEach((instance) => {
      if (filter(instance)) {
        found.push(instance);
      }
    });

    return found;
  }

  private delete(filter: (instance: Instance) => boolean): void {
    this.data.forEach((instance) => {
      if (filter(instance)) {
        this.data.delete(instance.getId());
      }
    });
  }

  get(id: string): Instance {
    return this.data.get(id);
  }

  has(id: string): boolean {
    return this.data.has(id)
  }

  save(instance: Instance): void {
    this.data.set(instance.getId(), instance);
  }

  getNextInstance(service: string, command: string): Instance {
    const instances = this.find(instance => (
      instance.hasServiceAndCommand(service, command) &&
      this.statusChecker?.isOnline(instance)
    ));

    if (instances.length > 0) {
      return this.loadBalancer.select(instances, service, command);
    }
  }
}