export interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

export class MemoryCache {
  private readonly cache = new Map<string, CacheEntry<unknown>>();

  constructor(private readonly ttl: number = 60_000) {}

  get<T>(key: string): T | undefined {
    const entry = this.cache.get(key);

    if (!entry) {
      return undefined;
    }

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return undefined;
    }

    return entry.data as T;
  }

  set<T>(key: string, data: T): void {
    this.cache.set(key, {
      data,
      expiresAt: Date.now() + this.ttl,
    });
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }
}