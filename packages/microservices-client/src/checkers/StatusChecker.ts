import { Instance } from "../core/Instance";

export abstract class StatusChecker {
  isOnline(instance: Instance) {
    return !this.isSuspect(instance) && !this.isOffline(instance)
  }

  abstract isSuspect(instance: Instance): boolean;
  abstract isOffline(instance: Instance): boolean;
}