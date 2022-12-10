import { Microbus, Payload } from "@microkits/microbus";
import { MicrobusOptions } from "@microkits/microbus/dist/Microbus.types";
import { DiscoveryRequest, DispatchRequest, DispatchResponse, HealthInfoRequest, HealthInfoResponse, Messages, PingRequest, PingResponse, ServicesMessage } from "@microkits/microservices-protocol";
import { ServerConnection } from "../core/ServerConnection";

export class MicrobusServerConnection extends ServerConnection {
  private readonly microbus: Microbus;

  constructor(options: MicrobusOptions) {
    super();
    this.microbus = new Microbus(options);

    this.microbus.addListener<DiscoveryRequest, ServicesMessage>({
      type: Messages.DISCOVERY_REQUEST,
      listener: (request) => (
        this.discoveryRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.DISCOVERY_RESPONSE, response)
          ))
      )
    });

    this.microbus.addListener<DispatchRequest, DispatchResponse>({
      type: Messages.DISPATCH_REQUEST,
      listener: (request) => (
        this.dispatchRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.DISPATCH_RESPONSE, response)
          ))
      )
    });

    this.microbus.addListener<PingRequest, PingResponse>({
      type: Messages.PING_REQUEST,
      listener: (request) => (
        this.pingRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.PING_RESPONSE, response)
          ))
      )
    });

    this.microbus.addListener<HealthInfoRequest, HealthInfoResponse>({
      type: Messages.HEALTH_REQUEST,
      listener: (request) => (
        this.healthRequestHandler?.(request.payload.body, request.sender)
          .then(response => (
            new Payload(Messages.HEALTH_RESPONSE, response)
          ))
      )
    });
  }

  async start(id?: string) {
    await this.microbus.start(id);
  }

  async stop() {
    await this.microbus.stop();
  }
}