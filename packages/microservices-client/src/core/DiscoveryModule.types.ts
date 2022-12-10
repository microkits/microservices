import { ConnectionFactory } from "./ConnectionFactory";
import { DiscoveryStrategy } from "./DiscoveryStrategy";

export interface DiscoveryModuleOptions {
  connectionFactory: ConnectionFactory;
  discoveryStrategy: DiscoveryStrategy;
}