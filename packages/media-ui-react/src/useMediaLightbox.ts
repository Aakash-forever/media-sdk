import { useCallback, useEffect, useRef, useState } from "react";

import type React from "react";

import type { MediaItem } from "./types";

export interface UseMediaLightboxOptions {
  items: MediaItem[];
  initialIndex?: number;
  onOpen?: (item: MediaItem) => void;
  onClose?: () => void;
}

export interface UseMediaLightboxResult {
  isOpen: boolean;
  activeIndex: number;
  activeItem: MediaItem | null;

  open: (index: number) => void;
  close: () => void;
  next: () => void;
  previous: () => void;

  getDialogProps: () => {
    role: "dialog";
    "aria-modal": true;
    "aria-label": string;
    tabIndex: number;
    ref: React.RefObject<HTMLDivElement | null>;
    onKeyDown: (event: React.KeyboardEvent) => void;
  };

  getCloseButtonProps: () => {
    type: "button";
    "aria-label": string;
    onClick: () => void;
  };

  getPreviousButtonProps: () => {
    type: "button";
    "aria-label": string;
    onClick: () => void;
  };

  getNextButtonProps: () => {
    type: "button";
    "aria-label": string;
    onClick: () => void;
  };
}

export function useMediaLightbox(
  options: UseMediaLightboxOptions,
): UseMediaLightboxResult {
  const { items, initialIndex = 0, onOpen, onClose } = options;

  const [isOpen, setIsOpen] = useState(false);

  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const previousFocus = useRef<HTMLElement | null>(null);

  const activeItem = items[activeIndex] ?? null;

  const dialogRef = useRef<HTMLDivElement>(null);

  const open = useCallback(
    (index: number) => {
      if (!items[index]) {
        return;
      }

      previousFocus.current = document.activeElement as HTMLElement;

      setActiveIndex(index);
      setIsOpen(true);

      onOpen?.(items[index]);
    },
    [items, onOpen],
  );

  const close = useCallback(() => {
    setIsOpen(false);

    onClose?.();

    requestAnimationFrame(() => {
      previousFocus.current?.focus();
    });
  }, [onClose]);

  const next = useCallback(() => {
    setActiveIndex((current) => {
      if (current >= items.length - 1) {
        return current;
      }

      return current + 1;
    });
  }, [items.length]);

  const previous = useCallback(() => {
    setActiveIndex((current) => {
      if (current <= 0) {
        return current;
      }

      return current - 1;
    });
  }, []);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      switch (event.key) {
        case "Escape":
          event.preventDefault();
          close();
          break;

        case "ArrowRight":
          event.preventDefault();
          next();
          break;

        case "ArrowLeft":
          event.preventDefault();
          previous();
          break;
      }
    },
    [close, next, previous],
  );

  const getDialogProps = useCallback(() => {
    return {
      role: "dialog" as const,
      "aria-modal": true as const,
      "aria-label": "Media viewer",
      tabIndex: -1,
      ref: dialogRef,
      onKeyDown: handleKeyDown,
    };
  }, [handleKeyDown]);

  const getCloseButtonProps = useCallback(() => {
    return {
      type: "button" as const,
      "aria-label": "Close media viewer",
      onClick: close,
    };
  }, [close]);

  const getPreviousButtonProps = useCallback(() => {
    return {
      type: "button" as const,
      "aria-label": "Previous media",
      onClick: previous,
    };
  }, [previous]);

  const getNextButtonProps = useCallback(() => {
    return {
      type: "button" as const,
      "aria-label": "Next media",
      onClick: next,
    };
  }, [next]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    dialogRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", handleDocumentKeyDown);

    return () => {
      document.removeEventListener("keydown", handleDocumentKeyDown);
    };
  }, [isOpen, close]);

  return {
    isOpen,
    activeIndex,
    activeItem,
    open,
    close,
    next,
    previous,
    getDialogProps,
    getCloseButtonProps,
    getPreviousButtonProps,
    getNextButtonProps,
  };
}
