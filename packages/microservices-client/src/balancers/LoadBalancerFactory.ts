import { LoadBalancer } from "./LoadBalancer";
import { LoadBalancerOptions } from "./LoadBalancerFactory.types";
import { RandomLoadBalancer } from "./RandomLoadBalancer";

export class LoadBalancerFactory {
  static create<T extends keyof LoadBalancerOptions>(type: T, options?: LoadBalancerOptions[T]): LoadBalancer {
    switch (type) {
      case "RANDOM":
        return new RandomLoadBalancer()

      default:
        throw new Error("TODO: Invalid load balancer type");
    }
  }
}
