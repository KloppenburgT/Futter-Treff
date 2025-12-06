import { ApiResponse, Pagination } from '../types/index.js';
import { Database } from '../types/supabase.js';
import { HttpClient } from './httpClient.js';

export interface CreateOrderDto {
  userId: string;
  items: Array<{ sku: string; quantity: number; price: number }>;
}

export interface OrderSummary {
  id: string;
  userId: string;
  total: number;
  status: string;
}

export class OrdersService {
  constructor(private http: HttpClient) {}

  async listOrders(pagination: Pagination): Promise<ApiResponse<OrderSummary[]>> {
    return this.http.get<ApiResponse<OrderSummary[]>>(
      `/orders?page=${pagination.page}&pageSize=${pagination.pageSize}`,
    );
  }

  async createOrder(dto: CreateOrderDto): Promise<ApiResponse<Database['public']['Tables']['orders']['Row']>> {
    const total = dto.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const payload = { userId: dto.userId, total, items: dto.items };

    return this.http.post<ApiResponse<Database['public']['Tables']['orders']['Row']>, typeof payload>(
      '/orders',
      payload,
    );
  }
}
