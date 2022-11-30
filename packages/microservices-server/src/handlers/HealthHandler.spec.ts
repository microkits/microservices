import { HealthHandler } from "./HealthHandler"

describe("HealthHandler", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  it("should return the same timestamp as request", async () => {
    const handler = new HealthHandler();

    const response = await handler.execute({
      timestamp: 123
    });

    expect(response).toBeDefined();
    expect(response.timestamp).toBeDefined();
    expect(response.timestamp).toBe(123);
  });

  it("should return undefined cpu usage when there are not enough samples", async () => {
    const handler = new HealthHandler();

    const response = await handler.execute({
      timestamp: 123
    });

    expect(response).toBeDefined();
    expect(response.cpu).toBeDefined();
    expect(response.cpu.usage).toBeUndefined();
  });

  it("should return cpu usage information", async () => {
    const handler = new HealthHandler();

    jest.advanceTimersByTime(2000);

    const response = await handler.execute({
      timestamp: 123
    });

    expect(response).toBeDefined();
    expect(response.cpu).toBeDefined();
    expect(response.cpu.cores).toBeDefined();
    expect(response.cpu.usage).toBeDefined();
  });

  it("should return memory usage information", async () => {
    const handler = new HealthHandler();

    const response = await handler.execute({
      timestamp: 123
    });

    expect(response).toBeDefined();
    expect(response.memory).toBeDefined();
    expect(response.memory.free).toBeDefined();
    expect(response.memory.total).toBeDefined();
    expect(response.memory.usage).toBeDefined();
  });

  it("should return uptime information", async () => {
    const handler = new HealthHandler();

    const response = await handler.execute({
      timestamp: 123
    });

    expect(response).toBeDefined();
    expect(response.uptime).toBeDefined();
  });
});
