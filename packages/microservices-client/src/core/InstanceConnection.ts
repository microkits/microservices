import {
  DispatchRequest,
  DispatchResponse,
  HealthInfoRequest,
  HealthInfoResponse,
  PingRequest,
  PingResponse
} from "@microkits/microservices-protocol";

export interface InstanceConnection {
  sendDispatchRequest(request: DispatchRequest, timeout: number): Promise<DispatchResponse>;
  sendHealthInfoRequest(request: HealthInfoRequest, timeout: number): Promise<HealthInfoResponse>;
  sendPingRequest(request: PingRequest, timeout: number): Promise<PingResponse>;
}