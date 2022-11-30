import { Client } from "@microkits/microservices-client";
import { Server } from "@microkits/microservices-server";

export class Microsservices {
  private readonly client: Client;
  private readonly server: Server;

  constructor() {
    this.client = new Client();
    this.server = new Server()
  }

  getServer(): Server {
    return this.server;
  }

  getClient(): Client {
    return this.client;
  }
}