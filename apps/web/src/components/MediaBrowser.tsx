import { useEffect, useMemo, useState } from "react";

import type { FormEvent } from "react";

import { useMediaSearch } from "@media-sdk/react";

import { useMediaGrid, useMediaLightbox } from "@media-sdk/ui-react";

import { toUIMediaItem } from "../types";

import { MediaGrid } from "./MediaGrid";
import { MediaLightbox } from "./MediaLightbox";
import { MediaReels } from "./MediaReels";

export function MediaBrowser() {
  const {
    data,
    loading,
    loadingMore,
    error,
    search,
    searchVideos,
    loadMore,
    hasMore,
  } = useMediaSearch();

  useEffect(() => {
    void search({
      query: "nature",
      page: 1,
      perPage: 20,
    });
  }, [search]);

  const [query, setQuery] = useState("");

  const [submittedQuery, setSubmittedQuery] = useState("nature");

  const [showReels, setShowReels] = useState(false);

  const handleLoadVideos = async () => {
    await searchVideos({
      query: submittedQuery,
      page: 1,
      perPage: 10,
    });

    setShowReels(true);
  };

  const items = useMemo(() => {
    return data?.items.map(toUIMediaItem) ?? [];
  }, [data]);

  const {
    getGridProps,
    getItemProps,
    loadMore: loadMoreGrid,
  } = useMediaGrid({
    items,
    loading,
    hasMore,
    onItemPress: (_item, index: number) => {
      open(index);
    },
    onLoadMore: loadMore,
  });

  const {
    isOpen,
    activeItem,
    open,
    close,
    next,
    previous,
    getDialogProps,
    getCloseButtonProps,
    getPreviousButtonProps,
    getNextButtonProps,
  } = useMediaLightbox({
    items,
  });

  const handleSearch = async (event: FormEvent) => {
    event.preventDefault();

    const value = query.trim();

    if (!value) {
      return;
    }

    setSubmittedQuery(value);

    await search({
      query: value,
      page: 1,
      perPage: 20,
    });
  };

  return (
    <main>
      <header>
        <h1>Media SDK</h1>

        <p>Search photos and explore media.</p>

        <form onSubmit={handleSearch}>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search media..."
          />

          <button type="submit">Search</button>
        </form>

        <div className="media-actions">
          <button type="button" onClick={() => setShowReels(false)}>
            Photos
          </button>

          <button type="button" onClick={handleLoadVideos}>
            Reels
          </button>
        </div>

        <p>
          Showing results for: <strong>{submittedQuery}</strong>
        </p>
      </header>

      {loading && <p>Loading...</p>}

      {error && <p>Error: {error.message}</p>}

      {!loading && !error && items.length > 0 && (
        <>
          {showReels ? (
            <MediaReels items={items} />
          ) : (
            <MediaGrid
              items={items}
              getGridProps={getGridProps}
              getItemProps={getItemProps}
            />
          )}

          {hasMore && !showReels && (
            <div className="load-more-container">
              <button
                type="button"
                onClick={loadMoreGrid}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </>
      )}

      {isOpen && activeItem && (
        <MediaLightbox
          item={activeItem}
          getDialogProps={getDialogProps}
          getCloseButtonProps={getCloseButtonProps}
          getPreviousButtonProps={getPreviousButtonProps}
          getNextButtonProps={getNextButtonProps}
          onClose={close}
          onNext={next}
          onPrevious={previous}
        />
      )}
    </main>
  );
}
