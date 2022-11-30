export interface DispatchOptions {
  service: string;
  command: string;
  params?: unknown[];
  timeout: number;
}

export interface PingOptions {
  timeout: number;
}

export interface RefreshOptions {
  timeout: number
}

export class InstanceHealth {
  timestamp: number;
  cpu: {
    cores: number;
    usage: number;
  };
  memory: {
    free: number;
    total: number;
    usage: number;
  };
  network: {
    latency: number;
  }
}