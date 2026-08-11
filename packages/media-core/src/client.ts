import { MemoryCache } from "./cache";
import { mapPhoto, mapPhotoResponse, mapVideoResponse } from "./mappers";

import {
  MediaConfigurationError,
  MediaApiError,
  MediaNetworkError,
} from "./errors";

import {
  MediaEventEmitter,
  type MediaEventType,
  type MediaEvent,
} from "./events";

import type {
  MediaClientConfig,
  PaginationParams,
  SearchParams,
  MediaResponse,
  MediaSingleResponse,
} from "./types";

import type {
  PexelsPhoto,
  PexelsSearchResponse,
  PexelsVideoSearchResponse,
} from "./pexels-types";

const DEFAULT_BASE_URL = "https://api.pexels.com";

export class MediaClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly cache: MemoryCache;
  private readonly events: MediaEventEmitter;
  private readonly pendingRequests = new Map<string, Promise<unknown>>();

  constructor(config: MediaClientConfig) {
    if (!config.apiKey) {
      throw new MediaConfigurationError("MediaClient requires an API key.");
    }

    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;
    this.events = new MediaEventEmitter();
    this.events.on("view", (event) => {
      console.log("[media-sdk] view", event);
    });

    this.events.on("download", (event) => {
      console.log("[media-sdk] download", event);
    });

    this.cache = new MemoryCache(config.cacheTtl ?? 60_000);
  }

  on(type: MediaEventType, listener: (event: MediaEvent) => void): () => void {
    return this.events.on(type, listener);
  }

  trackView(mediaId: number): void {
    this.events.emit("view", mediaId);
  }

  trackDownload(mediaId: number): void {
    this.events.emit("download", mediaId);
  }

  clearCache(): void {
    this.cache.clear();
  }

  async search(params: SearchParams): Promise<MediaResponse> {
    const query = new URLSearchParams({
      query: params.query,
      page: String(params.page ?? 1),
      per_page: String(params.perPage ?? 20),
    });

    const response = await this.request<PexelsSearchResponse>(
      `/v1/search?${query.toString()}`,
    );

    return mapPhotoResponse(response);
  }

  async searchVideos(params: SearchParams): Promise<MediaResponse> {
    const query = new URLSearchParams();

    query.set("query", params.query);

    if (params.page) {
      query.set("page", String(params.page));
    }

    if (params.perPage) {
      query.set("per_page", String(params.perPage));
    }

    const response = await this.request<PexelsVideoSearchResponse>(
      `/videos/search?${query.toString()}`,
    );

    return mapVideoResponse(response);
  }

  async curated(params: PaginationParams = {}): Promise<MediaResponse> {
    const query = new URLSearchParams({
      page: String(params.page ?? 1),
      per_page: String(params.perPage ?? 20),
    });

    const response = await this.request<PexelsSearchResponse>(
      `/v1/curated?${query.toString()}`,
    );

    return mapPhotoResponse(response);
  }

  async getById(id: number): Promise<MediaSingleResponse> {
    const photo = await this.request<PexelsPhoto>(`/v1/photos/${id}`);

    return {
      item: mapPhoto(photo),
    };
  }
  private async fetchFromApi<T>(path: string): Promise<T> {
    let response: Response;

    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        headers: {
          Authorization: this.apiKey,
        },
      });
    } catch (error) {
      throw new MediaNetworkError("Unable to connect to the media API.", error);
    }

    if (!response.ok) {
      throw new MediaApiError(
        `Media API request failed with status ${response.status}.`,
        response.status,
        response.statusText,
      );
    }

    let data: T;

    try {
      data = (await response.json()) as T;
    } catch {
      throw new MediaApiError(
        "Media API returned an invalid response.",
        response.status,
        response.statusText,
      );
    }

    this.cache.set(path, data);

    return data;
  }

  private async request<T>(path: string): Promise<T> {
    const cached = this.cache.get<T>(path);

    if (cached !== undefined) {
      return cached;
    }

    const pending = this.pendingRequests.get(path);

    if (pending) {
      return pending as Promise<T>;
    }

    const requestPromise = this.fetchFromApi<T>(path);

    this.pendingRequests.set(path, requestPromise);

    try {
      return await requestPromise;
    } finally {
      this.pendingRequests.delete(path);
    }
  }
}
