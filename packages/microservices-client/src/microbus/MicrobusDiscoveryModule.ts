import { Microbus } from "@microkits/microbus";
import { MicrobusOptions } from "@microkits/microbus/dist/Microbus.types";
import { DiscoveryModule } from "../core/DiscoveryModule";
import { MicrobusConnectionFactory } from "./MicrobusConnectionFactory";
import { MicrobusDiscoveryStrategy } from "./MicrobusDiscoveryStrategy";

export class MicrobusDiscoveryModule extends DiscoveryModule {
  constructor(options: MicrobusOptions) {
    const microbus = new Microbus(options);

    super({
      discoveryStrategy: new MicrobusDiscoveryStrategy(microbus),
      connectionFactory: new MicrobusConnectionFactory(microbus)
    });
  }
}