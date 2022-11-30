import { DiscoveryRequest, DispatchRequest, DispatchResponse, HealthInfoRequest, HealthInfoResponse, PingRequest, PingResponse, ServicesMessage } from "@microkits/microservices-protocol";

interface Handler<Request, Response> {
  (request: Request, sender: string): Promise<Response>
}

export abstract class ServerConnection {
  protected healthRequestHandler: Handler<HealthInfoRequest, HealthInfoResponse>;
  protected dispatchRequestHandler: Handler<DispatchRequest, DispatchResponse>;
  protected discoveryRequestHandler: Handler<DiscoveryRequest, ServicesMessage>;
  protected pingRequestHandler: Handler<PingRequest, PingResponse>;

  setHealthRequestHandler(handler: Handler<HealthInfoRequest, HealthInfoResponse>) {
    this.healthRequestHandler = handler;
  }

  setDispatchRequestHandler(handler: Handler<DispatchRequest, DispatchResponse>) {
    this.dispatchRequestHandler = handler;
  }

  setDiscoveryRequestHandler(handler: Handler<DiscoveryRequest, ServicesMessage>) {
    this.discoveryRequestHandler = handler;
  }

  setPingRequestHandler(handler: Handler<PingRequest, PingResponse>) {
    this.pingRequestHandler = handler;
  }
  
  async start?(id?: string): Promise<void>;
  async stop?(): Promise<void>;
}