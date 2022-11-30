import { Instance } from "../core/Instance";
import { DefaultStatusCheckerOptions } from "./DefaultStatusChecker.types";
import { StatusChecker } from "./StatusChecker";

export class DefaultStatusChecker extends StatusChecker {
  private readonly timeUntilSuspect: number;
  private readonly timeUntilOffline: number;

  constructor(options: DefaultStatusCheckerOptions) {
    super();
    this.timeUntilSuspect = options.timeUntilSuspect;
    this.timeUntilOffline = options.timeUntilOffline;
  }

  isSuspect(instance: Instance): boolean {
    const health = instance.getHealth();

    if (!health?.timestamp)
      return false;

    return Date.now() - health.timestamp > this.timeUntilSuspect;
  }

  isOffline(instance: Instance): boolean {
    const health = instance.getHealth();

    if (!health?.timestamp)
      return false;

    return Date.now() - health.timestamp > this.timeUntilOffline;
  }
}