import { useMediaReelSwiper } from "@media-sdk/ui-react";

import type { MediaItem } from "@media-sdk/ui-react";

interface MediaReelsProps {
  items: MediaItem[];
}

export function MediaReels({ items }: MediaReelsProps) {
  const { getContainerProps, getItemProps } = useMediaReelSwiper({
    items,
  });

  return (
    <div {...getContainerProps()} className="reels">
      {items.map((item, index) => (
        <div key={item.id} {...getItemProps(index)} className="reel">
          {item.type === "video" ? (
            <video
              src={item.src}
              poster={item.thumbnail}
              controls
              playsInline
              preload="metadata"
            />
          ) : (
            <img src={item.src} alt={item.alt ?? ""} />
          )}
        </div>
      ))}
    </div>
  );
}
