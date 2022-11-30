import { Microbus, Payload } from "@microkits/microbus";
import { DispatchRequest, DispatchResponse, HealthInfoRequest, HealthInfoResponse, Messages, PingRequest, PingResponse } from "@microkits/microservices-protocol";
import { InstanceConnection } from "../core/InstanceConnection";

export class MicrobusInstanceConnection implements InstanceConnection {
  constructor(
    private readonly id: string,
    private readonly microbus: Microbus
  ) { }

  async sendDispatchRequest(request: DispatchRequest, timeout: number): Promise<DispatchResponse> {
    const response = await this.microbus.send
      <DispatchRequest, DispatchResponse>({
        payload: new Payload(Messages.DISPATCH_REQUEST, request),
        receiver: this.id,
        timeout
      });

    if (typeof (response) != "undefined") {
      return response.payload.body;
    }
  }

  async sendHealthInfoRequest(request: HealthInfoRequest, timeout: number): Promise<HealthInfoResponse> {
    const response = await this.microbus.send
      <HealthInfoRequest, HealthInfoResponse>({
        payload: new Payload(Messages.HEALTH_REQUEST, request),
        receiver: this.id,
        timeout
      });

    if (typeof (response) != "undefined") {
      return response.payload.body;
    }
  }

  async sendPingRequest(request: PingRequest, timeout: number): Promise<PingResponse> {
    const response = await this.microbus.send
      <PingRequest, PingResponse>({
        payload: new Payload(Messages.PING_REQUEST, {
          timestamp: Date.now()
        }),
        receiver: this.id,
        timeout
      });

    if (typeof (response) != "undefined") {
      return response.payload.body;
    }
  }
}