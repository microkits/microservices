import { Microbus, Payload } from "@microkits/microbus";
import { Messages, ServicesMessage } from "@microkits/microservices-protocol";
import { InstanceDiscovery } from "../core/InstanceDiscovery";

export class MicrobusInstanceDiscovery extends InstanceDiscovery {

  constructor(private readonly microbus: Microbus) {
    super();

    microbus.addHandler<ServicesMessage>
      (Messages.DISCOVERY_RESPONSE, (request) => {
        this.emit("connected", {
          id: request.sender,
          ...request.payload.body
        });
      });
  }

  discover(services: string[], timeout: number = 5000) {
    const payload = new Payload(Messages.DISCOVERY_REQUEST, {
      services
    });
    
    this.microbus.broadcast({
      timeout, payload
    });
  }

  async start() {
    await this.microbus.start();
  }

  async stop() {
    await this.microbus.stop();
  }
}