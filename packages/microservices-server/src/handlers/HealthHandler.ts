import { HealthInfoRequest, HealthInfoResponse } from "@microkits/microservices-protocol";
import { CpuInfoProvider } from "../health/cpu/CpuInfoProvider";
import { MemoryInfoProvider } from "../health/memory/MemoryInfoProvider";

export class HealthHandler {
  private readonly cpu: CpuInfoProvider;
  private readonly memory: MemoryInfoProvider;

  constructor() {
    this.cpu = new CpuInfoProvider();
    this.memory = new MemoryInfoProvider();
  }

  async execute(request: HealthInfoRequest): Promise<HealthInfoResponse> {
    const response: HealthInfoResponse = {
      cpu: {
        cores: this.cpu.getNumberOfCores(),
        usage: this.cpu.getLoadAverage()
      },
      memory: {
        free: this.memory.getFreeMemory(),
        total: this.memory.getTotalMemory(),
        usage: this.memory.getMemoryUsage()
      }
    }

    return response;
  }
}