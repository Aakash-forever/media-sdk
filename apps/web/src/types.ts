import type {
  MediaItem as CoreMediaItem,
  MediaVideoFile,
} from "@media-sdk/core";

import type { MediaItem as UIMediaItem } from "@media-sdk/ui-react";

export function toUIMediaItem(item: CoreMediaItem): UIMediaItem {
  if (item.type === "photo") {
    return {
      id: item.id,
      type: "image",
      src: item.src.large,
      thumbnail: item.src.medium,
      alt: item.alt,
      width: item.width,
      height: item.height,
    };
  }

  const videoFile: MediaVideoFile | undefined =
    item.videoFiles.find((file: MediaVideoFile) => file.quality === "hd") ??
    item.videoFiles[0];

  return {
    id: item.id,
    type: "video",
    src: videoFile?.link ?? item.url,
    thumbnail: item.image,
    alt: `Video by ${item.user.name}`,
    width: item.width,
    height: item.height,
  };
}
