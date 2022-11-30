import { LoadBalancer } from "../balancers/LoadBalancer";
import { LoadBalancerFactory } from "../balancers/LoadBalancerFactory";
import { StatusChecker } from "../checkers/StatusChecker";
import { StatusCheckerFactory } from "../checkers/StatusCheckerFactory";
import { CreateLoadBalancerOptions, CreateStatusCheckerOptions } from "./Configuration.types";

export class Configuration {
  static createLoadBalancer(options: CreateLoadBalancerOptions): LoadBalancer {
    if (options instanceof LoadBalancer) {
      return options;
    }

    return LoadBalancerFactory.create(
      options.type,
      options.options
    );
  }

  static createStatusChecker(options: CreateStatusCheckerOptions): StatusChecker {
    if (options instanceof StatusChecker) {
      return options;
    }

    return StatusCheckerFactory.create(
      options.type,
      options.options
    )
  }
}

