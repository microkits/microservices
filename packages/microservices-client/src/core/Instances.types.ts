import { LoadBalancer } from "../balancers/LoadBalancer";
import { StatusChecker } from "../checkers/StatusChecker";

export interface InstancesOptions {
  loadBalancer: LoadBalancer;
  statusChecker: StatusChecker;
  refreshInterval: number;
  removalInterval: number;
  refreshTimeout: number;
}
