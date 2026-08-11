import type {
  MediaPhoto,
  MediaResponse,
  MediaSingleResponse,
  MediaVideo,
} from "./types";

import type {
  PexelsPhoto,
  PexelsSearchResponse,
  PexelsVideo,
  PexelsVideoSearchResponse,
} from "./pexels-types";

export function mapPhoto(photo: PexelsPhoto): MediaPhoto {
  return {
    id: photo.id,
    type: "photo",
    width: photo.width,
    height: photo.height,
    url: photo.url,
    photographer: photo.photographer,
    photographerUrl: photo.photographer_url,
    avgColor: photo.avg_color,
    src: {
      original: photo.src.original,
      large2x: photo.src.large2x,
      large: photo.src.large,
      medium: photo.src.medium,
      small: photo.src.small,
      portrait: photo.src.portrait,
      landscape: photo.src.landscape,
      tiny: photo.src.tiny,
    },
    alt: photo.alt,
  };
}

export function mapPhotoResponse(
  response: PexelsSearchResponse,
): MediaResponse {
  return {
    items: response.photos.map(mapPhoto),
    page: response.page,
    perPage: response.per_page,
    totalResults: response.total_results,
    nextPage: response.next_page,
  };
}

export function mapVideoResponse(
  response: PexelsVideoSearchResponse,
): MediaResponse {
  return {
    items: response.videos.map(mapVideo),
    page: response.page,
    perPage: response.per_page,
    totalResults: response.total_results,
    nextPage: response.next_page,
  };
}

export function mapVideo(video: PexelsVideo): MediaVideo {
  return {
    id: video.id,
    type: "video",
    width: video.width,
    height: video.height,
    duration: video.duration,
    image: video.image,
    url: video.url,
    user: {
      id: video.user.id,
      name: video.user.name,
      url: video.user.url,
    },
    videoFiles: video.video_files.map((file) => ({
      id: file.id,
      quality: file.quality,
      fileType: file.file_type,
      width: file.width,
      height: file.height,
      fps: file.fps,
      link: file.link,
    })),
  };
}
