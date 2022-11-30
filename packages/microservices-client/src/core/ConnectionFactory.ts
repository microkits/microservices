import { InstanceConnection } from "./InstanceConnection";

export interface ConnectionFactory {
  create(id: string): InstanceConnection;
}