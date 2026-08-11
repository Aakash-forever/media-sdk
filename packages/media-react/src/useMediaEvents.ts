import { useEffect } from "react";

import type {
  MediaEvent,
  MediaEventType,
} from "@media-sdk/core";

import { useMediaClient } from "./useMediaClient";

export function useMediaEvents(
  type: MediaEventType,
  listener: (event: MediaEvent) => void
) {
  const client = useMediaClient();

  useEffect(() => {
    return client.on(type, listener);
  }, [client, type, listener]);
}