import { LoadBalancer } from "../balancers/LoadBalancer";
import { LoadBalancerOptions } from "../balancers/LoadBalancerFactory.types";
import { StatusChecker } from "../checkers/StatusChecker";
import { StatusCheckerOptions } from "../checkers/StatusCheckerFactory.types";
import { TypeAndOptions } from "../types";

export type CreateLoadBalancerOptions = LoadBalancer | TypeAndOptions<LoadBalancerOptions>;

export type CreateStatusCheckerOptions = StatusChecker | TypeAndOptions<StatusCheckerOptions>;