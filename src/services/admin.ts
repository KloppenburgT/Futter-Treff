import { ApiResponse, Pagination } from '../types/index.js';
import { HttpClient } from './httpClient.js';

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  createdAt: string;
}

export class AdminService {
  constructor(private http: HttpClient) {}

  async listAuditLogs(pagination: Pagination): Promise<ApiResponse<AuditLogEntry[]>> {
    return this.http.get<ApiResponse<AuditLogEntry[]>>(
      `/admin/audit?page=${pagination.page}&pageSize=${pagination.pageSize}`,
      false,
    );
  }

  async toggleSandboxMode(enabled: boolean): Promise<ApiResponse<{ sandbox: boolean }>> {
    return this.http.post<ApiResponse<{ sandbox: boolean }>, { enabled: boolean }>(
      '/admin/sandbox',
      { enabled },
    );
  }
}
