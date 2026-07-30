import { ApiResponse } from '../types/index.js';
import { HttpClient } from './httpClient.js';

export interface NotificationDto {
  channel: 'email' | 'push' | 'sms';
  recipient: string;
  template: string;
  variables?: Record<string, string | number>;
}

export class NotificationsService {
  constructor(private http: HttpClient) {}

  async send(dto: NotificationDto): Promise<ApiResponse<{ delivered: boolean }>> {
    return this.http.post<ApiResponse<{ delivered: boolean }>, NotificationDto>('/notifications/send', dto);
  }
}
