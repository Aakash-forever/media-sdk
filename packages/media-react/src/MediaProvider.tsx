import {
  useMemo,
  type ReactNode,
} from "react";

import {
  MediaClient,
  type MediaClientConfig,
} from "@media-sdk/core";

import { MediaClientContext } from "./context";

export interface MediaProviderProps
  extends MediaClientConfig {
  children: ReactNode;
}

export function MediaProvider({
  children,
  apiKey,
  baseUrl,
  cacheTtl,
}: MediaProviderProps) {
  const client = useMemo(
    () =>
      new MediaClient({
        apiKey,
        baseUrl,
        cacheTtl,
      }),
    [apiKey, baseUrl, cacheTtl]
  );

  return (
    <MediaClientContext.Provider value={client}>
      {children}
    </MediaClientContext.Provider>
  );
}