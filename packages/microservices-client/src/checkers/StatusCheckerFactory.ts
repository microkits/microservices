import { DefaultStatusChecker } from "./DefaultStatusChecker";
import { StatusChecker } from "./StatusChecker";
import { StatusCheckerOptions } from "./StatusCheckerFactory.types";

export class StatusCheckerFactory {
  static create<T extends keyof StatusCheckerOptions>(type: T, options?: StatusCheckerOptions[T]): StatusChecker {
    switch (type) {
      case "DEFAULT":
        return new DefaultStatusChecker(options);

      default:
        throw new Error("TODO: status checker");
    }
  }
}