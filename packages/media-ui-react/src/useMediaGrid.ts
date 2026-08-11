import type React from "react";

import { useCallback, useState } from "react";

import type { MediaGridItemProps, MediaGridProps, MediaItem } from "./types";

export interface UseMediaGridOptions {
  items: MediaItem[];
  loading?: boolean;
  hasMore?: boolean;
  onItemPress?: (item: MediaItem, index: number) => void;
  onLoadMore?: () => Promise<unknown> | void;
}

export interface UseMediaGridResult {
  items: MediaItem[];

  loadingMore: boolean;

  getGridProps: () => MediaGridProps;

  getItemProps: (item: MediaItem, index: number) => MediaGridItemProps;

  loadMore: () => Promise<void>;
}

export function useMediaGrid(options: UseMediaGridOptions): UseMediaGridResult {
  const {
    items,
    loading = false,
    hasMore = true,
    onItemPress,
    onLoadMore,
  } = options;

  const [loadingMore, setLoadingMore] = useState(false);

  const handleItemPress = useCallback(
    (item: MediaItem, index: number) => {
      onItemPress?.(item, index);
    },
    [onItemPress],
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent, item: MediaItem, index: number) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        handleItemPress(item, index);
      }
    },
    [handleItemPress],
  );

  const getGridProps = useCallback((): MediaGridProps => {
    return {
      role: "grid",
      "aria-busy": loading || loadingMore ? true : false,
    };
  }, [loading, loadingMore]);

  const getItemProps = useCallback(
    (item: MediaItem, index: number) => ({
      role: "gridcell" as const,
      tabIndex: 0,
      "aria-label": item.alt ?? `Media item ${item.id}`,

      onClick: () => {
        handleItemPress(item, index);
      },

      onKeyDown: (event: React.KeyboardEvent) =>
        handleKeyDown(event, item, index),
    }),
    [handleItemPress, handleKeyDown],
  );

  const loadMore = useCallback(async () => {
    if (loading || loadingMore || !hasMore || !onLoadMore) {
      return;
    }

    setLoadingMore(true);

    try {
      await onLoadMore();
    } finally {
      setLoadingMore(false);
    }
  }, [loading, loadingMore, hasMore, onLoadMore]);

  return {
    items,
    loadingMore,
    getGridProps,
    getItemProps,
    loadMore,
  };
}
