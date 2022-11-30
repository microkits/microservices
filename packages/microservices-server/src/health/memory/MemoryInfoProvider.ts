import os from "os";

export class MemoryInfoProvider {
  getFreeMemory(): number {
    return os.freemem();
  }

  getTotalMemory(): number {
    return os.totalmem();
  }

  getMemoryUsage(): number {
    const free = this.getFreeMemory();
    const total = this.getTotalMemory();

    return (1 - (free / total)) * 100;
  }
}