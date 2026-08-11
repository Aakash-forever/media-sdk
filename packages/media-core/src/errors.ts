export class MediaError extends Error {
  constructor(message: string) {
    super(message);

    this.name = "MediaError";

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class MediaConfigurationError extends MediaError {
  constructor(message: string) {
    super(message);

    this.name = "MediaConfigurationError";
  }
}

export class MediaApiError extends MediaError {
  readonly status: number;
  readonly statusText: string;

  constructor(
    message: string,
    status: number,
    statusText: string
  ) {
    super(message);

    this.name = "MediaApiError";
    this.status = status;
    this.statusText = statusText;
  }
}

export class MediaNetworkError extends MediaError {
  readonly cause?: unknown;

  constructor(message: string, cause?: unknown) {
    super(message);

    this.name = "MediaNetworkError";
    this.cause = cause;
  }
}