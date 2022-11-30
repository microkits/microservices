import { Microbus } from "@microkits/microbus";
import { MicrobusOptions } from "@microkits/microbus/dist/Microbus.types";
import { DiscoveryModule } from "../core/DiscoveryModule";
import { MicrobusConnectionFactory } from "./MicrobusConnectionFactory";
import { MicrobusInstanceDiscovery } from "./MicrobusInstanceDiscovery";

export class MicrobusDiscoveryModule extends DiscoveryModule {
  constructor(options: MicrobusOptions) {
    const microbus = new Microbus(options);

    super({
      instanceDiscovery: new MicrobusInstanceDiscovery(microbus),
      connectionFactory: new MicrobusConnectionFactory(microbus)
    });
  }
}