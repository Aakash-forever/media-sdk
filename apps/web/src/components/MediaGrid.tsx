import type {
  MediaGridItemProps,
  MediaGridProps,
  MediaItem,
} from "@media-sdk/ui-react";

interface MediaGridComponentProps {
  items: MediaItem[];

  getGridProps: () => MediaGridProps;

  getItemProps: (item: MediaItem, index: number) => MediaGridItemProps;
}

export function MediaGrid({
  items,
  getGridProps,
  getItemProps,
}: MediaGridComponentProps) {
  return (
    <div {...getGridProps()} className="media-grid">
      {items.map((item, index) => {
        const props = getItemProps(item, index);

        return (
          <article key={item.id} {...props} className="media-card">
            {item.type === "image" ? (
              <img
                src={item.thumbnail ?? item.src}
                alt={item.alt ?? ""}
                loading="lazy"
              />
            ) : (
              <video
                src={item.src}
                poster={item.thumbnail}
                muted
                preload="metadata"
              />
            )}
          </article>
        );
      })}
    </div>
  );
}
