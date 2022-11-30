import { Instance } from "../core/Instance";

export abstract class LoadBalancer {
  abstract select(instance: Instance[], serviceName: string, commandName: string): Instance;
}
