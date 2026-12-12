export class ToolExecutionError extends Error {
  constructor(
    public readonly reason: 'Unknown Tool' | 'Tool Execution Error',
    public readonly error?: string,
  ) {
    super(error ? `${reason}: ${error}` : reason);

    this.name = 'ToolExecutionError';

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
