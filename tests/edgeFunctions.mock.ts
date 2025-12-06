import { vi } from 'vitest';

// Simple mock helpers for edge function calls
export const mockSupabaseEdge = () => ({
  invoke: vi.fn(async (name: string, args?: Record<string, unknown>) => ({
    data: { name, args },
    error: null,
  })),
});
