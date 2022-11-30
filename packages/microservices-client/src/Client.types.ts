import { CreateLoadBalancerOptions, CreateStatusCheckerOptions } from "./config/Configuration.types";

export interface ClientOptions {
  statusChecker?: CreateStatusCheckerOptions;
  loadBalancer?: CreateLoadBalancerOptions;
  refreshInterval?: number;
  removalInterval?: number;
  refreshTimeout?: number;
  dispatchTimeout?: number;
  discoverTimeout?: number;
}