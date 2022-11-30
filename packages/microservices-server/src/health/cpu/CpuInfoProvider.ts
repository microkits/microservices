import os from "os";

interface CpuTimes {
  totalTick: number;
  totalIdle: number;
}

export class CpuInfoProvider {
  private samples: CpuTimes[];

  constructor(delay: number = 250, repetitions: number = 5) {
    this.samples = [];

    setInterval(() => {
      const times = this.getCpuTimes();

      if (repetitions < this.samples.length) {
        this.samples.shift();
      }

      this.samples.push(times);
    }, delay);
  }

  private getCpuTimes(): CpuTimes {
    let cpus = os.cpus();
    let totalIdle = 0;
    let totalTick = 0;

    for (const cpu of cpus) {
      for (const type in cpu.times) {
        totalTick += cpu.times[type];
      }

      totalIdle += cpu.times.idle;
    }

    return {
      totalIdle, totalTick
    }
  }

  getNumberOfCores(): number {
    return os.cpus().length;
  }

  getLoadAverage(): number {
    if (this.samples.length < 2) {
      return undefined;
    }

    const samples = [...this.samples];

    const sum = samples.reduce((total, times, index) => {
      const previous = samples[Math.max(0, index - 1)];
      const deltaTick = times.totalTick - previous.totalTick;
      const deltaIdle = times.totalIdle - previous.totalIdle;

      const usage = (1 - (deltaIdle / deltaTick)) || 0;

      return total + usage;
    }, 0);

    return sum / samples.length * 100;
  };
}