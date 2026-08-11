import {
  useCallback,
  useState,
} from "react";

import type {
  MediaResponse,
  PaginationParams,
} from "@media-sdk/core";

import { useMediaClient } from "./useMediaClient";

interface UseMediaCuratedResult {
  data: MediaResponse | null;
  loading: boolean;
  error: Error | null;
  load: (
    params?: PaginationParams
  ) => Promise<MediaResponse>;
}

export function useMediaCurated(): UseMediaCuratedResult {
  const client = useMediaClient();

  const [data, setData] =
    useState<MediaResponse | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<Error | null>(null);

  const load = useCallback(
    async (params: PaginationParams = {}) => {
      setLoading(true);
      setError(null);

      try {
        const result = await client.curated(params);

        setData(result);

        return result;
      } catch (error) {
        const normalizedError =
          error instanceof Error
            ? error
            : new Error("Unknown media error.");

        setError(normalizedError);

        throw normalizedError;
      } finally {
        setLoading(false);
      }
    },
    [client]
  );

  return {
    data,
    loading,
    error,
    load,
  };
}