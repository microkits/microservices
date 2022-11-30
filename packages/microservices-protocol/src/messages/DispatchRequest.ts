export interface DispatchRequest {
  readonly service: string;
  readonly command: string;
  readonly params: unknown[];
}