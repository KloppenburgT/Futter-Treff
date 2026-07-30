import { ApiResponse } from '../types/index.js';
import { Database } from '../types/supabase.js';
import { HttpClient } from './httpClient.js';

export interface PaymentIntentDto {
  orderId: string;
  provider: 'stripe' | 'paypal';
  amount: number;
}

export class PaymentsService {
  constructor(private http: HttpClient) {}

  async createIntent(dto: PaymentIntentDto): Promise<ApiResponse<Database['public']['Tables']['payments']['Row']>> {
    return this.http.post<ApiResponse<Database['public']['Tables']['payments']['Row']>, PaymentIntentDto>(
      '/payments/intent',
      dto,
    );
  }

  async confirm(paymentId: string): Promise<ApiResponse<{ status: string }>> {
    return this.http.post<ApiResponse<{ status: string }>, { paymentId: string }>(
      '/payments/confirm',
      { paymentId },
    );
  }
}
