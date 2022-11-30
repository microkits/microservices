export interface DiscoveryResponse {
  services: {
    name: string;
    commands: string[]
  }[];
}