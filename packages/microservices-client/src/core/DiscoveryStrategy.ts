import EventEmitter from "events";

export abstract class DiscoveryStrategy extends EventEmitter {
  abstract discover(services: string[], timeout: number): void;
  async start?(): Promise<void>;
  async stop?(): Promise<void>;
}