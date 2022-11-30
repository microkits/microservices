export class HealthInfoResponse {
  cpu: {
    cores: number;
    usage: number;
  };
  memory: {
    free: number;
    total: number;
    usage: number;
  };
};