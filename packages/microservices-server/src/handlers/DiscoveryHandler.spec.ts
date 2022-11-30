import { DiscoveryHandler } from "./DiscoveryHandler";
import { Service } from "../core/Service";

describe("DiscoveryHandler", () => {
  it("should return a ServicesMessage with empty services array", async () => {
    const services = new Map();
    const handler = new DiscoveryHandler(services);

    const response = await handler.execute({
      services: ["v1.users"]
    });

    expect(response).toBeDefined();
    expect(response.services).toBeDefined();
    expect(response.services).toHaveLength(0);
  });

  it("should return a ServicesMessage with services and commands", async () => {
    const services = new Map();
    const handler = new DiscoveryHandler(services);

    const service = new Service("v1.users")
      .addCommand("create", () => { })
      .addCommand("update", () => { })

    services.set(service.getName(), service);

    const response = await handler.execute({
      services: ["v1.users"]
    });

    expect(response).toBeDefined();
    expect(response.services).toBeDefined();
    expect(response.services).toHaveLength(1);
    expect(response.services[0].commands).toBeDefined();
    expect(response.services[0].commands).toHaveLength(2);
    expect(response.services[0].commands[0]).toBe("create");
    expect(response.services[0].commands[1]).toBe("update");
  });
});