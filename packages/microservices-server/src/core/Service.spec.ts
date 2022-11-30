import { Service } from "./Service";

describe("Service", () => {
  it("should create a Service with a name", () => {
    const service = new Service("v1.users");

    expect(service).toBeDefined();
    expect(service.getName()).toBe("v1.users");
  });

  it("should add a command", () => {
    const service = new Service("v1.users")
      .addCommand("create", () => { })
      .addCommand("update", () => { })

    expect(service).toBeDefined();
    expect(service.hasCommand("create")).toBe(true);
    expect(service.hasCommand("update")).toBe(true);
  });


  it("should return false when not having the command", () => {
    const service = new Service("v1.users")
      .addCommand("create", () => { })

    expect(service).toBeDefined();
    expect(service.hasCommand("create")).toBe(true);
    expect(service.hasCommand("update")).toBe(false);
  });

  it("should dispatch the command", async () => {
    const command = jest.fn();

    const service = new Service("v1.users")
      .addCommand("create", command)

    service.dispatch("create", 1, 2, 3);

    expect(service).toBeDefined();
    expect(command).toBeCalledTimes(1)
    expect(command).toBeCalledWith(1, 2, 3);
  });

  it("should throw a error when command does not exist", async () => {
    const service = new Service("v1.users");

    await expect(
      service.dispatch("create")
    ).rejects.toThrow();
  });

  it("should return a rejected promise when a command fail", async () => {
    const command = jest.fn().mockRejectedValue("error");

    const service = new Service("v1.users")
      .addCommand("create", command)

    await expect(
      service.dispatch("create")
    ).rejects.toBe("error")
  });

  it("should return a rejected promise when a command throws a error", async () => {
    const command = jest.fn().mockImplementation(() => {
      throw new Error();
    })

    const service = new Service("v1.users")
      .addCommand("create", command)

    await expect(
      service.dispatch("create")
    ).rejects.toThrow()
  });
  
});