import { Service } from "./Service";
import { DiscoveryHandler } from "../handlers/DiscoveryHandler";
import { DispatchHandler } from "../handlers/DispatchHandler";
import { ServerConnection } from "./ServerConnection";
import { PingHandler } from "../handlers/PingHandler";
import { HealthHandler } from "../handlers/HealthHandler";

export class Server {
  private readonly services: Map<string, Service>;
  private readonly connections: ServerConnection[];
  private readonly dispatchHandler: DispatchHandler;
  private readonly discoveryHandler: DiscoveryHandler;
  private readonly pingHandler: PingHandler;
  private readonly healthHandler: HealthHandler;

  constructor() {
    this.services = new Map();
    this.connections = [];

    this.dispatchHandler = new DispatchHandler(this.services);
    this.discoveryHandler = new DiscoveryHandler(this.services);
    this.pingHandler = new PingHandler();
    this.healthHandler = new HealthHandler();
  }

  addService(service: Service): Server {
    this.services.set(service.getName(), service);
    return this;
  }

  addConnection(connection: ServerConnection) {
    connection.setDispatchRequestHandler((request) => (
      this.dispatchHandler.execute(request)
    ));

    connection.setDiscoveryRequestHandler((request) => (
      this.discoveryHandler.execute(request)
    ));

    connection.setPingRequestHandler((request) => (
      this.pingHandler.execute(request)
    ));

    connection.setHealthRequestHandler((request) => (
      this.healthHandler.execute(request)
    ));

    this.connections.push(connection);
  }

  async start(id?: string): Promise<Server> {
    await Promise.all(
      this.connections.map(connection => (
        connection.start(id)
      ))
    );

    return this;
  }

  async stop() {
    await Promise.all(
      this.connections.map(connection => (
        connection.stop()
      ))
    );
  }
}