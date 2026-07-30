export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: { id: string; user_id: string; total: number; status: string; created_at: string };
        Insert: { id?: string; user_id: string; total: number; status?: string };
        Update: Partial<{ id: string; user_id: string; total: number; status: string }>;
      };
      payments: {
        Row: { id: string; order_id: string; provider: 'stripe' | 'paypal'; amount: number; status: string; created_at: string };
        Insert: { id?: string; order_id: string; provider: 'stripe' | 'paypal'; amount: number; status?: string };
        Update: Partial<{ id: string; order_id: string; provider: 'stripe' | 'paypal'; amount: number; status: string }>;
      };
    };
  };
}
