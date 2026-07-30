import { beforeEach, describe, expect, it, vi } from 'vitest';

import { HttpClient } from '../src/services/httpClient.js';

describe('HttpClient', () => {
  const baseUrl = 'https://cache.test';

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('uses cache when ttl is set', async () => {
    const client = new HttpClient(baseUrl, 1000);
    const response = { ok: true, json: () => Promise.resolve({ greeting: 'hi' }) } as Response;
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);

    const first = await client.get('/cached');
    const second = await client.get('/cached');

    expect(first).toEqual({ greeting: 'hi' });
    expect(second).toEqual(first);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('throws HttpError on non-ok responses', async () => {
    const client = new HttpClient(baseUrl);
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 500, json: () => Promise.resolve({}) } as Response);

    await expect(client.get('/fail')).rejects.toThrowError('GET https://cache.test/fail failed');
  });
});
