import { CacheEntry } from '../types/index.js';

export class HttpError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'HttpError';
  }
}

export class HttpClient {
  private cache = new Map<string, CacheEntry<unknown>>();

  constructor(private baseUrl: string, private ttlMs = 0) {}

  async get<T>(path: string, useCache = true): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    if (useCache && this.ttlMs > 0) {
      const hit = this.cache.get(url) as CacheEntry<T> | undefined;
      if (hit && hit.expiresAt > Date.now()) {
        return hit.value;
      }
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new HttpError(`GET ${url} failed`, response.status);
    }
    const data = (await response.json()) as T;

    if (useCache && this.ttlMs > 0) {
      this.cache.set(url, { value: data, expiresAt: Date.now() + this.ttlMs });
    }

    return data;
  }

  async post<T, B = unknown>(path: string, body: B): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new HttpError(`POST ${url} failed: ${errorText}`, response.status);
    }

    return (await response.json()) as T;
  }
}
