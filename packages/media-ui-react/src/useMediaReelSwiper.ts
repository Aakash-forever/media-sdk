import { useCallback, useEffect, useRef, useState } from "react";

import type React from "react";

import type { MediaItem } from "./types";

export interface UseMediaReelSwiperOptions {
  items: MediaItem[];

  initialIndex?: number;

  onActiveItemChange?: (item: MediaItem, index: number) => void;
}

export interface UseMediaReelSwiperResult {
  activeIndex: number;

  getContainerProps: () => {
    ref: React.RefObject<HTMLDivElement | null>;
    role: "list";
    tabIndex: number;
    onKeyDown: (event: React.KeyboardEvent) => void;
  };

  getItemProps: (index: number) => {
    role: "listitem";
    "aria-current": boolean;
    "data-reel-index": number;
    tabIndex: number;
    ref: (element: HTMLDivElement | null) => void;
  };

  goTo: (index: number) => void;

  next: () => void;

  previous: () => void;
}

export function useMediaReelSwiper(
  options: UseMediaReelSwiperOptions,
): UseMediaReelSwiperResult {
  const { items, initialIndex = 0, onActiveItemChange } = options;

  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const containerRef = useRef<HTMLDivElement>(null);

  const itemRefs = useRef(new Map<number, HTMLDivElement>());

  const setItemRef = useCallback(
    (index: number, element: HTMLDivElement | null) => {
      if (element) {
        itemRefs.current.set(index, element);
      } else {
        itemRefs.current.delete(index);
      }
    },
    [],
  );

  const updateActiveIndex = useCallback(
    (index: number) => {
      if (index < 0 || index >= items.length) {
        return;
      }

      setActiveIndex(index);

      const item = items[index];

      if (item) {
        onActiveItemChange?.(item, index);
      }
    },
    [items, onActiveItemChange],
  );

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= items.length) {
        return;
      }

      const element = itemRefs.current.get(index);

      element?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });

      updateActiveIndex(index);
    },
    [items.length, updateActiveIndex],
  );

  const next = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const previous = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      switch (event.key) {
        case "ArrowDown":
        case "PageDown":
          event.preventDefault();
          next();
          break;

        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          previous();
          break;
      }
    },
    [next, previous],
  );

  const getContainerProps = useCallback(() => {
    return {
      ref: containerRef,
      role: "list" as const,
      tabIndex: 0,
      onKeyDown: handleKeyDown,
    };
  }, [handleKeyDown]);

  const getItemProps = useCallback(
    (index: number) => {
      return {
        role: "listitem" as const,
        "aria-current": activeIndex === index,
        "data-reel-index": index,
        tabIndex: activeIndex === index ? 0 : -1,
        ref: (element: HTMLDivElement | null) => {
          setItemRef(index, element);
        },
      };
    },
    [activeIndex, setItemRef],
  );

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const container = containerRef.current;

    if (!container) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visibleEntry) {
          return;
        }

        const index = Number(
          (visibleEntry.target as HTMLElement).dataset.reelIndex,
        );

        if (!Number.isNaN(index)) {
          updateActiveIndex(index);
        }
      },
      {
        root: container,
        threshold: [0.6, 0.8, 1],
      },
    );

    itemRefs.current.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [items.length, updateActiveIndex]);

  return {
    activeIndex,
    getContainerProps,
    getItemProps,
    goTo,
    next,
    previous,
  };
}
