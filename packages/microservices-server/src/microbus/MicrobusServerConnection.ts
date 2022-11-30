import { Microbus, Payload } from "@microkits/microbus";
import { MicrobusOptions } from "@microkits/microbus/dist/Microbus.types";
import { DiscoveryRequest, DispatchRequest, DispatchResponse, HealthInfoRequest, HealthInfoResponse, Messages, PingRequest, PingResponse, ServicesMessage } from "@microkits/microservices-protocol";
import { ServerConnection } from "../core/ServerConnection";

export class MicrobusServerConnection extends ServerConnection {
  private readonly microbus: Microbus;

  constructor(options: MicrobusOptions) {
    super();
    this.microbus = new Microbus(options);

    this.microbus.addHandler<DiscoveryRequest, ServicesMessage>
      (Messages.DISCOVERY_REQUEST, (request) => (
        this.discoveryRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.DISCOVERY_RESPONSE, response)
          ))
      ));

    this.microbus.addHandler<DispatchRequest, DispatchResponse>
      (Messages.DISPATCH_REQUEST, (request) => (
        this.dispatchRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.DISPATCH_RESPONSE, response)
          ))
      ));

    this.microbus.addHandler<PingRequest, PingResponse>
      (Messages.PING_REQUEST, (request) => (
        this.pingRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.PING_RESPONSE, response)
          ))
      ));

    this.microbus.addHandler<HealthInfoRequest, HealthInfoResponse>
      (Messages.HEALTH_REQUEST, (request) => (
        this.healthRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.HEALTH_RESPONSE, response)
          ))
      ));
  }

  async start(id?: string) {
    await this.microbus.start(id);
  }

  async stop() {
    await this.microbus.stop();
  }
}