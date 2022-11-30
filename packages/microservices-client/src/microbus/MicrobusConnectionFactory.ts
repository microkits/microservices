import { Microbus } from "@microkits/microbus";
import { MicrobusInstanceConnection } from "./MicrobusInstanceConnection";
import { ConnectionFactory } from "../core/ConnectionFactory";
import { InstanceConnection } from "../core/InstanceConnection";

export class MicrobusConnectionFactory implements ConnectionFactory {
  constructor(private readonly microbus: Microbus) {
  }

  create(id: string): InstanceConnection {
    return new MicrobusInstanceConnection(id, this.microbus);
  }
}