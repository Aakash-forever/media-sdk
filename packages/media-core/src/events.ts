export type MediaEventType = "view" | "download";

export interface MediaEvent {
  type: MediaEventType;
  mediaId: number;
  timestamp: number;
}

type MediaEventListener = (event: MediaEvent) => void;

export class MediaEventEmitter {
  private listeners = new Map<
    MediaEventType,
    Set<MediaEventListener>
  >();

  on(
    type: MediaEventType,
    listener: MediaEventListener
  ): () => void {
    const listeners = this.listeners.get(type) ?? new Set();

    listeners.add(listener);

    this.listeners.set(type, listeners);

    return () => {
      listeners.delete(listener);
    };
  }

  emit(
    type: MediaEventType,
    mediaId: number
  ): void {
    const event: MediaEvent = {
      type,
      mediaId,
      timestamp: Date.now(),
    };

    this.listeners.get(type)?.forEach((listener) => {
      listener(event);
    });
  }
}