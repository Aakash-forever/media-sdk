import { useContext } from "react";
import { MediaClient } from "@media-sdk/core";
import { MediaClientContext } from "./context";


export function useMediaClient(): MediaClient {
  const client = useContext(MediaClientContext);

  if (!client) {
    throw new Error(
      "useMediaClient must be used inside a MediaProvider."
    );
  }

  return client;
}