export interface MediaClientConfig {
  apiKey: string;
  baseUrl?: string;
  cacheTtl?: number;
}

export interface PaginationParams {
  page?: number;
  perPage?: number;
}

export interface SearchParams extends PaginationParams {
  query: string;
}

export interface MediaPhoto {
  id: number;
  type: "photo";
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographerUrl: string;
  avgColor?: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
  alt: string;
}

export interface MediaVideoFile {
  id: number;
  quality: string;
  fileType: string;
  width?: number;
  height?: number;
  fps?: number;
  link: string;
}

export interface MediaVideo {
  id: number;
  type: "video";
  width: number;
  height: number;
  duration: number;
  image: string;
  url: string;
  user: {
    id: number;
    name: string;
    url: string;
  };
  videoFiles: MediaVideoFile[];
}

export type MediaItem = MediaPhoto | MediaVideo;

export interface MediaResponse {
  items: MediaItem[];
  page: number;
  perPage: number;
  totalResults: number;
  nextPage?: string;
}

export interface MediaSingleResponse {
  item: MediaItem;
}