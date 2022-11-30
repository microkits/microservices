import { Instance } from "../core/Instance";
import { LoadBalancer } from "./LoadBalancer";

export class RandomLoadBalancer extends LoadBalancer {
  private getRandom(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  select(instances: Instance[]): Instance {
    return instances[
      this.getRandom(0, instances.length - 1)
    ];
  }
}
