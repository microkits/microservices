import { Service } from "../core/Service";
import { DispatchHandler } from "./DispatchHandler";

describe("DispatchHandler", () => {
  it("should call a command", async () => {
    const services = new Map();
    const command = jest.fn();

    const handler = new DispatchHandler(services);

    const service = new Service("v1.users")
      .addCommand("create", command)

    services.set(service.getName(), service);

    const response = await handler.execute({
      service: "v1.users",
      command: "create",
      params: [1, 2, 3]
    });

    expect(response).toBeDefined();
    expect(response.success).toBe(true);
    expect(command).toBeCalledTimes(1);
    expect(command).toBeCalledWith(1, 2, 3);
  });

  it("should return an error response when the command throws an error", async () => {
    const services = new Map();
    const command = jest.fn().mockImplementation(() => {
      throw Error("error");
    });

    const handler = new DispatchHandler(services);

    const service = new Service("v1.users")
      .addCommand("create", command)

    services.set(service.getName(), service);

    const response = await handler.execute({
      service: "v1.users",
      command: "create",
      params: [1, 2, 3]
    });

    expect(response).toBeDefined();
    expect(response.success).toBe(false);
  });

  it("should throw an error when the service doesn't exist", async () => {
    const services = new Map();
    const handler = new DispatchHandler(services);

    await expect(() => (
      handler.execute({
        service: "v1.users",
        command: "create",
        params: [1, 2, 3]
      })
    )).rejects.toThrow();
  });
});