import { useCallback, useState } from "react";

import type { MediaResponse, SearchParams } from "@media-sdk/core";

import { useMediaClient } from "./useMediaClient";

type MediaSearchType = "photo" | "video";

type SearchState = SearchParams & {
  type: MediaSearchType;
};

interface UseMediaSearchResult {
  data: MediaResponse | null;
  loading: boolean;
  loadingMore: boolean;
  error: Error | null;

  search: (params: SearchParams) => Promise<MediaResponse>;
  searchVideos: (params: SearchParams) => Promise<MediaResponse>;

  loadMore: () => Promise<MediaResponse | null>;

  hasMore: boolean;
}

export function useMediaSearch(): UseMediaSearchResult {
  const client = useMediaClient();

  const [data, setData] = useState<MediaResponse | null>(null);

  const [loading, setLoading] = useState(false);

  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState<Error | null>(null);

  const [lastSearch, setLastSearch] = useState<SearchState | null>(null);

  const search = useCallback(
    async (params: SearchParams) => {
      setLoading(true);
      setError(null);

      try {
        const result = await client.search(params);

        setData(result);
        setLastSearch({ ...params, type: "photo" });

        return result;
      } catch (error) {
        const normalizedError =
          error instanceof Error ? error : new Error("Unknown media error.");

        setError(normalizedError);

        throw normalizedError;
      } finally {
        setLoading(false);
      }
    },
    [client],
  );

  const searchVideos = useCallback(
    async (params: SearchParams) => {
      setLoading(true);
      setError(null);

      try {
        const result = await client.searchVideos(params);

        setData(result);
        setLastSearch({ ...params, type: "video" });

        return result;
      } catch (error) {
        const normalizedError =
          error instanceof Error ? error : new Error("Unknown media error.");

        setError(normalizedError);

        throw normalizedError;
      } finally {
        setLoading(false);
      }
    },
    [client],
  );

  const loadMore = useCallback(async () => {
    if (!data?.nextPage || loading || loadingMore || !lastSearch) {
      return null;
    }

    const nextPageUrl = new URL(data.nextPage);

    const nextPage = Number(nextPageUrl.searchParams.get("page"));

    if (!nextPage) {
      return null;
    }

    setLoadingMore(true);
    setError(null);

    try {
      const nextResult = await client.search({
        ...lastSearch,
        page: nextPage,
      });

      setData((current) => {
        if (!current) {
          return nextResult;
        }

        return {
          ...nextResult,
          items: [...current.items, ...nextResult.items],
        };
      });

      setLastSearch((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          page: nextPage,
        };
      });

      return nextResult;
    } catch (error) {
      const normalizedError =
        error instanceof Error ? error : new Error("Unknown media error.");

      setError(normalizedError);

      throw normalizedError;
    } finally {
      setLoadingMore(false);
    }
  }, [client, data, loading, loadingMore, lastSearch]);

  return {
    data,
    loading,
    loadingMore,
    error,
    search,
    searchVideos,
    loadMore,
    hasMore: Boolean(data?.nextPage),
  };
}
