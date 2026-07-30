import { describe, expect, it, vi } from 'vitest';

import { OrdersService } from '../src/services/orders.js';
import { HttpClient } from '../src/services/httpClient.js';

const createHttp = () => new HttpClient('https://api.test');

describe('OrdersService', () => {
  it('calculates totals before creating order', async () => {
    const http = createHttp();
    const postSpy = vi.spyOn(http, 'post').mockResolvedValue({
      data: { id: '1', user_id: 'u1', total: 30, status: 'created', created_at: 'now' },
    });

    const service = new OrdersService(http);
    await service.createOrder({
      userId: 'u1',
      items: [
        { sku: 'a', quantity: 1, price: 10 },
        { sku: 'b', quantity: 2, price: 10 },
      ],
    });

    expect(postSpy).toHaveBeenCalledWith(
      '/orders',
      expect.objectContaining({ total: 30 }),
    );
  });
});
