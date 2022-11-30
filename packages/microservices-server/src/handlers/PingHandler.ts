import { PingRequest, PingResponse } from "@microkits/microservices-protocol";

export class PingHandler {
  async execute(request: PingRequest): Promise<PingResponse> {
    return {
      timestamp: request.timestamp
    };
  }
}