import { describe, expect, it, vi } from 'vitest';

import { NotificationsService } from '../src/services/notifications.js';
import { HttpClient } from '../src/services/httpClient.js';

describe('NotificationsService', () => {
  it('passes payload to notifications endpoint', async () => {
    const http = new HttpClient('https://notify.test');
    const postSpy = vi.spyOn(http, 'post').mockResolvedValue({ data: { delivered: true } });
    const service = new NotificationsService(http);

    const dto = { channel: 'email', recipient: 'user@test', template: 'order_created' } as const;
    const response = await service.send(dto);

    expect(postSpy).toHaveBeenCalledWith('/notifications/send', dto);
    expect(response.data.delivered).toBe(true);
  });
});
