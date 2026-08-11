import {
  useCallback,
  useState,
} from "react";

import type {
  MediaSingleResponse,
} from "@media-sdk/core";

import { useMediaClient } from "./useMediaClient";

interface UseMediaItemResult {
  data: MediaSingleResponse | null;
  loading: boolean;
  error: Error | null;
  getById: (
    id: number
  ) => Promise<MediaSingleResponse>;
}

export function useMediaItem(): UseMediaItemResult {
  const client = useMediaClient();

  const [data, setData] =
    useState<MediaSingleResponse | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<Error | null>(null);

  const getById = useCallback(
    async (id: number) => {
      setLoading(true);
      setError(null);

      try {
        const result = await client.getById(id);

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
    getById,
  };
}