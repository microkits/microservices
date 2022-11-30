import { DispatchRequest, DispatchResponse, HealthInfoRequest, HealthInfoResponse, PingRequest, PingResponse } from "@microkits/microservices-protocol";

export interface Connection {
  sendDispatchRequest(request: DispatchRequest, receiver: string): Promise<DispatchResponse>;
  sendHealthInfoRequest(request: HealthInfoRequest, receiver: string): Promise<HealthInfoResponse>;
  sendPingRequest(request: PingRequest, receiver: string): Promise<PingResponse>;
}
