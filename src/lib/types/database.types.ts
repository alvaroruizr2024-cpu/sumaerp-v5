export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string;
          name: string;
          tax_id: string;
          address: string | null;
          city: string | null;
          country: string;
          phone: string | null;
          email: string | null;
          website: string | null;
          logo_url: string | null;
          currency: string;
          fiscal_year_start: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          tax_id: string;
          address?: string | null;
          city?: string | null;
          country?: string;
          phone?: string | null;
          email?: string | null;
          website?: string | null;
          logo_url?: string | null;
          currency?: string;
          fiscal_year_start?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          tax_id?: string;
          address?: string | null;
          city?: string | null;
          country?: string;
          phone?: string | null;
          email?: string | null;
          website?: string | null;
          logo_url?: string | null;
          currency?: string;
          fiscal_year_start?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url: string | null;
          company_id: string | null;
          role: "admin" | "manager" | "accountant" | "sales" | "viewer";
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          avatar_url?: string | null;
          company_id?: string | null;
          role?: "admin" | "manager" | "accountant" | "sales" | "viewer";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          full_name?: string;
          avatar_url?: string | null;
          company_id?: string | null;
          role?: "admin" | "manager" | "accountant" | "sales" | "viewer";
          is_active?: boolean;
          updated_at?: string;
        };
      };
      customers: {
        Row: {
          id: string;
          company_id: string;
          code: string;
          name: string;
          tax_id: string | null;
          email: string | null;
          phone: string | null;
          address: string | null;
          city: string | null;
          country: string;
          contact_person: string | null;
          credit_limit: number;
          balance: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          code: string;
          name: string;
          tax_id?: string | null;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          country?: string;
          contact_person?: string | null;
          credit_limit?: number;
          balance?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          code?: string;
          name?: string;
          tax_id?: string | null;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          country?: string;
          contact_person?: string | null;
          credit_limit?: number;
          balance?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      suppliers: {
        Row: {
          id: string;
          company_id: string;
          code: string;
          name: string;
          tax_id: string | null;
          email: string | null;
          phone: string | null;
          address: string | null;
          city: string | null;
          country: string;
          contact_person: string | null;
          payment_terms: number;
          balance: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          code: string;
          name: string;
          tax_id?: string | null;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          country?: string;
          contact_person?: string | null;
          payment_terms?: number;
          balance?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          code?: string;
          name?: string;
          tax_id?: string | null;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          country?: string;
          contact_person?: string | null;
          payment_terms?: number;
          balance?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          company_id: string;
          code: string;
          name: string;
          description: string | null;
          category_id: string | null;
          unit_of_measure: string;
          cost_price: number;
          sale_price: number;
          tax_rate: number;
          stock_quantity: number;
          min_stock: number;
          is_service: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          code: string;
          name: string;
          description?: string | null;
          category_id?: string | null;
          unit_of_measure?: string;
          cost_price?: number;
          sale_price?: number;
          tax_rate?: number;
          stock_quantity?: number;
          min_stock?: number;
          is_service?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          code?: string;
          name?: string;
          description?: string | null;
          category_id?: string | null;
          unit_of_measure?: string;
          cost_price?: number;
          sale_price?: number;
          tax_rate?: number;
          stock_quantity?: number;
          min_stock?: number;
          is_service?: boolean;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      invoices: {
        Row: {
          id: string;
          company_id: string;
          customer_id: string;
          invoice_number: string;
          type: "standard" | "credit_note" | "debit_note" | "export";
          status: "draft" | "sent" | "paid" | "partial" | "overdue" | "cancelled";
          issue_date: string;
          due_date: string;
          subtotal: number;
          tax_amount: number;
          discount_amount: number;
          total: number;
          amount_paid: number;
          currency: string;
          notes: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          customer_id: string;
          invoice_number: string;
          type?: "standard" | "credit_note" | "debit_note" | "export";
          status?: "draft" | "sent" | "paid" | "partial" | "overdue" | "cancelled";
          issue_date: string;
          due_date: string;
          subtotal?: number;
          tax_amount?: number;
          discount_amount?: number;
          total?: number;
          amount_paid?: number;
          currency?: string;
          notes?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          customer_id?: string;
          invoice_number?: string;
          type?: "standard" | "credit_note" | "debit_note" | "export";
          status?: "draft" | "sent" | "paid" | "partial" | "overdue" | "cancelled";
          issue_date?: string;
          due_date?: string;
          subtotal?: number;
          tax_amount?: number;
          discount_amount?: number;
          total?: number;
          amount_paid?: number;
          currency?: string;
          notes?: string | null;
          updated_at?: string;
        };
      };
      invoice_items: {
        Row: {
          id: string;
          invoice_id: string;
          product_id: string | null;
          description: string;
          quantity: number;
          unit_price: number;
          tax_rate: number;
          tax_amount: number;
          discount_percent: number;
          line_total: number;
          sort_order: number;
        };
        Insert: {
          id?: string;
          invoice_id: string;
          product_id?: string | null;
          description: string;
          quantity: number;
          unit_price: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_percent?: number;
          line_total?: number;
          sort_order?: number;
        };
        Update: {
          product_id?: string | null;
          description?: string;
          quantity?: number;
          unit_price?: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_percent?: number;
          line_total?: number;
          sort_order?: number;
        };
      };
      purchase_orders: {
        Row: {
          id: string;
          company_id: string;
          supplier_id: string;
          order_number: string;
          status: "draft" | "sent" | "confirmed" | "received" | "partial" | "cancelled";
          order_date: string;
          expected_date: string | null;
          subtotal: number;
          tax_amount: number;
          total: number;
          currency: string;
          notes: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          supplier_id: string;
          order_number: string;
          status?: "draft" | "sent" | "confirmed" | "received" | "partial" | "cancelled";
          order_date: string;
          expected_date?: string | null;
          subtotal?: number;
          tax_amount?: number;
          total?: number;
          currency?: string;
          notes?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          supplier_id?: string;
          order_number?: string;
          status?: "draft" | "sent" | "confirmed" | "received" | "partial" | "cancelled";
          order_date?: string;
          expected_date?: string | null;
          subtotal?: number;
          tax_amount?: number;
          total?: number;
          currency?: string;
          notes?: string | null;
          updated_at?: string;
        };
      };
      purchase_order_items: {
        Row: {
          id: string;
          purchase_order_id: string;
          product_id: string | null;
          description: string;
          quantity: number;
          unit_price: number;
          tax_rate: number;
          tax_amount: number;
          line_total: number;
          quantity_received: number;
          sort_order: number;
        };
        Insert: {
          id?: string;
          purchase_order_id: string;
          product_id?: string | null;
          description: string;
          quantity: number;
          unit_price: number;
          tax_rate?: number;
          tax_amount?: number;
          line_total?: number;
          quantity_received?: number;
          sort_order?: number;
        };
        Update: {
          product_id?: string | null;
          description?: string;
          quantity?: number;
          unit_price?: number;
          tax_rate?: number;
          tax_amount?: number;
          line_total?: number;
          quantity_received?: number;
          sort_order?: number;
        };
      };
      accounts: {
        Row: {
          id: string;
          company_id: string;
          code: string;
          name: string;
          type: "asset" | "liability" | "equity" | "revenue" | "expense";
          parent_id: string | null;
          is_active: boolean;
          balance: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          code: string;
          name: string;
          type: "asset" | "liability" | "equity" | "revenue" | "expense";
          parent_id?: string | null;
          is_active?: boolean;
          balance?: number;
          created_at?: string;
        };
        Update: {
          code?: string;
          name?: string;
          type?: "asset" | "liability" | "equity" | "revenue" | "expense";
          parent_id?: string | null;
          is_active?: boolean;
          balance?: number;
        };
      };
      journal_entries: {
        Row: {
          id: string;
          company_id: string;
          entry_number: string;
          date: string;
          description: string;
          reference: string | null;
          status: "draft" | "posted" | "cancelled";
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          entry_number: string;
          date: string;
          description: string;
          reference?: string | null;
          status?: "draft" | "posted" | "cancelled";
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          entry_number?: string;
          date?: string;
          description?: string;
          reference?: string | null;
          status?: "draft" | "posted" | "cancelled";
          updated_at?: string;
        };
      };
      journal_entry_lines: {
        Row: {
          id: string;
          journal_entry_id: string;
          account_id: string;
          description: string | null;
          debit: number;
          credit: number;
          sort_order: number;
        };
        Insert: {
          id?: string;
          journal_entry_id: string;
          account_id: string;
          description?: string | null;
          debit?: number;
          credit?: number;
          sort_order?: number;
        };
        Update: {
          account_id?: string;
          description?: string | null;
          debit?: number;
          credit?: number;
          sort_order?: number;
        };
      };
      inventory_movements: {
        Row: {
          id: string;
          company_id: string;
          product_id: string;
          warehouse_id: string;
          type: "purchase" | "sale" | "adjustment" | "transfer" | "return";
          quantity: number;
          unit_cost: number;
          reference_type: string | null;
          reference_id: string | null;
          notes: string | null;
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          product_id: string;
          warehouse_id: string;
          type: "purchase" | "sale" | "adjustment" | "transfer" | "return";
          quantity: number;
          unit_cost?: number;
          reference_type?: string | null;
          reference_id?: string | null;
          notes?: string | null;
          created_by: string;
          created_at?: string;
        };
        Update: {
          product_id?: string;
          warehouse_id?: string;
          type?: "purchase" | "sale" | "adjustment" | "transfer" | "return";
          quantity?: number;
          unit_cost?: number;
          reference_type?: string | null;
          reference_id?: string | null;
          notes?: string | null;
        };
      };
      warehouses: {
        Row: {
          id: string;
          company_id: string;
          code: string;
          name: string;
          address: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          code: string;
          name: string;
          address?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          code?: string;
          name?: string;
          address?: string | null;
          is_active?: boolean;
        };
      };
      product_categories: {
        Row: {
          id: string;
          company_id: string;
          name: string;
          parent_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          name: string;
          parent_id?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          parent_id?: string | null;
        };
      };
      tax_rates: {
        Row: {
          id: string;
          company_id: string;
          name: string;
          rate: number;
          type: "iva" | "retention" | "ica" | "customs" | "other";
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          name: string;
          rate: number;
          type: "iva" | "retention" | "ica" | "customs" | "other";
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          rate?: number;
          type?: "iva" | "retention" | "ica" | "customs" | "other";
          is_active?: boolean;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}
