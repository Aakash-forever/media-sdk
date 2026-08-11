import type React from "react";

import type { MediaItem } from "@media-sdk/ui-react";

interface MediaLightboxProps {
  item: MediaItem;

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

  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function MediaLightbox({
  item,
  getDialogProps,
  getCloseButtonProps,
  getPreviousButtonProps,
  getNextButtonProps,
}: MediaLightboxProps) {
  return (
    <div className="lightbox-backdrop">
      <div {...getDialogProps()} className="lightbox">
        <button {...getCloseButtonProps()} className="lightbox-close">
          ×
        </button>

        <button {...getPreviousButtonProps()} className="lightbox-prev">
          ←
        </button>

        <div className="lightbox-content">
          {item.type === "image" ? (
            <img src={item.src} alt={item.alt ?? ""} />
          ) : (
            <video src={item.src} poster={item.thumbnail} controls autoPlay />
          )}
        </div>

        <button {...getNextButtonProps()} className="lightbox-next">
          →
        </button>
      </div>
    </div>
  );
}
