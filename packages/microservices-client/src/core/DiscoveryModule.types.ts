import { ConnectionFactory } from "./ConnectionFactory";
import { InstanceDiscovery } from "./InstanceDiscovery";

export interface DiscoveryModuleOptions {
  connectionFactory: ConnectionFactory;
  instanceDiscovery: InstanceDiscovery;
}