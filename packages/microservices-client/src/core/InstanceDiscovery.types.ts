export interface InstanceDiscovered {
  id: string;
  services: {
    name: string;
    commands: string[]
  }[];
}