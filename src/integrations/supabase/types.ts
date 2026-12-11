export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      action_categories: {
        Row: {
          icon: string
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          icon: string
          id: string
          label: string
        }
        Update: {
          icon?: string
          id?: string
          label?: string
        }
        Relationships: []
      }
      ads_contract_rules: {
        Row: {
          chain_id: string
          growth_penalty_eur: number | null
          hq_extra_rate: number
          label: string
          min_ads_ratio: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          growth_penalty_eur?: number | null
          hq_extra_rate?: number
          label: string
          min_ads_ratio: number
          updated_at?: string
        }
        Update: {
          chain_id?: string
          growth_penalty_eur?: number | null
          hq_extra_rate?: number
          label?: string
          min_ads_ratio?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ads_contract_rules_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: true
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          chain_id: string | null
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          chain_id?: string | null
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_prompts: {
        Row: {
          chain_id: string | null
          content: string
          created_at: string
          id: string
          is_active: boolean
          scope: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          scope: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          chain_id?: string | null
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          scope?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_prompts_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_quotas: {
        Row: {
          budget_cap_usd: number | null
          chain_id: string
          created_at: string
          enabled: boolean
          id: string
          model: string
          month: string
          monthly_limit_questions: number
          updated_at: string
          used_cost_usd: number
          used_questions: number
        }
        ComputedFields: never
        Insert: {
          budget_cap_usd?: number | null
          chain_id: string
          created_at?: string
          enabled?: boolean
          id?: string
          model?: string
          month: string
          monthly_limit_questions?: number
          updated_at?: string
          used_cost_usd?: number
          used_questions?: number
        }
        Update: {
          budget_cap_usd?: number | null
          chain_id?: string
          created_at?: string
          enabled?: boolean
          id?: string
          model?: string
          month?: string
          monthly_limit_questions?: number
          updated_at?: string
          used_cost_usd?: number
          used_questions?: number
        }
        Relationships: [
          {
            foreignKeyName: "ai_quotas_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_usage_log: {
        Row: {
          cache_creation_input_tokens: number
          cache_read_input_tokens: number
          chain_id: string
          conversation_id: string | null
          cost_usd: number
          created_at: string
          duration_ms: number | null
          error_message: string | null
          id: string
          input_tokens: number
          model: string
          output_tokens: number
          page_route: string | null
          status: string
          tool_calls_count: number
          total_tokens: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cache_creation_input_tokens?: number
          cache_read_input_tokens?: number
          chain_id: string
          conversation_id?: string | null
          cost_usd?: number
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          input_tokens?: number
          model?: string
          output_tokens?: number
          page_route?: string | null
          status?: string
          tool_calls_count?: number
          total_tokens?: number
          user_id?: string | null
        }
        Update: {
          cache_creation_input_tokens?: number
          cache_read_input_tokens?: number
          chain_id?: string
          conversation_id?: string | null
          cost_usd?: number
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          input_tokens?: number
          model?: string
          output_tokens?: number
          page_route?: string | null
          status?: string
          tool_calls_count?: number
          total_tokens?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_usage_log_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_usage_log_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      api_keys: {
        Row: {
          chain_id: string
          created_at: string
          created_by: string | null
          id: string
          key_hash: string
          key_prefix: string
          label: string
          last_used_at: string | null
          revoked_at: string | null
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          key_hash: string
          key_prefix: string
          label: string
          last_used_at?: string | null
          revoked_at?: string | null
        }
        Update: {
          chain_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          key_hash?: string
          key_prefix?: string
          label?: string
          last_used_at?: string | null
          revoked_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      backfill_jobs: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          id: string
          last_error: string | null
          month_end: string
          month_start: string
          next_attempt_at: string | null
          rate_limit_retries: number
          report_id: string | null
          report_type: string
          restaurant_id: string
          restaurant_name: string
          started_at: string | null
          status: string
          uber_store_id: string
          updated_at: string
          vague: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          month_end: string
          month_start: string
          next_attempt_at?: string | null
          rate_limit_retries?: number
          report_id?: string | null
          report_type?: string
          restaurant_id: string
          restaurant_name: string
          started_at?: string | null
          status?: string
          uber_store_id: string
          updated_at?: string
          vague?: number
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          month_end?: string
          month_start?: string
          next_attempt_at?: string | null
          rate_limit_retries?: number
          report_id?: string | null
          report_type?: string
          restaurant_id?: string
          restaurant_name?: string
          started_at?: string | null
          status?: string
          uber_store_id?: string
          updated_at?: string
          vague?: number
        }
        Relationships: []
      }
      backfill_runs: {
        Row: {
          created_at: string
          end_date: string
          failed: number
          finished_at: string | null
          id: string
          ok: number
          report_type: string
          restaurant_ids: string[]
          results: Json | null
          start_date: string
          started_at: string
          status: string
          total: number
          triggered_by: string | null
          vague: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          failed?: number
          finished_at?: string | null
          id?: string
          ok?: number
          report_type: string
          restaurant_ids?: string[]
          results?: Json | null
          start_date: string
          started_at?: string
          status?: string
          total?: number
          triggered_by?: string | null
          vague: string
        }
        Update: {
          created_at?: string
          end_date?: string
          failed?: number
          finished_at?: string | null
          id?: string
          ok?: number
          report_type?: string
          restaurant_ids?: string[]
          results?: Json | null
          start_date?: string
          started_at?: string
          status?: string
          total?: number
          triggered_by?: string | null
          vague?: string
        }
        Relationships: []
      }
      bodacc_dismissed_alerts: {
        Row: {
          annonce_key: string
          dismissed_at: string
          dismissed_by: string | null
          id: string
          restaurant_id: string
          siren: string
        }
        ComputedFields: never
        Insert: {
          annonce_key: string
          dismissed_at?: string
          dismissed_by?: string | null
          id?: string
          restaurant_id: string
          siren: string
        }
        Update: {
          annonce_key?: string
          dismissed_at?: string
          dismissed_by?: string | null
          id?: string
          restaurant_id?: string
          siren?: string
        }
        Relationships: [
          {
            foreignKeyName: "bodacc_dismissed_alerts_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      caisse_daily_attachment: {
        Row: {
          category: string
          chain_id: string
          restaurant_id: string
          ticket_date: string
          tickets_total: number
          tickets_with_category: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          chain_id: string
          restaurant_id: string
          ticket_date: string
          tickets_total?: number
          tickets_with_category?: number
          updated_at?: string
        }
        Update: {
          category?: string
          chain_id?: string
          restaurant_id?: string
          ticket_date?: string
          tickets_total?: number
          tickets_with_category?: number
          updated_at?: string
        }
        Relationships: []
      }
      caisse_daily_payments: {
        Row: {
          amount: number
          brand: string
          category: string
          chain_id: string
          payments: number
          restaurant_id: string
          ticket_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          brand?: string
          category: string
          chain_id: string
          payments?: number
          restaurant_id: string
          ticket_date: string
          updated_at?: string
        }
        Update: {
          amount?: number
          brand?: string
          category?: string
          chain_id?: string
          payments?: number
          restaurant_id?: string
          ticket_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      caisse_daily_products: {
        Row: {
          category: string | null
          chain_id: string
          product_key: string
          product_name: string
          product_ref: string | null
          quantity: number
          restaurant_id: string
          revenue: number
          ticket_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          product_key: string
          product_name?: string
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          revenue?: number
          ticket_date: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          chain_id?: string
          product_key?: string
          product_name?: string
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          revenue?: number
          ticket_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      caisse_daily_tickets: {
        Row: {
          chain_id: string
          restaurant_id: string
          revenue_delivery: number
          revenue_ht: number
          revenue_onsite: number
          revenue_takeaway: number
          revenue_ttc: number
          ticket_date: string
          tickets: number
          tickets_delivery: number
          tickets_onsite: number
          tickets_takeaway: number
          updated_at: string
          vat_amount: number
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          restaurant_id: string
          revenue_delivery?: number
          revenue_ht?: number
          revenue_onsite?: number
          revenue_takeaway?: number
          revenue_ttc?: number
          ticket_date: string
          tickets?: number
          tickets_delivery?: number
          tickets_onsite?: number
          tickets_takeaway?: number
          updated_at?: string
          vat_amount?: number
        }
        Update: {
          chain_id?: string
          restaurant_id?: string
          revenue_delivery?: number
          revenue_ht?: number
          revenue_onsite?: number
          revenue_takeaway?: number
          revenue_ttc?: number
          ticket_date?: string
          tickets?: number
          tickets_delivery?: number
          tickets_onsite?: number
          tickets_takeaway?: number
          updated_at?: string
          vat_amount?: number
        }
        Relationships: []
      }
      caisse_deleted_orders: {
        Row: {
          chain_id: string
          created_at: string
          id: string
          items_count: number | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          id?: string
          items_count?: number | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          id?: string
          items_count?: number | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_stockouts: {
        Row: {
          category: string | null
          chain_id: string
          close_event_id: string | null
          created_at: string
          duration_minutes: number | null
          ended_at: string | null
          id: string
          item_id: string
          open_event_id: string | null
          product_name: string
          restaurant_id: string
          started_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          close_event_id?: string | null
          created_at?: string
          duration_minutes?: number | null
          ended_at?: string | null
          id?: string
          item_id: string
          open_event_id?: string | null
          product_name: string
          restaurant_id: string
          started_at: string
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          chain_id?: string
          close_event_id?: string | null
          created_at?: string
          duration_minutes?: number | null
          ended_at?: string | null
          id?: string
          item_id?: string
          open_event_id?: string | null
          product_name?: string
          restaurant_id?: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "caisse_stockouts_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      caisse_ticket_integrity: {
        Row: {
          chain_id: string | null
          checked_at: string
          completeness: number
          restaurant_id: string
          revenue_detail: number
          revenue_official: number
          station: string
          ticket_date: string
          tickets_detail: number
          tickets_official: number
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          checked_at?: string
          completeness?: number
          restaurant_id: string
          revenue_detail?: number
          revenue_official?: number
          station?: string
          ticket_date: string
          tickets_detail?: number
          tickets_official?: number
        }
        Update: {
          chain_id?: string | null
          checked_at?: string
          completeness?: number
          restaurant_id?: string
          revenue_detail?: number
          revenue_official?: number
          station?: string
          ticket_date?: string
          tickets_detail?: number
          tickets_official?: number
        }
        Relationships: []
      }
      caisse_ticket_lines: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202401: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202402: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202403: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202404: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202405: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202406: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202407: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202408: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202409: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202410: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202411: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202412: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202501: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202502: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202503: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202504: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202505: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202506: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202507: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202508: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202509: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202510: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202511: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202512: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202601: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202602: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202603: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202604: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202605: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202606: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202607: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202608: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202609: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202610: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202611: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202612: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202701: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202702: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_lines_202703: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: []
      }
      caisse_ticket_payments: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202401: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202402: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202403: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202404: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202405: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202406: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202407: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202408: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202409: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202410: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202411: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202412: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202501: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202502: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202503: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202504: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202505: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202506: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202507: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202508: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202509: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202510: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202511: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202512: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202601: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202602: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202603: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202604: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202605: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202606: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202607: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202608: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202609: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202610: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202611: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202612: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202701: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202702: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_ticket_payments_202703: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: []
      }
      caisse_tickets: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202401: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202402: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202403: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202404: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202405: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202406: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202407: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202408: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202409: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202410: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202411: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202412: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202501: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202502: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202503: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202504: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202505: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202506: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202507: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202508: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202509: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202510: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202511: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202512: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202601: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202602: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202603: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202604: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202605: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202606: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202607: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202608: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202609: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202610: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202611: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202612: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202701: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202702: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      caisse_tickets_202703: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      chain_pos_connections: {
        Row: {
          account_label: string | null
          chain_id: string
          connected_at: string
          connected_by: string | null
          connector_id: string
          created_at: string
          credentials: NonNullable<Json>
          id: string
          is_active: boolean
          last_sync_at: string | null
          last_sync_error: string | null
          last_sync_error_at: string | null
          last_sync_ok_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_label?: string | null
          chain_id: string
          connected_at?: string
          connected_by?: string | null
          connector_id: string
          created_at?: string
          credentials?: NonNullable<Json>
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          last_sync_error?: string | null
          last_sync_error_at?: string | null
          last_sync_ok_at?: string | null
          updated_at?: string
        }
        Update: {
          account_label?: string | null
          chain_id?: string
          connected_at?: string
          connected_by?: string | null
          connector_id?: string
          created_at?: string
          credentials?: NonNullable<Json>
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          last_sync_error?: string | null
          last_sync_error_at?: string | null
          last_sync_ok_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chain_pos_connections_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chain_pos_connections_connector_id_fkey"
            columns: ["connector_id"]
            isOneToOne: false
            referencedRelation: "pos_connectors"
            referencedColumns: ["id"]
          },
        ]
      }
      chains: {
        Row: {
          created_at: string
          description: string | null
          id: string
          logo_url: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          logo_url?: string | null
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          logo_url?: string | null
          name?: string
        }
        Relationships: []
      }
      channel_cost_settings: {
        Row: {
          chain_id: string
          cost_key: string
          created_at: string
          effective_from: string
          effective_to: string | null
          id: string
          notes: string | null
          restaurant_id: string | null
          source: string | null
          status: string
          unit: string
          value: number
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          cost_key: string
          created_at?: string
          effective_from: string
          effective_to?: string | null
          id?: string
          notes?: string | null
          restaurant_id?: string | null
          source?: string | null
          status?: string
          unit: string
          value: number
        }
        Update: {
          chain_id?: string
          cost_key?: string
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          notes?: string | null
          restaurant_id?: string | null
          source?: string | null
          status?: string
          unit?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "channel_cost_settings_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_cost_settings_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_pricing_regimes: {
        Row: {
          chain_id: string
          code: string
          ends_at: string | null
          evidence: string | null
          id: string
          label: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          code: string
          ends_at?: string | null
          evidence?: string | null
          id?: string
          label: string
          starts_at: string
        }
        Update: {
          chain_id?: string
          code?: string
          ends_at?: string | null
          evidence?: string | null
          id?: string
          label?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "channel_pricing_regimes_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_restaurant_prices: {
        Row: {
          chain_id: string
          channel: string
          id: string
          price: number
          product_key: string
          product_label: string
          restaurant_id: string
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          channel: string
          id?: string
          price: number
          product_key: string
          product_label: string
          restaurant_id: string
          source?: string
          updated_at?: string
        }
        Update: {
          chain_id?: string
          channel?: string
          id?: string
          price?: number
          product_key?: string
          product_label?: string
          restaurant_id?: string
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "channel_restaurant_prices_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_restaurant_prices_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      chart_notes: {
        Row: {
          chain_id: string
          color: string
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string | null
          id: string
          note_date: string
          restaurant_ids: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          color?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          note_date: string
          restaurant_ids?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          chain_id?: string
          color?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          note_date?: string
          restaurant_ids?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chart_notes_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_channel_fees: {
        Row: {
          chain_id: string
          chataigne_fee_basis: string
          chataigne_fee_eur: number
          chataigne_fee_tiers: Json | null
          grace_max_fee: number | null
          grace_until: string | null
          note: string | null
          stripe_fixed_eur: number
          stripe_pct: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          chataigne_fee_basis?: string
          chataigne_fee_eur: number
          chataigne_fee_tiers?: Json | null
          grace_max_fee?: number | null
          grace_until?: string | null
          note?: string | null
          stripe_fixed_eur: number
          stripe_pct: number
          updated_at?: string
        }
        Update: {
          chain_id?: string
          chataigne_fee_basis?: string
          chataigne_fee_eur?: number
          chataigne_fee_tiers?: Json | null
          grace_max_fee?: number | null
          grace_until?: string | null
          note?: string | null
          stripe_fixed_eur?: number
          stripe_pct?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_channel_fees_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: true
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_customers: {
        Row: {
          chain_id: string
          code_client: string
          completed_orders_count: number | null
          created_at: string
          language: string | null
          marketing_consent_changed_at: string | null
          marketing_consent_status: string | null
          source_created_at: string | null
          source_updated_at: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          code_client: string
          completed_orders_count?: number | null
          created_at?: string
          language?: string | null
          marketing_consent_changed_at?: string | null
          marketing_consent_status?: string | null
          source_created_at?: string | null
          source_updated_at?: string | null
          synced_at?: string
        }
        Update: {
          chain_id?: string
          code_client?: string
          completed_orders_count?: number | null
          created_at?: string
          language?: string | null
          marketing_consent_changed_at?: string | null
          marketing_consent_status?: string | null
          source_created_at?: string | null
          source_updated_at?: string | null
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_customers_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_daily_analytics: {
        Row: {
          average_order_value: number | null
          chain_id: string
          chataigne_location_id: string
          created_at: string
          currency: string | null
          date: string
          discount_amount: number | null
          gross_order_value: number | null
          id: string
          order_count: number | null
          raw_channels: Json | null
          raw_customers: Json | null
          raw_delivery: Json | null
          raw_discounts: Json | null
          raw_financials: Json | null
          raw_orders: Json | null
          raw_products: Json | null
          restaurant_id: string | null
          service_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          average_order_value?: number | null
          chain_id: string
          chataigne_location_id: string
          created_at?: string
          currency?: string | null
          date: string
          discount_amount?: number | null
          gross_order_value?: number | null
          id?: string
          order_count?: number | null
          raw_channels?: Json | null
          raw_customers?: Json | null
          raw_delivery?: Json | null
          raw_discounts?: Json | null
          raw_financials?: Json | null
          raw_orders?: Json | null
          raw_products?: Json | null
          restaurant_id?: string | null
          service_type?: string
          updated_at?: string
        }
        Update: {
          average_order_value?: number | null
          chain_id?: string
          chataigne_location_id?: string
          created_at?: string
          currency?: string | null
          date?: string
          discount_amount?: number | null
          gross_order_value?: number | null
          id?: string
          order_count?: number | null
          raw_channels?: Json | null
          raw_customers?: Json | null
          raw_delivery?: Json | null
          raw_discounts?: Json | null
          raw_financials?: Json | null
          raw_orders?: Json | null
          raw_products?: Json | null
          restaurant_id?: string | null
          service_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_daily_analytics_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chataigne_daily_analytics_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_grid_key: {
        Row: {
          item_name: string
          product_key: string
        }
        ComputedFields: never
        Insert: {
          item_name: string
          product_key: string
        }
        Update: {
          item_name?: string
          product_key?: string
        }
        Relationships: []
      }
      chataigne_item_instore_ref: {
        Row: {
          instore_price: number
          item_name: string
          restaurant_id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          instore_price: number
          item_name: string
          restaurant_id: string
          source?: string | null
        }
        Update: {
          instore_price?: number
          item_name?: string
          restaurant_id?: string
          source?: string | null
        }
        Relationships: []
      }
      chataigne_location_mapping: {
        Row: {
          chain_id: string
          chataigne_location_id: string
          chataigne_org_id: string
          created_at: string
          currency: string | null
          id: string
          match_method: string | null
          matched_at: string | null
          raw_label: string | null
          restaurant_id: string | null
          timezone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          chataigne_location_id: string
          chataigne_org_id: string
          created_at?: string
          currency?: string | null
          id?: string
          match_method?: string | null
          matched_at?: string | null
          raw_label?: string | null
          restaurant_id?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          chataigne_location_id?: string
          chataigne_org_id?: string
          created_at?: string
          currency?: string | null
          id?: string
          match_method?: string | null
          matched_at?: string | null
          raw_label?: string | null
          restaurant_id?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_location_mapping_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chataigne_location_mapping_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_order_items: {
        Row: {
          chain_id: string
          chataigne_location_id: string | null
          chataigne_order_id: string
          created_at: string
          currency: string | null
          depth: number | null
          id: string
          item_id: string | null
          item_name: string | null
          item_type: string | null
          order_datetime: string | null
          parent_item_id: string | null
          quantity: number | null
          raw: Json | null
          restaurant_id: string | null
          unit_price_amount: number | null
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          chataigne_location_id?: string | null
          chataigne_order_id: string
          created_at?: string
          currency?: string | null
          depth?: number | null
          id?: string
          item_id?: string | null
          item_name?: string | null
          item_type?: string | null
          order_datetime?: string | null
          parent_item_id?: string | null
          quantity?: number | null
          raw?: Json | null
          restaurant_id?: string | null
          unit_price_amount?: number | null
        }
        Update: {
          chain_id?: string
          chataigne_location_id?: string | null
          chataigne_order_id?: string
          created_at?: string
          currency?: string | null
          depth?: number | null
          id?: string
          item_id?: string | null
          item_name?: string | null
          item_type?: string | null
          order_datetime?: string | null
          parent_item_id?: string | null
          quantity?: number | null
          raw?: Json | null
          restaurant_id?: string | null
          unit_price_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_order_items_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chataigne_order_items_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_orders: {
        Row: {
          chain_id: string
          channel: string | null
          chataigne_location_id: string
          chataigne_order_id: string
          code_client: string | null
          created_at: string
          currency: string | null
          customer_language: string | null
          delivery_fee_amount: number | null
          discount_total_amount: number | null
          discounts: Json | null
          expected_delivery_time: string | null
          expected_pickup_time: string | null
          has_customer: boolean | null
          id: string
          item_count: number | null
          order_datetime: string | null
          payment_amount: number | null
          payment_status: string | null
          raw_payload: Json | null
          restaurant_id: string | null
          service_charge_amount: number | null
          service_type: string | null
          short_id: string | null
          source_updated_at: string | null
          status: string | null
          status_version: number | null
          total_amount: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          channel?: string | null
          chataigne_location_id: string
          chataigne_order_id: string
          code_client?: string | null
          created_at?: string
          currency?: string | null
          customer_language?: string | null
          delivery_fee_amount?: number | null
          discount_total_amount?: number | null
          discounts?: Json | null
          expected_delivery_time?: string | null
          expected_pickup_time?: string | null
          has_customer?: boolean | null
          id?: string
          item_count?: number | null
          order_datetime?: string | null
          payment_amount?: number | null
          payment_status?: string | null
          raw_payload?: Json | null
          restaurant_id?: string | null
          service_charge_amount?: number | null
          service_type?: string | null
          short_id?: string | null
          source_updated_at?: string | null
          status?: string | null
          status_version?: number | null
          total_amount?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          channel?: string | null
          chataigne_location_id?: string
          chataigne_order_id?: string
          code_client?: string | null
          created_at?: string
          currency?: string | null
          customer_language?: string | null
          delivery_fee_amount?: number | null
          discount_total_amount?: number | null
          discounts?: Json | null
          expected_delivery_time?: string | null
          expected_pickup_time?: string | null
          has_customer?: boolean | null
          id?: string
          item_count?: number | null
          order_datetime?: string | null
          payment_amount?: number | null
          payment_status?: string | null
          raw_payload?: Json | null
          restaurant_id?: string | null
          service_charge_amount?: number | null
          service_type?: string | null
          short_id?: string | null
          source_updated_at?: string | null
          status?: string | null
          status_version?: number | null
          total_amount?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_orders_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chataigne_orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_product_mapping: {
        Row: {
          caisse_name_norm: string
          chain_id: string
          chataigne_name_norm: string
          id: string
          notes: string | null
          restaurant_id: string | null
          validated_at: string
          validated_by: string
        }
        ComputedFields: never
        Insert: {
          caisse_name_norm: string
          chain_id: string
          chataigne_name_norm: string
          id?: string
          notes?: string | null
          restaurant_id?: string | null
          validated_at?: string
          validated_by: string
        }
        Update: {
          caisse_name_norm?: string
          chain_id?: string
          chataigne_name_norm?: string
          id?: string
          notes?: string | null
          restaurant_id?: string | null
          validated_at?: string
          validated_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_product_mapping_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chataigne_product_mapping_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_sync_runs: {
        Row: {
          chain_id: string | null
          created_at: string
          duration_ms: number | null
          error_message: string | null
          finished_at: string | null
          id: string
          locations_synced: number | null
          period_from: string | null
          period_to: string | null
          rows_upserted: number | null
          started_at: string
          status: string
          sync_type: string | null
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          locations_synced?: number | null
          period_from?: string | null
          period_to?: string | null
          rows_upserted?: number | null
          started_at?: string
          status?: string
          sync_type?: string | null
          triggered_by?: string | null
        }
        Update: {
          chain_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          locations_synced?: number | null
          period_from?: string | null
          period_to?: string | null
          rows_upserted?: number | null
          started_at?: string
          status?: string
          sync_type?: string | null
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_sync_runs_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      chataigne_vat_rates: {
        Row: {
          chain_id: string
          note: string | null
          updated_at: string
          vat_chataigne: number
          vat_customer_fees: number
          vat_items: number
          vat_uber_direct: number
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          note?: string | null
          updated_at?: string
          vat_chataigne?: number
          vat_customer_fees: number
          vat_items: number
          vat_uber_direct: number
        }
        Update: {
          chain_id?: string
          note?: string | null
          updated_at?: string
          vat_chataigne?: number
          vat_customer_fees?: number
          vat_items?: number
          vat_uber_direct?: number
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_vat_rates_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: true
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      chatbot_interactions: {
        Row: {
          ai_model: string | null
          created_at: string | null
          detected_entities: Json | null
          error_message: string | null
          id: string
          intent: string | null
          manager_name: string | null
          manager_phone: string
          query: string
          response: string | null
          response_time_ms: number | null
          restaurant_id: string | null
          satisfaction_rating: number | null
          tokens_used: number | null
          was_successful: boolean | null
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          created_at?: string | null
          detected_entities?: Json | null
          error_message?: string | null
          id?: string
          intent?: string | null
          manager_name?: string | null
          manager_phone: string
          query: string
          response?: string | null
          response_time_ms?: number | null
          restaurant_id?: string | null
          satisfaction_rating?: number | null
          tokens_used?: number | null
          was_successful?: boolean | null
        }
        Update: {
          ai_model?: string | null
          created_at?: string | null
          detected_entities?: Json | null
          error_message?: string | null
          id?: string
          intent?: string | null
          manager_name?: string | null
          manager_phone?: string
          query?: string
          response?: string | null
          response_time_ms?: number | null
          restaurant_id?: string | null
          satisfaction_rating?: number | null
          tokens_used?: number | null
          was_successful?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "chatbot_interactions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      citeo_accounts: {
        Row: {
          adhesion_status: string
          chain_id: string
          checked_at: string
          company_name: string
          contract_effective_date: string | null
          contract_label: string | null
          contract_number: string | null
          contract_signed_date: string | null
          einvoicing_missing: boolean
          id: string
          idu: string | null
          invoices: NonNullable<Json>
          oldest_due_date: string | null
          restaurant_id: string | null
          siret: string | null
          unpaid_count: number
          unpaid_total_ttc: number
        }
        ComputedFields: never
        Insert: {
          adhesion_status?: string
          chain_id: string
          checked_at?: string
          company_name: string
          contract_effective_date?: string | null
          contract_label?: string | null
          contract_number?: string | null
          contract_signed_date?: string | null
          einvoicing_missing?: boolean
          id?: string
          idu?: string | null
          invoices?: NonNullable<Json>
          oldest_due_date?: string | null
          restaurant_id?: string | null
          siret?: string | null
          unpaid_count?: number
          unpaid_total_ttc?: number
        }
        Update: {
          adhesion_status?: string
          chain_id?: string
          checked_at?: string
          company_name?: string
          contract_effective_date?: string | null
          contract_label?: string | null
          contract_number?: string | null
          contract_signed_date?: string | null
          einvoicing_missing?: boolean
          id?: string
          idu?: string | null
          invoices?: NonNullable<Json>
          oldest_due_date?: string | null
          restaurant_id?: string | null
          siret?: string | null
          unpaid_count?: number
          unpaid_total_ttc?: number
        }
        Relationships: [
          {
            foreignKeyName: "citeo_accounts_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "citeo_accounts_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      csv_imports: {
        Row: {
          bulk_import_id: string | null
          date_range_end: string | null
          date_range_start: string | null
          error_count: number | null
          file_name: string
          file_size: number | null
          file_url: string | null
          id: string
          imported_at: string | null
          inserted_count: number | null
          label: string | null
          report_type: string
          restaurant_ids: string[] | null
          restaurants_count: number | null
          skipped_count: number | null
          status: string | null
          total_rows: number | null
          updated_count: number | null
        }
        ComputedFields: never
        Insert: {
          bulk_import_id?: string | null
          date_range_end?: string | null
          date_range_start?: string | null
          error_count?: number | null
          file_name: string
          file_size?: number | null
          file_url?: string | null
          id?: string
          imported_at?: string | null
          inserted_count?: number | null
          label?: string | null
          report_type: string
          restaurant_ids?: string[] | null
          restaurants_count?: number | null
          skipped_count?: number | null
          status?: string | null
          total_rows?: number | null
          updated_count?: number | null
        }
        Update: {
          bulk_import_id?: string | null
          date_range_end?: string | null
          date_range_start?: string | null
          error_count?: number | null
          file_name?: string
          file_size?: number | null
          file_url?: string | null
          id?: string
          imported_at?: string | null
          inserted_count?: number | null
          label?: string | null
          report_type?: string
          restaurant_ids?: string[] | null
          restaurants_count?: number | null
          skipped_count?: number | null
          status?: string | null
          total_rows?: number | null
          updated_count?: number | null
        }
        Relationships: []
      }
      customer_reviews: {
        Row: {
          created_at: string
          customer_comment: string | null
          customer_name: string | null
          customer_type: string | null
          delivery_rating: number | null
          food_rating: number | null
          id: string
          order_date: string | null
          order_id: string | null
          order_total: number | null
          overall_rating: number | null
          platform: string | null
          response_status: string | null
          response_text: string | null
          restaurant_id: string
          review_date: string | null
          tags: string[] | null
          uber_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_comment?: string | null
          customer_name?: string | null
          customer_type?: string | null
          delivery_rating?: number | null
          food_rating?: number | null
          id?: string
          order_date?: string | null
          order_id?: string | null
          order_total?: number | null
          overall_rating?: number | null
          platform?: string | null
          response_status?: string | null
          response_text?: string | null
          restaurant_id: string
          review_date?: string | null
          tags?: string[] | null
          uber_order_id?: string | null
        }
        Update: {
          created_at?: string
          customer_comment?: string | null
          customer_name?: string | null
          customer_type?: string | null
          delivery_rating?: number | null
          food_rating?: number | null
          id?: string
          order_date?: string | null
          order_id?: string | null
          order_total?: number | null
          overall_rating?: number | null
          platform?: string | null
          response_status?: string | null
          response_text?: string | null
          restaurant_id?: string
          review_date?: string | null
          tags?: string[] | null
          uber_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_conversion: {
        Row: {
          add_to_cart: number
          cart_rate: number | null
          conversion_rate: number | null
          created_at: string
          date: string
          id: string
          is_averaged: boolean | null
          menu_views: number
          orders: number
          overall_rate: number | null
          platform: string
          restaurant_id: string
          updated_at: string
          view_rate: number | null
          visits: number
        }
        ComputedFields: never
        Insert: {
          add_to_cart?: number
          cart_rate?: number | null
          conversion_rate?: number | null
          created_at?: string
          date: string
          id?: string
          is_averaged?: boolean | null
          menu_views?: number
          orders?: number
          overall_rate?: number | null
          platform?: string
          restaurant_id: string
          updated_at?: string
          view_rate?: number | null
          visits?: number
        }
        Update: {
          add_to_cart?: number
          cart_rate?: number | null
          conversion_rate?: number | null
          created_at?: string
          date?: string
          id?: string
          is_averaged?: boolean | null
          menu_views?: number
          orders?: number
          overall_rate?: number | null
          platform?: string
          restaurant_id?: string
          updated_at?: string
          view_rate?: number | null
          visits?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_conversion_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_order_accuracy: {
        Row: {
          created_at: string
          date: string
          id: string
          imported_at: string | null
          incorrect_item_count: number
          incorrect_item_refund: number
          incorrect_orders_count: number
          missing_customization_count: number
          missing_customization_refund: number
          missing_items_count: number
          missing_items_refund: number
          period_type: string
          restaurant_id: string
          total_refund: number
          wrong_order_count: number
          wrong_order_refund: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          imported_at?: string | null
          incorrect_item_count?: number
          incorrect_item_refund?: number
          incorrect_orders_count?: number
          missing_customization_count?: number
          missing_customization_refund?: number
          missing_items_count?: number
          missing_items_refund?: number
          period_type?: string
          restaurant_id: string
          total_refund?: number
          wrong_order_count?: number
          wrong_order_refund?: number
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          imported_at?: string | null
          incorrect_item_count?: number
          incorrect_item_refund?: number
          incorrect_orders_count?: number
          missing_customization_count?: number
          missing_customization_refund?: number
          missing_items_count?: number
          missing_items_refund?: number
          period_type?: string
          restaurant_id?: string
          total_refund?: number
          wrong_order_count?: number
          wrong_order_refund?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_order_accuracy_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_revenue: {
        Row: {
          average_basket: number | null
          created_at: string
          date: string
          id: string
          order_count: number
          platform: string
          restaurant_id: string
          revenue_ttc: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          average_basket?: number | null
          created_at?: string
          date: string
          id?: string
          order_count?: number
          platform?: string
          restaurant_id: string
          revenue_ttc?: number
          updated_at?: string
        }
        Update: {
          average_basket?: number | null
          created_at?: string
          date?: string
          id?: string
          order_count?: number
          platform?: string
          restaurant_id?: string
          revenue_ttc?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_revenue_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_sales_uber: {
        Row: {
          average_basket: number
          created_at: string | null
          currency: string | null
          date: string
          id: string
          order_count: number
          period_type: string
          platform: string
          restaurant_id: string
          revenue_ttc: number
        }
        ComputedFields: never
        Insert: {
          average_basket?: number
          created_at?: string | null
          currency?: string | null
          date: string
          id?: string
          order_count?: number
          period_type?: string
          platform?: string
          restaurant_id: string
          revenue_ttc?: number
        }
        Update: {
          average_basket?: number
          created_at?: string | null
          currency?: string | null
          date?: string
          id?: string
          order_count?: number
          period_type?: string
          platform?: string
          restaurant_id?: string
          revenue_ttc?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_sales_uber_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      deliveroo_ads: {
        Row: {
          ad_orders_clicks: number
          ad_sales_clicks: number
          ad_spend: number
          avg_cpc: number | null
          campaign_id: string
          campaign_name: string | null
          campaign_status: string | null
          chain_id: string | null
          clicks: number
          created_at: string
          date: string
          deliveroo_name: string
          id: string
          imported_at: string
          normalized_name: string | null
          restaurant_id: string | null
          source_file: string | null
          updated_at: string
          views: number
        }
        ComputedFields: never
        Insert: {
          ad_orders_clicks?: number
          ad_sales_clicks?: number
          ad_spend?: number
          avg_cpc?: number | null
          campaign_id?: string
          campaign_name?: string | null
          campaign_status?: string | null
          chain_id?: string | null
          clicks?: number
          created_at?: string
          date: string
          deliveroo_name: string
          id?: string
          imported_at?: string
          normalized_name?: string | null
          restaurant_id?: string | null
          source_file?: string | null
          updated_at?: string
          views?: number
        }
        Update: {
          ad_orders_clicks?: number
          ad_sales_clicks?: number
          ad_spend?: number
          avg_cpc?: number | null
          campaign_id?: string
          campaign_name?: string | null
          campaign_status?: string | null
          chain_id?: string | null
          clicks?: number
          created_at?: string
          date?: string
          deliveroo_name?: string
          id?: string
          imported_at?: string
          normalized_name?: string | null
          restaurant_id?: string | null
          source_file?: string | null
          updated_at?: string
          views?: number
        }
        Relationships: [
          {
            foreignKeyName: "deliveroo_ads_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveroo_ads_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      deliveroo_orders: {
        Row: {
          adjustment_amount: number | null
          commission_amount: number | null
          commission_rate: string | null
          created_at: string
          deliveroo_order_id: string | null
          deliveroo_uuid: string | null
          delivery_datetime: string | null
          history_type: string
          id: string
          note: string | null
          order_amount: number | null
          restaurant_id: string | null
          restaurant_name: string
          section: string | null
          statement_file: string | null
          total_payable: number | null
          vat_amount: number | null
          vat_rate: number | null
        }
        ComputedFields: never
        Insert: {
          adjustment_amount?: number | null
          commission_amount?: number | null
          commission_rate?: string | null
          created_at?: string
          deliveroo_order_id?: string | null
          deliveroo_uuid?: string | null
          delivery_datetime?: string | null
          history_type: string
          id?: string
          note?: string | null
          order_amount?: number | null
          restaurant_id?: string | null
          restaurant_name: string
          section?: string | null
          statement_file?: string | null
          total_payable?: number | null
          vat_amount?: number | null
          vat_rate?: number | null
        }
        Update: {
          adjustment_amount?: number | null
          commission_amount?: number | null
          commission_rate?: string | null
          created_at?: string
          deliveroo_order_id?: string | null
          deliveroo_uuid?: string | null
          delivery_datetime?: string | null
          history_type?: string
          id?: string
          note?: string | null
          order_amount?: number | null
          restaurant_id?: string | null
          restaurant_name?: string
          section?: string | null
          statement_file?: string | null
          total_payable?: number | null
          vat_amount?: number | null
          vat_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "deliveroo_orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      deliveroo_sales_orders: {
        Row: {
          chain_id: string | null
          commission: number
          commission_vat: number
          created_at: string
          currency: string
          delivered_at: string | null
          deliveroo_name: string
          id: string
          imported_at: string
          net: number
          normalized_name: string
          order_number: string
          restaurant_id: string | null
          sent_at: string
          source_file: string | null
          status: string
          subtotal: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          commission?: number
          commission_vat?: number
          created_at?: string
          currency?: string
          delivered_at?: string | null
          deliveroo_name: string
          id?: string
          imported_at?: string
          net?: number
          normalized_name: string
          order_number: string
          restaurant_id?: string | null
          sent_at: string
          source_file?: string | null
          status: string
          subtotal?: number
          updated_at?: string
        }
        Update: {
          chain_id?: string | null
          commission?: number
          commission_vat?: number
          created_at?: string
          currency?: string
          delivered_at?: string | null
          deliveroo_name?: string
          id?: string
          imported_at?: string
          net?: number
          normalized_name?: string
          order_number?: string
          restaurant_id?: string | null
          sent_at?: string
          source_file?: string | null
          status?: string
          subtotal?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deliveroo_sales_orders_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveroo_sales_orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_fee_grid: {
        Row: {
          certified: boolean
          fee_ttc_cents: number
          grid_code: string
          id: string
          max_km: number
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          certified?: boolean
          fee_ttc_cents: number
          grid_code: string
          id?: string
          max_km: number
          notes?: string | null
        }
        Update: {
          certified?: boolean
          fee_ttc_cents?: number
          grid_code?: string
          id?: string
          max_km?: number
          notes?: string | null
        }
        Relationships: []
      }
      delivery_stats: {
        Row: {
          courier_id: string | null
          courier_name: string | null
          created_at: string
          delay_minutes: number | null
          delivery_date: string | null
          delivery_status: string | null
          delivery_time_minutes: number | null
          estimated_time_minutes: number | null
          id: string
          order_id: string | null
          preparation_time_minutes: number | null
          restaurant_id: string
          total_time_minutes: number | null
          uber_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          courier_id?: string | null
          courier_name?: string | null
          created_at?: string
          delay_minutes?: number | null
          delivery_date?: string | null
          delivery_status?: string | null
          delivery_time_minutes?: number | null
          estimated_time_minutes?: number | null
          id?: string
          order_id?: string | null
          preparation_time_minutes?: number | null
          restaurant_id: string
          total_time_minutes?: number | null
          uber_order_id?: string | null
        }
        Update: {
          courier_id?: string | null
          courier_name?: string | null
          created_at?: string
          delay_minutes?: number | null
          delivery_date?: string | null
          delivery_status?: string | null
          delivery_time_minutes?: number | null
          estimated_time_minutes?: number | null
          id?: string
          order_id?: string | null
          preparation_time_minutes?: number | null
          restaurant_id?: string
          total_time_minutes?: number | null
          uber_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_stats_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      dishop_customers: {
        Row: {
          chain_id: string
          created_at: string
          dishop_customer_id: string
          email: string | null
          fidelite_id: string | null
          first_name: string | null
          first_order_date: string | null
          id: string
          last_name: string | null
          last_order_date: string | null
          newsletter: boolean | null
          phone_country_code: string | null
          phone_number: string | null
          phone_prefix: string | null
          raw: Json | null
          shop_ids: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          dishop_customer_id: string
          email?: string | null
          fidelite_id?: string | null
          first_name?: string | null
          first_order_date?: string | null
          id?: string
          last_name?: string | null
          last_order_date?: string | null
          newsletter?: boolean | null
          phone_country_code?: string | null
          phone_number?: string | null
          phone_prefix?: string | null
          raw?: Json | null
          shop_ids?: string[] | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          dishop_customer_id?: string
          email?: string | null
          fidelite_id?: string | null
          first_name?: string | null
          first_order_date?: string | null
          id?: string
          last_name?: string | null
          last_order_date?: string | null
          newsletter?: boolean | null
          phone_country_code?: string | null
          phone_number?: string | null
          phone_prefix?: string | null
          raw?: Json | null
          shop_ids?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dishop_customers_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      dishop_order_items: {
        Row: {
          category_id: string | null
          category_name: string | null
          category_position: number | null
          chain_id: string
          created_at: string
          dishop_order_id: string
          id: string
          item_key: string | null
          item_name: string | null
          nb: number | null
          position_in_basket: number | null
          price_ref: number | null
          product_key: string | null
          raw: Json | null
          ref: string | null
          restaurant_id: string | null
          section_key: string | null
          unit_price: number | null
          value: number | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          category_name?: string | null
          category_position?: number | null
          chain_id: string
          created_at?: string
          dishop_order_id: string
          id?: string
          item_key?: string | null
          item_name?: string | null
          nb?: number | null
          position_in_basket?: number | null
          price_ref?: number | null
          product_key?: string | null
          raw?: Json | null
          ref?: string | null
          restaurant_id?: string | null
          section_key?: string | null
          unit_price?: number | null
          value?: number | null
        }
        Update: {
          category_id?: string | null
          category_name?: string | null
          category_position?: number | null
          chain_id?: string
          created_at?: string
          dishop_order_id?: string
          id?: string
          item_key?: string | null
          item_name?: string | null
          nb?: number | null
          position_in_basket?: number | null
          price_ref?: number | null
          product_key?: string | null
          raw?: Json | null
          ref?: string | null
          restaurant_id?: string | null
          section_key?: string | null
          unit_price?: number | null
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dishop_order_items_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_order_items_dishop_order_id_fkey"
            columns: ["dishop_order_id"]
            isOneToOne: false
            referencedRelation: "dishop_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_order_items_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      dishop_orders: {
        Row: {
          address: Json | null
          chain_connection_id: string | null
          chain_id: string
          charge_id: string
          commission_dishop_amount: number | null
          commission_dishop_fixe: number | null
          commission_dishop_variable: number | null
          commission_ordertype_amount: number | null
          commission_ordertype_name: string | null
          created_at: string
          dishop_customer_id: string | null
          dishop_shop_id: string
          id: string
          marketing_promo_used: boolean | null
          order_date: string | null
          order_number: number | null
          order_type: string | null
          payment_type: string | null
          price_total: number | null
          raw_billing: Json | null
          raw_order: Json | null
          restaurant_id: string | null
          source_month: number | null
          source_week_index: number | null
          source_year: number | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: Json | null
          chain_connection_id?: string | null
          chain_id: string
          charge_id: string
          commission_dishop_amount?: number | null
          commission_dishop_fixe?: number | null
          commission_dishop_variable?: number | null
          commission_ordertype_amount?: number | null
          commission_ordertype_name?: string | null
          created_at?: string
          dishop_customer_id?: string | null
          dishop_shop_id: string
          id?: string
          marketing_promo_used?: boolean | null
          order_date?: string | null
          order_number?: number | null
          order_type?: string | null
          payment_type?: string | null
          price_total?: number | null
          raw_billing?: Json | null
          raw_order?: Json | null
          restaurant_id?: string | null
          source_month?: number | null
          source_week_index?: number | null
          source_year?: number | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          address?: Json | null
          chain_connection_id?: string | null
          chain_id?: string
          charge_id?: string
          commission_dishop_amount?: number | null
          commission_dishop_fixe?: number | null
          commission_dishop_variable?: number | null
          commission_ordertype_amount?: number | null
          commission_ordertype_name?: string | null
          created_at?: string
          dishop_customer_id?: string | null
          dishop_shop_id?: string
          id?: string
          marketing_promo_used?: boolean | null
          order_date?: string | null
          order_number?: number | null
          order_type?: string | null
          payment_type?: string | null
          price_total?: number | null
          raw_billing?: Json | null
          raw_order?: Json | null
          restaurant_id?: string | null
          source_month?: number | null
          source_week_index?: number | null
          source_year?: number | null
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dishop_orders_chain_connection_id_fkey"
            columns: ["chain_connection_id"]
            isOneToOne: false
            referencedRelation: "chain_pos_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_orders_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      dishop_shop_mapping: {
        Row: {
          chain_connection_id: string
          chain_id: string
          created_at: string
          dishop_shop_id: string
          id: string
          matched_at: string | null
          raw_label: string | null
          restaurant_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_connection_id: string
          chain_id: string
          created_at?: string
          dishop_shop_id: string
          id?: string
          matched_at?: string | null
          raw_label?: string | null
          restaurant_id?: string | null
          updated_at?: string
        }
        Update: {
          chain_connection_id?: string
          chain_id?: string
          created_at?: string
          dishop_shop_id?: string
          id?: string
          matched_at?: string | null
          raw_label?: string | null
          restaurant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dishop_shop_mapping_chain_connection_id_fkey"
            columns: ["chain_connection_id"]
            isOneToOne: false
            referencedRelation: "chain_pos_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_shop_mapping_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_shop_mapping_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      dishop_sync_runs: {
        Row: {
          chain_connection_id: string
          chain_id: string
          created_at: string
          duration_ms: number | null
          error_message: string | null
          files_meta: Json | null
          finished_at: string | null
          id: string
          month: number
          rows_inserted: Json | null
          started_at: string
          status: string
          triggered_by: string | null
          week_index: number | null
          year: number
        }
        ComputedFields: never
        Insert: {
          chain_connection_id: string
          chain_id: string
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          files_meta?: Json | null
          finished_at?: string | null
          id?: string
          month: number
          rows_inserted?: Json | null
          started_at?: string
          status?: string
          triggered_by?: string | null
          week_index?: number | null
          year: number
        }
        Update: {
          chain_connection_id?: string
          chain_id?: string
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          files_meta?: Json | null
          finished_at?: string | null
          id?: string
          month?: number
          rows_inserted?: Json | null
          started_at?: string
          status?: string
          triggered_by?: string | null
          week_index?: number | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "dishop_sync_runs_chain_connection_id_fkey"
            columns: ["chain_connection_id"]
            isOneToOne: false
            referencedRelation: "chain_pos_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dishop_sync_runs_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      downtime_logs: {
        Row: {
          created_at: string
          downtime_end: string | null
          downtime_start: string
          downtime_type: string | null
          duration_minutes: number | null
          id: string
          reason: string | null
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          downtime_end?: string | null
          downtime_start: string
          downtime_type?: string | null
          duration_minutes?: number | null
          id?: string
          reason?: string | null
          restaurant_id: string
        }
        Update: {
          created_at?: string
          downtime_end?: string | null
          downtime_start?: string
          downtime_type?: string | null
          duration_minutes?: number | null
          id?: string
          reason?: string | null
          restaurant_id?: string
        }
        Relationships: []
      }
      eco_line_snapshots: {
        Row: {
          chain_id: string | null
          checked_at: string
          created_at: string
          id: string
          line_counts: NonNullable<Json>
          total_lines: number
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          checked_at?: string
          created_at?: string
          id?: string
          line_counts?: NonNullable<Json>
          total_lines?: number
        }
        Update: {
          chain_id?: string | null
          checked_at?: string
          created_at?: string
          id?: string
          line_counts?: NonNullable<Json>
          total_lines?: number
        }
        Relationships: [
          {
            foreignKeyName: "eco_line_snapshots_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_observed_rate_windows: {
        Row: {
          code: string
          evidence: string
          rate_units: number
          valid_from: string
          valid_to: string
          vat_basis: string
        }
        ComputedFields: never
        Insert: {
          code: string
          evidence?: string
          rate_units: number
          valid_from: string
          valid_to: string
          vat_basis?: string
        }
        Update: {
          code?: string
          evidence?: string
          rate_units?: number
          valid_from?: string
          valid_to?: string
          vat_basis?: string
        }
        Relationships: []
      }
      eco_reconciliation_audit: {
        Row: {
          adjustment_id: string
          algorithm_version: string
          attribution: string | null
          candidate_rates: NonNullable<Json>
          chain_id: string
          checked_at: string
          period_end: string | null
          period_start: string | null
          rate_code: string | null
          real_volume: number | null
          reason: string
          restaurant_id: string
          source_amount: number
          source_line_key: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          adjustment_id: string
          algorithm_version?: string
          attribution?: string | null
          candidate_rates?: NonNullable<Json>
          chain_id: string
          checked_at?: string
          period_end?: string | null
          period_start?: string | null
          rate_code?: string | null
          real_volume?: number | null
          reason: string
          restaurant_id: string
          source_amount: number
          source_line_key?: string | null
          status: string
        }
        Update: {
          adjustment_id?: string
          algorithm_version?: string
          attribution?: string | null
          candidate_rates?: NonNullable<Json>
          chain_id?: string
          checked_at?: string
          period_end?: string | null
          period_start?: string | null
          rate_code?: string | null
          real_volume?: number | null
          reason?: string
          restaurant_id?: string
          source_amount?: number
          source_line_key?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "eco_reconciliation_audit_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: true
            referencedRelation: "payout_adjustments"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_uber_declarations: {
        Row: {
          cancelled_at: string | null
          cancelled_by: string | null
          chain_id: string | null
          declared_at: string
          declared_by: string | null
          declared_by_name: string | null
          id: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          chain_id?: string | null
          declared_at?: string
          declared_by?: string | null
          declared_by_name?: string | null
          id?: string
          restaurant_id: string
        }
        Update: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          chain_id?: string | null
          declared_at?: string
          declared_by?: string | null
          declared_by_name?: string | null
          id?: string
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eco_uber_declarations_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eco_uber_declarations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      hourly_availability: {
        Row: {
          created_at: string | null
          hour_start: string
          id: string
          menu_availability_minutes: number
          offline_minutes: number
          online_minutes: number
          platform: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          hour_start: string
          id?: string
          menu_availability_minutes?: number
          offline_minutes?: number
          online_minutes?: number
          platform?: string
          restaurant_id: string
        }
        Update: {
          created_at?: string | null
          hour_start?: string
          id?: string
          menu_availability_minutes?: number
          offline_minutes?: number
          online_minutes?: number
          platform?: string
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hourly_availability_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      import_guide_screenshots: {
        Row: {
          guide_section_id: string
          id: string
          notes: string | null
          screenshot_url: string
          uploaded_at: string | null
        }
        ComputedFields: never
        Insert: {
          guide_section_id: string
          id?: string
          notes?: string | null
          screenshot_url: string
          uploaded_at?: string | null
        }
        Update: {
          guide_section_id?: string
          id?: string
          notes?: string | null
          screenshot_url?: string
          uploaded_at?: string | null
        }
        Relationships: []
      }
      instore_price_grid: {
        Row: {
          chain_id: string
          id: string
          price: number
          product_key: string
          product_label: string
          version: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          id?: string
          price: number
          product_key: string
          product_label: string
          version: string
        }
        Update: {
          chain_id?: string
          id?: string
          price?: number
          product_key?: string
          product_label?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "instore_price_grid_chain_fk"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      instore_restaurant_prices: {
        Row: {
          chain_id: string
          id: string
          price: number
          product_key: string
          product_label: string
          restaurant_id: string
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          id?: string
          price: number
          product_key: string
          product_label: string
          restaurant_id: string
          source?: string
          updated_at?: string
        }
        Update: {
          chain_id?: string
          id?: string
          price?: number
          product_key?: string
          product_label?: string
          restaurant_id?: string
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instore_restaurant_prices_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instore_restaurant_prices_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      manager_restaurants: {
        Row: {
          created_at: string
          id: string
          is_primary: boolean | null
          manager_id: string
          restaurant_id: string
          role: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_primary?: boolean | null
          manager_id: string
          restaurant_id: string
          role?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_primary?: boolean | null
          manager_id?: string
          restaurant_id?: string
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manager_restaurants_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "managers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "manager_restaurants_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      managers: {
        Row: {
          created_at: string
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          phone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      meal_voucher_daily_summary: {
        Row: {
          day: string
          positive_tr_amount: number
          provider: string
          restaurant_id: string
          tr_amount: number
          tr_order_count: number
          uber_order_count: number
          uber_revenue_ttc: number
        }
        ComputedFields: never
        Insert: {
          day: string
          positive_tr_amount?: number
          provider?: string
          restaurant_id: string
          tr_amount?: number
          tr_order_count?: number
          uber_order_count?: number
          uber_revenue_ttc?: number
        }
        Update: {
          day?: string
          positive_tr_amount?: number
          provider?: string
          restaurant_id?: string
          tr_amount?: number
          tr_order_count?: number
          uber_order_count?: number
          uber_revenue_ttc?: number
        }
        Relationships: []
      }
      menu_item_changes: {
        Row: {
          change_type: string
          changed_at: string
          field_changes: Json | null
          id: string
          item_name: string
          menu_item_id: string | null
          notes: string | null
          restaurant_action_id: string | null
        }
        ComputedFields: never
        Insert: {
          change_type: string
          changed_at?: string
          field_changes?: Json | null
          id?: string
          item_name: string
          menu_item_id?: string | null
          notes?: string | null
          restaurant_action_id?: string | null
        }
        Update: {
          change_type?: string
          changed_at?: string
          field_changes?: Json | null
          id?: string
          item_name?: string
          menu_item_id?: string | null
          notes?: string | null
          restaurant_action_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "menu_item_changes_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_item_changes_restaurant_action_id_fkey"
            columns: ["restaurant_action_id"]
            isOneToOne: false
            referencedRelation: "restaurant_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_item_reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          item_id: string
          item_price: number | null
          item_title: string
          menu_category: string | null
          platform: string | null
          rating: number
          restaurant_id: string
          review_date: string | null
          tags: string[] | null
          thumb_down: number | null
          thumb_up: number | null
          uber_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          item_id: string
          item_price?: number | null
          item_title: string
          menu_category?: string | null
          platform?: string | null
          rating: number
          restaurant_id: string
          review_date?: string | null
          tags?: string[] | null
          thumb_down?: number | null
          thumb_up?: number | null
          uber_order_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          item_id?: string
          item_price?: number | null
          item_title?: string
          menu_category?: string | null
          platform?: string | null
          rating?: number
          restaurant_id?: string
          review_date?: string | null
          tags?: string[] | null
          thumb_down?: number | null
          thumb_up?: number | null
          uber_order_id?: string | null
        }
        Relationships: []
      }
      menu_items: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          description_deliveroo: string | null
          description_uber: string | null
          food_cost: number | null
          food_cost_combo: number | null
          id: string
          is_active: boolean | null
          name: string
          name_deliveroo: string | null
          name_uber: string | null
          price_deliveroo: number | null
          price_uber: number | null
          updated_at: string
          vat_rate: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          description_deliveroo?: string | null
          description_uber?: string | null
          food_cost?: number | null
          food_cost_combo?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          name_deliveroo?: string | null
          name_uber?: string | null
          price_deliveroo?: number | null
          price_uber?: number | null
          updated_at?: string
          vat_rate?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          description_deliveroo?: string | null
          description_uber?: string | null
          food_cost?: number | null
          food_cost_combo?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          name_deliveroo?: string | null
          name_uber?: string | null
          price_deliveroo?: number | null
          price_uber?: number | null
          updated_at?: string
          vat_rate?: number | null
        }
        Relationships: []
      }
      message_campaigns: {
        Row: {
          created_at: string
          delivered_count: number
          failed_count: number
          id: string
          media_type: string | null
          media_url: string | null
          message_template: string
          read_count: number
          recipient_count: number
          sent_at: string
          sent_count: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_count?: number
          failed_count?: number
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_template: string
          read_count?: number
          recipient_count?: number
          sent_at?: string
          sent_count?: number
          status?: string
        }
        Update: {
          created_at?: string
          delivered_count?: number
          failed_count?: number
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_template?: string
          read_count?: number
          recipient_count?: number
          sent_at?: string
          sent_count?: number
          status?: string
        }
        Relationships: []
      }
      message_history: {
        Row: {
          batch_id: string | null
          campaign_id: string | null
          channel: string | null
          created_at: string
          delivered_at: string | null
          direction: string
          duration: number | null
          error_message: string | null
          id: string
          media_type: string | null
          media_url: string | null
          message_content: string
          message_type: string | null
          read_at: string | null
          recipient_name: string | null
          recipient_phone: string
          report_end_date: string | null
          report_start_date: string | null
          restaurant_id: string | null
          restaurant_name: string | null
          scheduled_message_id: string | null
          sender_phone: string | null
          sent_at: string | null
          status: string
          ultramsg_message_id: string | null
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          campaign_id?: string | null
          channel?: string | null
          created_at?: string
          delivered_at?: string | null
          direction?: string
          duration?: number | null
          error_message?: string | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_content: string
          message_type?: string | null
          read_at?: string | null
          recipient_name?: string | null
          recipient_phone: string
          report_end_date?: string | null
          report_start_date?: string | null
          restaurant_id?: string | null
          restaurant_name?: string | null
          scheduled_message_id?: string | null
          sender_phone?: string | null
          sent_at?: string | null
          status?: string
          ultramsg_message_id?: string | null
        }
        Update: {
          batch_id?: string | null
          campaign_id?: string | null
          channel?: string | null
          created_at?: string
          delivered_at?: string | null
          direction?: string
          duration?: number | null
          error_message?: string | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_content?: string
          message_type?: string | null
          read_at?: string | null
          recipient_name?: string | null
          recipient_phone?: string
          report_end_date?: string | null
          report_start_date?: string | null
          restaurant_id?: string | null
          restaurant_name?: string | null
          scheduled_message_id?: string | null
          sender_phone?: string | null
          sent_at?: string | null
          status?: string
          ultramsg_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_history_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "message_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_history_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_history_scheduled_message_id_fkey"
            columns: ["scheduled_message_id"]
            isOneToOne: false
            referencedRelation: "scheduled_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_conversion: {
        Row: {
          add_to_cart: number
          cart_rate: number | null
          conversion_rate: number | null
          created_at: string
          id: string
          menu_views: number
          month: number
          orders: number
          overall_rate: number | null
          platform: string
          restaurant_id: string
          updated_at: string
          view_rate: number | null
          visits: number
          year: number
        }
        ComputedFields: never
        Insert: {
          add_to_cart?: number
          cart_rate?: never
          conversion_rate?: never
          created_at?: string
          id?: string
          menu_views?: number
          month: number
          orders?: number
          overall_rate?: never
          platform?: string
          restaurant_id: string
          updated_at?: string
          view_rate?: never
          visits?: number
          year: number
        }
        Update: {
          add_to_cart?: number
          cart_rate?: never
          conversion_rate?: never
          created_at?: string
          id?: string
          menu_views?: number
          month?: number
          orders?: number
          overall_rate?: never
          platform?: string
          restaurant_id?: string
          updated_at?: string
          view_rate?: never
          visits?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_conversion_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_fees: {
        Row: {
          ads_cost: number
          created_at: string
          eco_contribution: number
          error_adjustments: number
          id: string
          marketing_fee: number
          month: number
          net_payout: number
          notes: string | null
          offer_usage_fee: number | null
          offers_cost: number
          order_error: number | null
          platform: string
          restaurant_id: string
          uber_fee: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          ads_cost?: number
          created_at?: string
          eco_contribution?: number
          error_adjustments?: number
          id?: string
          marketing_fee?: number
          month: number
          net_payout?: number
          notes?: string | null
          offer_usage_fee?: number | null
          offers_cost?: number
          order_error?: number | null
          platform?: string
          restaurant_id: string
          uber_fee?: number
          updated_at?: string
          year: number
        }
        Update: {
          ads_cost?: number
          created_at?: string
          eco_contribution?: number
          error_adjustments?: number
          id?: string
          marketing_fee?: number
          month?: number
          net_payout?: number
          notes?: string | null
          offer_usage_fee?: number | null
          offers_cost?: number
          order_error?: number | null
          platform?: string
          restaurant_id?: string
          uber_fee?: number
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_fees_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_order_accuracy: {
        Row: {
          created_at: string
          id: string
          imported_at: string | null
          incorrect_item_count: number
          incorrect_item_refund: number
          incorrect_orders_count: number
          missing_customization_count: number
          missing_customization_refund: number
          missing_items_count: number
          missing_items_refund: number
          month: number
          period_type: string
          restaurant_id: string
          total_refund: number
          wrong_order_count: number
          wrong_order_refund: number
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imported_at?: string | null
          incorrect_item_count?: number
          incorrect_item_refund?: number
          incorrect_orders_count?: number
          missing_customization_count?: number
          missing_customization_refund?: number
          missing_items_count?: number
          missing_items_refund?: number
          month: number
          period_type?: string
          restaurant_id: string
          total_refund?: number
          wrong_order_count?: number
          wrong_order_refund?: number
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          imported_at?: string | null
          incorrect_item_count?: number
          incorrect_item_refund?: number
          incorrect_orders_count?: number
          missing_customization_count?: number
          missing_customization_refund?: number
          missing_items_count?: number
          missing_items_refund?: number
          month?: number
          period_type?: string
          restaurant_id?: string
          total_refund?: number
          wrong_order_count?: number
          wrong_order_refund?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_order_accuracy_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_revenue: {
        Row: {
          average_basket: number | null
          created_at: string
          id: string
          month: number
          order_count: number
          platform: string
          restaurant_id: string
          revenue_per_day: number | null
          revenue_ttc: number
          updated_at: string
          working_days: number | null
          year: number
        }
        ComputedFields: never
        Insert: {
          average_basket?: number | null
          created_at?: string
          id?: string
          month: number
          order_count?: number
          platform?: string
          restaurant_id: string
          revenue_per_day?: never
          revenue_ttc?: number
          updated_at?: string
          working_days?: number | null
          year: number
        }
        Update: {
          average_basket?: number | null
          created_at?: string
          id?: string
          month?: number
          order_count?: number
          platform?: string
          restaurant_id?: string
          revenue_per_day?: never
          revenue_ttc?: number
          updated_at?: string
          working_days?: number | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_revenue_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      myli_api_probe: {
        Row: {
          body: Json | null
          body_text: string | null
          created_at: string
          endpoint: string | null
          http_status: number | null
          id: number
        }
        ComputedFields: never
        Insert: {
          body?: Json | null
          body_text?: string | null
          created_at?: string
          endpoint?: string | null
          http_status?: number | null
          id?: number
        }
        Update: {
          body?: Json | null
          body_text?: string | null
          created_at?: string
          endpoint?: string | null
          http_status?: number | null
          id?: number
        }
        Relationships: []
      }
      myli_locations: {
        Row: {
          chain_id: string
          city: string | null
          country_code: string | null
          deliveroo_review_count: number | null
          google_review_count: number | null
          google_url: string | null
          latitude: number | null
          longitude: number | null
          match_method: string | null
          myli_group_id: number
          myli_location_id: number
          name: string | null
          postal_code: string | null
          restaurant_id: string | null
          status: string | null
          uber_review_count: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          city?: string | null
          country_code?: string | null
          deliveroo_review_count?: number | null
          google_review_count?: number | null
          google_url?: string | null
          latitude?: number | null
          longitude?: number | null
          match_method?: string | null
          myli_group_id: number
          myli_location_id: number
          name?: string | null
          postal_code?: string | null
          restaurant_id?: string | null
          status?: string | null
          uber_review_count?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          city?: string | null
          country_code?: string | null
          deliveroo_review_count?: number | null
          google_review_count?: number | null
          google_url?: string | null
          latitude?: number | null
          longitude?: number | null
          match_method?: string | null
          myli_group_id?: number
          myli_location_id?: number
          name?: string | null
          postal_code?: string | null
          restaurant_id?: string | null
          status?: string | null
          uber_review_count?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "myli_locations_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "myli_locations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      myli_reviews: {
        Row: {
          absa: Json | null
          absa_fetched: boolean | null
          chain_id: string
          content: string | null
          has_text: boolean | null
          imported_at: string
          is_deleted: boolean
          last_changed_at: string | null
          myli_location_id: number
          myli_review_id: number
          order_external_id: string | null
          order_total: number | null
          platform: string | null
          published_at: string | null
          responded: boolean | null
          response_type: string | null
          restaurant_id: string | null
          score: number | null
          themes: string[] | null
          uber_store_uuid: string | null
        }
        ComputedFields: never
        Insert: {
          absa?: Json | null
          absa_fetched?: boolean | null
          chain_id: string
          content?: string | null
          has_text?: boolean | null
          imported_at?: string
          is_deleted?: boolean
          last_changed_at?: string | null
          myli_location_id: number
          myli_review_id: number
          order_external_id?: string | null
          order_total?: number | null
          platform?: string | null
          published_at?: string | null
          responded?: boolean | null
          response_type?: string | null
          restaurant_id?: string | null
          score?: number | null
          themes?: string[] | null
          uber_store_uuid?: string | null
        }
        Update: {
          absa?: Json | null
          absa_fetched?: boolean | null
          chain_id?: string
          content?: string | null
          has_text?: boolean | null
          imported_at?: string
          is_deleted?: boolean
          last_changed_at?: string | null
          myli_location_id?: number
          myli_review_id?: number
          order_external_id?: string | null
          order_total?: number | null
          platform?: string | null
          published_at?: string | null
          responded?: boolean | null
          response_type?: string | null
          restaurant_id?: string | null
          score?: number | null
          themes?: string[] | null
          uber_store_uuid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "myli_reviews_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "myli_reviews_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      myli_sync_state: {
        Row: {
          absa_cursor: string | null
          absa_done: boolean | null
          absa_last_error: string | null
          absa_last_run_at: string | null
          absa_next_month: string | null
          absa_updated_count: number | null
          backfill_cursor: string | null
          backfill_done: boolean
          backfill_from: string
          backfill_next_month: string | null
          chain_id: string
          error_count: number
          last_daily_at: string | null
          last_error: string | null
          last_run_at: string | null
          myli_group_id: number
          reviews_upserted: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          absa_cursor?: string | null
          absa_done?: boolean | null
          absa_last_error?: string | null
          absa_last_run_at?: string | null
          absa_next_month?: string | null
          absa_updated_count?: number | null
          backfill_cursor?: string | null
          backfill_done?: boolean
          backfill_from?: string
          backfill_next_month?: string | null
          chain_id: string
          error_count?: number
          last_daily_at?: string | null
          last_error?: string | null
          last_run_at?: string | null
          myli_group_id: number
          reviews_upserted?: number
          updated_at?: string
        }
        Update: {
          absa_cursor?: string | null
          absa_done?: boolean | null
          absa_last_error?: string | null
          absa_last_run_at?: string | null
          absa_next_month?: string | null
          absa_updated_count?: number | null
          backfill_cursor?: string | null
          backfill_done?: boolean
          backfill_from?: string
          backfill_next_month?: string | null
          chain_id?: string
          error_count?: number
          last_daily_at?: string | null
          last_error?: string | null
          last_run_at?: string | null
          myli_group_id?: number
          reviews_upserted?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "myli_sync_state_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          chain_id: string | null
          created_at: string
          id: string
          link: string | null
          metadata: Json | null
          read_at: string | null
          severity: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          chain_id?: string | null
          created_at?: string
          id?: string
          link?: string | null
          metadata?: Json | null
          read_at?: string | null
          severity?: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          chain_id?: string | null
          created_at?: string
          id?: string
          link?: string | null
          metadata?: Json | null
          read_at?: string | null
          severity?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      order_errors: {
        Row: {
          created_at: string
          customer_id: string | null
          customer_name: string | null
          error_category: string | null
          error_date: string | null
          error_description: string | null
          error_type: string
          financial_impact: number | null
          id: string
          item_id: string | null
          item_title: string
          order_amount: number | null
          order_channel: string | null
          order_id: string | null
          refund_datetime: string | null
          restaurant_id: string
          uber_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          customer_name?: string | null
          error_category?: string | null
          error_date?: string | null
          error_description?: string | null
          error_type: string
          financial_impact?: number | null
          id?: string
          item_id?: string | null
          item_title?: string
          order_amount?: number | null
          order_channel?: string | null
          order_id?: string | null
          refund_datetime?: string | null
          restaurant_id: string
          uber_order_id?: string | null
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          customer_name?: string | null
          error_category?: string | null
          error_date?: string | null
          error_description?: string | null
          error_type?: string
          financial_impact?: number | null
          id?: string
          item_id?: string | null
          item_title?: string
          order_amount?: number | null
          order_channel?: string | null
          order_id?: string | null
          refund_datetime?: string | null
          restaurant_id?: string
          uber_order_id?: string | null
        }
        Relationships: []
      }
      order_history: {
        Row: {
          accept_delay_minutes: number | null
          avoidable_wait_time_minutes: number | null
          brand: string | null
          cancelled_by: string | null
          courier_arrival_time: string | null
          courier_departure_time: string | null
          courier_wait_time_minutes: number | null
          created_at: string | null
          customer_wait_time_minutes: number | null
          delivery_status: string | null
          delivery_time: string | null
          extended_prep: boolean | null
          extended_prep_time_minutes: number | null
          fulfillment_type: string | null
          id: string
          initial_prep_time_minutes: number | null
          item_count: number | null
          merchant_accept_time: string | null
          multi_order_type: string | null
          order_amount: number | null
          order_channel: string | null
          order_datetime: string | null
          order_status: string | null
          platform: string | null
          restaurant_id: string
          total_delivery_time_minutes: number | null
          total_order_duration_minutes: number | null
          total_prep_delivery_time_minutes: number | null
          uber_flow_id: string | null
          uber_one: boolean | null
          uber_order_id: string
        }
        ComputedFields: never
        Insert: {
          accept_delay_minutes?: number | null
          avoidable_wait_time_minutes?: number | null
          brand?: string | null
          cancelled_by?: string | null
          courier_arrival_time?: string | null
          courier_departure_time?: string | null
          courier_wait_time_minutes?: number | null
          created_at?: string | null
          customer_wait_time_minutes?: number | null
          delivery_status?: string | null
          delivery_time?: string | null
          extended_prep?: boolean | null
          extended_prep_time_minutes?: number | null
          fulfillment_type?: string | null
          id?: string
          initial_prep_time_minutes?: number | null
          item_count?: number | null
          merchant_accept_time?: string | null
          multi_order_type?: string | null
          order_amount?: number | null
          order_channel?: string | null
          order_datetime?: string | null
          order_status?: string | null
          platform?: string | null
          restaurant_id: string
          total_delivery_time_minutes?: number | null
          total_order_duration_minutes?: number | null
          total_prep_delivery_time_minutes?: number | null
          uber_flow_id?: string | null
          uber_one?: boolean | null
          uber_order_id: string
        }
        Update: {
          accept_delay_minutes?: number | null
          avoidable_wait_time_minutes?: number | null
          brand?: string | null
          cancelled_by?: string | null
          courier_arrival_time?: string | null
          courier_departure_time?: string | null
          courier_wait_time_minutes?: number | null
          created_at?: string | null
          customer_wait_time_minutes?: number | null
          delivery_status?: string | null
          delivery_time?: string | null
          extended_prep?: boolean | null
          extended_prep_time_minutes?: number | null
          fulfillment_type?: string | null
          id?: string
          initial_prep_time_minutes?: number | null
          item_count?: number | null
          merchant_accept_time?: string | null
          multi_order_type?: string | null
          order_amount?: number | null
          order_channel?: string | null
          order_datetime?: string | null
          order_status?: string | null
          platform?: string | null
          restaurant_id?: string
          total_delivery_time_minutes?: number | null
          total_order_duration_minutes?: number | null
          total_prep_delivery_time_minutes?: number | null
          uber_flow_id?: string | null
          uber_one?: boolean | null
          uber_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_history_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      order_history_daily_summary: {
        Row: {
          day: string
          delivery_count: number
          delivery_sum: number
          prep_count: number
          prep_sum: number
          refreshed_at: string
          restaurant_id: string
          wait_count: number
          wait_sum: number
        }
        ComputedFields: never
        Insert: {
          day: string
          delivery_count?: number
          delivery_sum?: number
          prep_count?: number
          prep_sum?: number
          refreshed_at?: string
          restaurant_id: string
          wait_count?: number
          wait_sum?: number
        }
        Update: {
          day?: string
          delivery_count?: number
          delivery_sum?: number
          prep_count?: number
          prep_sum?: number
          refreshed_at?: string
          restaurant_id?: string
          wait_count?: number
          wait_sum?: number
        }
        Relationships: []
      }
      order_history_daily_summary_state: {
        Row: {
          backfill_cursor: string
          backfill_done: boolean
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          backfill_cursor?: string
          backfill_done?: boolean
          id?: number
          updated_at?: string
        }
        Update: {
          backfill_cursor?: string
          backfill_done?: boolean
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          category: string | null
          created_at: string
          estimated_weight: number | null
          external_data: string | null
          final_count: number | null
          final_quantity: number | null
          final_weight: number | null
          id: string
          imported_from_report: boolean | null
          item_id: string
          item_promo_excl_vat: number | null
          item_promo_incl_vat: number | null
          item_title: string
          modifiers: Json | null
          order_id: string
          quantity: number
          refund_excl_vat: number | null
          refund_incl_vat: number | null
          report_import_date: string | null
          requested_count: number | null
          requested_quantity: number | null
          requested_weight: number | null
          restaurant_id: string | null
          sales_excl_vat: number | null
          sales_incl_vat: number | null
          sold_by_unit: string | null
          tax_amount: number | null
          tax_rate: number | null
          total_price: number
          uber_flow_id: string | null
          uber_order_id: string | null
          unit_price: number
          vat_1_item_promo: number | null
          vat_1_refund: number | null
          vat_1_sales: number | null
          vat_2_item_promo: number | null
          vat_2_refund: number | null
          vat_2_sales: number | null
          vat_3_item_promo: number | null
          vat_3_refund: number | null
          vat_3_sales: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          estimated_weight?: number | null
          external_data?: string | null
          final_count?: number | null
          final_quantity?: number | null
          final_weight?: number | null
          id?: string
          imported_from_report?: boolean | null
          item_id: string
          item_promo_excl_vat?: number | null
          item_promo_incl_vat?: number | null
          item_title: string
          modifiers?: Json | null
          order_id: string
          quantity: number
          refund_excl_vat?: number | null
          refund_incl_vat?: number | null
          report_import_date?: string | null
          requested_count?: number | null
          requested_quantity?: number | null
          requested_weight?: number | null
          restaurant_id?: string | null
          sales_excl_vat?: number | null
          sales_incl_vat?: number | null
          sold_by_unit?: string | null
          tax_amount?: number | null
          tax_rate?: number | null
          total_price: number
          uber_flow_id?: string | null
          uber_order_id?: string | null
          unit_price: number
          vat_1_item_promo?: number | null
          vat_1_refund?: number | null
          vat_1_sales?: number | null
          vat_2_item_promo?: number | null
          vat_2_refund?: number | null
          vat_2_sales?: number | null
          vat_3_item_promo?: number | null
          vat_3_refund?: number | null
          vat_3_sales?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          estimated_weight?: number | null
          external_data?: string | null
          final_count?: number | null
          final_quantity?: number | null
          final_weight?: number | null
          id?: string
          imported_from_report?: boolean | null
          item_id?: string
          item_promo_excl_vat?: number | null
          item_promo_incl_vat?: number | null
          item_title?: string
          modifiers?: Json | null
          order_id?: string
          quantity?: number
          refund_excl_vat?: number | null
          refund_incl_vat?: number | null
          report_import_date?: string | null
          requested_count?: number | null
          requested_quantity?: number | null
          requested_weight?: number | null
          restaurant_id?: string | null
          sales_excl_vat?: number | null
          sales_incl_vat?: number | null
          sold_by_unit?: string | null
          tax_amount?: number | null
          tax_rate?: number | null
          total_price?: number
          uber_flow_id?: string | null
          uber_order_id?: string | null
          unit_price?: number
          vat_1_item_promo?: number | null
          vat_1_refund?: number | null
          vat_1_sales?: number | null
          vat_2_item_promo?: number | null
          vat_2_refund?: number | null
          vat_2_sales?: number | null
          vat_3_item_promo?: number | null
          vat_3_refund?: number | null
          vat_3_sales?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          bag_fee: number | null
          courier_invoice_url: string | null
          created_at: string
          currency: string | null
          customer_invoice_url: string | null
          data_source: string | null
          delivery_cost_excl_vat: number | null
          delivery_cost_incl_vat: number | null
          delivery_fee: number | null
          delivery_fee_gain: number | null
          delivery_promo_excl_vat: number | null
          delivery_promo_incl_vat: number | null
          dispute_status: string | null
          eco_contribution_refund: number | null
          extra_columns: Json | null
          fulfillment_type: string | null
          gross_amount: number | null
          id: string
          imported_from_report: boolean | null
          item_promo_excl_vat: number | null
          item_promo_incl_vat: number | null
          loyalty_id: string | null
          marketing_fee_adjustment: number | null
          meal_voucher_amount: number | null
          meal_voucher_provider: string | null
          merchant_delivery_fee_excl_vat: number | null
          merchant_delivery_fee_incl_vat: number | null
          net_amount: number | null
          net_payout: number | null
          offer_usage_fee: number | null
          order_channel: string | null
          order_datetime: string | null
          order_total_incl_vat: number | null
          other_payments_description: string | null
          other_payments_incl_vat: number | null
          packaging_fee: number | null
          payment_method: string | null
          payout_date: string | null
          payout_reference_id: string | null
          price_adjustment_excl_vat: number | null
          price_adjustment_incl_vat: number | null
          promotion_discount: number | null
          promotion_id: string | null
          raw_payload: Json | null
          refund_contested_excl_vat: number | null
          refund_contested_incl_vat: number | null
          refund_excl_vat: number | null
          refund_incl_vat: number | null
          report_import_date: string | null
          restaurant_id: string
          sales_excl_vat: number | null
          sales_incl_vat: number | null
          service_fee: number | null
          status: string | null
          tax_amount: number | null
          tip_amount: number | null
          uber_fee_after_promo_excl_vat: number | null
          uber_fee_after_promo_incl_vat: number | null
          uber_fee_before_promo_excl_vat: number | null
          uber_fee_promo_excl_vat: number | null
          uber_flow_id: string
          uber_invoice_url: string | null
          uber_one_status: string | null
          uber_order_id: string
          vat_1_item_promo: number | null
          vat_1_merchant_delivery: number | null
          vat_1_refund: number | null
          vat_1_sales: number | null
          vat_2_item_promo: number | null
          vat_2_merchant_delivery: number | null
          vat_2_refund: number | null
          vat_2_sales: number | null
          vat_3_item_promo: number | null
          vat_3_merchant_delivery: number | null
          vat_3_refund: number | null
          vat_3_sales: number | null
          vat_adjustment: number | null
          vat_delivery_cost: number | null
          vat_delivery_promo: number | null
          vat_offer_usage_fee: number | null
          vat_packaging_fee: number | null
          vat_price_adjustment: number | null
          vat_uber_fee: number | null
        }
        ComputedFields: never
        Insert: {
          bag_fee?: number | null
          courier_invoice_url?: string | null
          created_at?: string
          currency?: string | null
          customer_invoice_url?: string | null
          data_source?: string | null
          delivery_cost_excl_vat?: number | null
          delivery_cost_incl_vat?: number | null
          delivery_fee?: number | null
          delivery_fee_gain?: number | null
          delivery_promo_excl_vat?: number | null
          delivery_promo_incl_vat?: number | null
          dispute_status?: string | null
          eco_contribution_refund?: number | null
          extra_columns?: Json | null
          fulfillment_type?: string | null
          gross_amount?: number | null
          id?: string
          imported_from_report?: boolean | null
          item_promo_excl_vat?: number | null
          item_promo_incl_vat?: number | null
          loyalty_id?: string | null
          marketing_fee_adjustment?: number | null
          meal_voucher_amount?: number | null
          meal_voucher_provider?: string | null
          merchant_delivery_fee_excl_vat?: number | null
          merchant_delivery_fee_incl_vat?: number | null
          net_amount?: number | null
          net_payout?: number | null
          offer_usage_fee?: number | null
          order_channel?: string | null
          order_datetime?: string | null
          order_total_incl_vat?: number | null
          other_payments_description?: string | null
          other_payments_incl_vat?: number | null
          packaging_fee?: number | null
          payment_method?: string | null
          payout_date?: string | null
          payout_reference_id?: string | null
          price_adjustment_excl_vat?: number | null
          price_adjustment_incl_vat?: number | null
          promotion_discount?: number | null
          promotion_id?: string | null
          raw_payload?: Json | null
          refund_contested_excl_vat?: number | null
          refund_contested_incl_vat?: number | null
          refund_excl_vat?: number | null
          refund_incl_vat?: number | null
          report_import_date?: string | null
          restaurant_id: string
          sales_excl_vat?: number | null
          sales_incl_vat?: number | null
          service_fee?: number | null
          status?: string | null
          tax_amount?: number | null
          tip_amount?: number | null
          uber_fee_after_promo_excl_vat?: number | null
          uber_fee_after_promo_incl_vat?: number | null
          uber_fee_before_promo_excl_vat?: number | null
          uber_fee_promo_excl_vat?: number | null
          uber_flow_id?: string
          uber_invoice_url?: string | null
          uber_one_status?: string | null
          uber_order_id: string
          vat_1_item_promo?: number | null
          vat_1_merchant_delivery?: number | null
          vat_1_refund?: number | null
          vat_1_sales?: number | null
          vat_2_item_promo?: number | null
          vat_2_merchant_delivery?: number | null
          vat_2_refund?: number | null
          vat_2_sales?: number | null
          vat_3_item_promo?: number | null
          vat_3_merchant_delivery?: number | null
          vat_3_refund?: number | null
          vat_3_sales?: number | null
          vat_adjustment?: number | null
          vat_delivery_cost?: number | null
          vat_delivery_promo?: number | null
          vat_offer_usage_fee?: number | null
          vat_packaging_fee?: number | null
          vat_price_adjustment?: number | null
          vat_uber_fee?: number | null
        }
        Update: {
          bag_fee?: number | null
          courier_invoice_url?: string | null
          created_at?: string
          currency?: string | null
          customer_invoice_url?: string | null
          data_source?: string | null
          delivery_cost_excl_vat?: number | null
          delivery_cost_incl_vat?: number | null
          delivery_fee?: number | null
          delivery_fee_gain?: number | null
          delivery_promo_excl_vat?: number | null
          delivery_promo_incl_vat?: number | null
          dispute_status?: string | null
          eco_contribution_refund?: number | null
          extra_columns?: Json | null
          fulfillment_type?: string | null
          gross_amount?: number | null
          id?: string
          imported_from_report?: boolean | null
          item_promo_excl_vat?: number | null
          item_promo_incl_vat?: number | null
          loyalty_id?: string | null
          marketing_fee_adjustment?: number | null
          meal_voucher_amount?: number | null
          meal_voucher_provider?: string | null
          merchant_delivery_fee_excl_vat?: number | null
          merchant_delivery_fee_incl_vat?: number | null
          net_amount?: number | null
          net_payout?: number | null
          offer_usage_fee?: number | null
          order_channel?: string | null
          order_datetime?: string | null
          order_total_incl_vat?: number | null
          other_payments_description?: string | null
          other_payments_incl_vat?: number | null
          packaging_fee?: number | null
          payment_method?: string | null
          payout_date?: string | null
          payout_reference_id?: string | null
          price_adjustment_excl_vat?: number | null
          price_adjustment_incl_vat?: number | null
          promotion_discount?: number | null
          promotion_id?: string | null
          raw_payload?: Json | null
          refund_contested_excl_vat?: number | null
          refund_contested_incl_vat?: number | null
          refund_excl_vat?: number | null
          refund_incl_vat?: number | null
          report_import_date?: string | null
          restaurant_id?: string
          sales_excl_vat?: number | null
          sales_incl_vat?: number | null
          service_fee?: number | null
          status?: string | null
          tax_amount?: number | null
          tip_amount?: number | null
          uber_fee_after_promo_excl_vat?: number | null
          uber_fee_after_promo_incl_vat?: number | null
          uber_fee_before_promo_excl_vat?: number | null
          uber_fee_promo_excl_vat?: number | null
          uber_flow_id?: string
          uber_invoice_url?: string | null
          uber_one_status?: string | null
          uber_order_id?: string
          vat_1_item_promo?: number | null
          vat_1_merchant_delivery?: number | null
          vat_1_refund?: number | null
          vat_1_sales?: number | null
          vat_2_item_promo?: number | null
          vat_2_merchant_delivery?: number | null
          vat_2_refund?: number | null
          vat_2_sales?: number | null
          vat_3_item_promo?: number | null
          vat_3_merchant_delivery?: number | null
          vat_3_refund?: number | null
          vat_3_sales?: number | null
          vat_adjustment?: number | null
          vat_delivery_cost?: number | null
          vat_delivery_promo?: number | null
          vat_offer_usage_fee?: number | null
          vat_packaging_fee?: number | null
          vat_price_adjustment?: number | null
          vat_uber_fee?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      orders_daily_summary: {
        Row: {
          day: string
          item_promo_incl_vat_abs: number
          meal_voucher: number
          net_payout: number
          order_count: number
          refreshed_at: string
          restaurant_id: string
          rev_net_ht: number
          rev_net_ttc: number
          sales_incl_vat: number
          sales_incl_vat_pos: number
        }
        ComputedFields: never
        Insert: {
          day: string
          item_promo_incl_vat_abs?: number
          meal_voucher?: number
          net_payout?: number
          order_count?: number
          refreshed_at?: string
          restaurant_id: string
          rev_net_ht?: number
          rev_net_ttc?: number
          sales_incl_vat?: number
          sales_incl_vat_pos?: number
        }
        Update: {
          day?: string
          item_promo_incl_vat_abs?: number
          meal_voucher?: number
          net_payout?: number
          order_count?: number
          refreshed_at?: string
          restaurant_id?: string
          rev_net_ht?: number
          rev_net_ttc?: number
          sales_incl_vat?: number
          sales_incl_vat_pos?: number
        }
        Relationships: []
      }
      orders_daily_summary_state: {
        Row: {
          backfill_cursor: string
          backfill_done: boolean
          ht_backfill_cursor: string
          ht_backfill_done: boolean
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          backfill_cursor?: string
          backfill_done?: boolean
          ht_backfill_cursor?: string
          ht_backfill_done?: boolean
          id?: number
          updated_at?: string
        }
        Update: {
          backfill_cursor?: string
          backfill_done?: boolean
          ht_backfill_cursor?: string
          ht_backfill_done?: boolean
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      orders_source_daily_summary: {
        Row: {
          data_source: string
          day: string
          order_count: number
          refreshed_at: string
          restaurant_id: string
          revenue: number
        }
        ComputedFields: never
        Insert: {
          data_source: string
          day: string
          order_count?: number
          refreshed_at?: string
          restaurant_id: string
          revenue?: number
        }
        Update: {
          data_source?: string
          day?: string
          order_count?: number
          refreshed_at?: string
          restaurant_id?: string
          revenue?: number
        }
        Relationships: []
      }
      payout_adjustment_backfill_requests: {
        Row: {
          already_present_lines: number
          attempts: number
          chain_id: string
          completed_at: string | null
          created_at: string
          end_date: string
          error: string | null
          id: string
          inserted_lines: number
          received_at: string | null
          refusal_status: number | null
          requested_at: string | null
          restaurant_id: string
          sections: Json | null
          source_rows: Json | null
          start_date: string
          status: string
          uber_store_id: string
          workflow_id: string | null
        }
        ComputedFields: never
        Insert: {
          already_present_lines?: number
          attempts?: number
          chain_id: string
          completed_at?: string | null
          created_at?: string
          end_date: string
          error?: string | null
          id?: string
          inserted_lines?: number
          received_at?: string | null
          refusal_status?: number | null
          requested_at?: string | null
          restaurant_id: string
          sections?: Json | null
          source_rows?: Json | null
          start_date: string
          status?: string
          uber_store_id: string
          workflow_id?: string | null
        }
        Update: {
          already_present_lines?: number
          attempts?: number
          chain_id?: string
          completed_at?: string | null
          created_at?: string
          end_date?: string
          error?: string | null
          id?: string
          inserted_lines?: number
          received_at?: string | null
          refusal_status?: number | null
          requested_at?: string | null
          restaurant_id?: string
          sections?: Json | null
          source_rows?: Json | null
          start_date?: string
          status?: string
          uber_store_id?: string
          workflow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payout_adjustment_backfill_requests_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_adjustment_backfill_state: {
        Row: {
          consecutive_refusals: number
          finished_at: string | null
          id: boolean
          lease_token: string | null
          lease_until: string | null
          next_dispatch_at: string | null
          pause_reason: string | null
          rate_limit_streak: number
          schedule_job_id: number | null
          started_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          consecutive_refusals?: number
          finished_at?: string | null
          id?: boolean
          lease_token?: string | null
          lease_until?: string | null
          next_dispatch_at?: string | null
          pause_reason?: string | null
          rate_limit_streak?: number
          schedule_job_id?: number | null
          started_at?: string | null
          status?: string
        }
        Update: {
          consecutive_refusals?: number
          finished_at?: string | null
          id?: boolean
          lease_token?: string | null
          lease_until?: string | null
          next_dispatch_at?: string | null
          pause_reason?: string | null
          rate_limit_streak?: number
          schedule_job_id?: number | null
          started_at?: string | null
          status?: string
        }
        Relationships: []
      }
      payout_adjustment_legacy_archive: {
        Row: {
          archived_at: string
          original_id: string
          original_row: NonNullable<Json>
          replacement_report_hash: string
          restaurant_id: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          original_id: string
          original_row: NonNullable<Json>
          replacement_report_hash: string
          restaurant_id?: string | null
        }
        Update: {
          archived_at?: string
          original_id?: string
          original_row?: NonNullable<Json>
          replacement_report_hash?: string
          restaurant_id?: string | null
        }
        Relationships: []
      }
      payout_adjustment_lines: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string | null
          id: string
          order_date_key: string | null
          payout_date: string | null
          payout_reference_id: string
          raw_columns: NonNullable<Json>
          restaurant_id: string
          restaurant_name: string | null
          source_duplicate_of: string | null
          source_line_key: string
          source_record_index: number | null
          source_report_hash: string
          uber_store_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          description?: string | null
          id?: string
          order_date_key?: string | null
          payout_date?: string | null
          payout_reference_id: string
          raw_columns?: NonNullable<Json>
          restaurant_id: string
          restaurant_name?: string | null
          source_duplicate_of?: string | null
          source_line_key: string
          source_record_index?: number | null
          source_report_hash: string
          uber_store_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          order_date_key?: string | null
          payout_date?: string | null
          payout_reference_id?: string
          raw_columns?: NonNullable<Json>
          restaurant_id?: string
          restaurant_name?: string | null
          source_duplicate_of?: string | null
          source_line_key?: string
          source_record_index?: number | null
          source_report_hash?: string
          uber_store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payout_adjustment_lines_source_duplicate_of_fkey"
            columns: ["source_duplicate_of"]
            isOneToOne: false
            referencedRelation: "payout_adjustment_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_adjustments: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string | null
          id: string
          payout_date: string | null
          payout_reference_id: string
          raw_columns: Json | null
          restaurant_id: string | null
          restaurant_name: string | null
          source_line_key: string | null
          source_record_index: number | null
          source_report_hash: string | null
          superseded_at: string | null
          transition_status: string
          uber_store_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          payout_date?: string | null
          payout_reference_id: string
          raw_columns?: Json | null
          restaurant_id?: string | null
          restaurant_name?: string | null
          source_line_key?: string | null
          source_record_index?: number | null
          source_report_hash?: string | null
          superseded_at?: string | null
          transition_status?: string
          uber_store_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          payout_date?: string | null
          payout_reference_id?: string
          raw_columns?: Json | null
          restaurant_id?: string | null
          restaurant_name?: string | null
          source_line_key?: string | null
          source_record_index?: number | null
          source_report_hash?: string | null
          superseded_at?: string | null
          transition_status?: string
          uber_store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payout_adjustments_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_adjustments_snapshot_aug29: {
        Row: {
          amount: number | null
          category: string | null
          created_at: string
          description: string | null
          id: string
          payout_date: string | null
          payout_reference_id: string | null
          restaurant_id: string | null
          restaurant_name: string | null
          source_id: string | null
          uber_store_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          payout_date?: string | null
          payout_reference_id?: string | null
          restaurant_id?: string | null
          restaurant_name?: string | null
          source_id?: string | null
          uber_store_id?: string | null
        }
        Update: {
          amount?: number | null
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          payout_date?: string | null
          payout_reference_id?: string | null
          restaurant_id?: string | null
          restaurant_name?: string | null
          source_id?: string | null
          uber_store_id?: string | null
        }
        Relationships: []
      }
      payout_line_reclassifications: {
        Row: {
          id: number
          line_id: string
          new_category: string
          old_category: string
          reclassified_at: string
          rule: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          line_id: string
          new_category: string
          old_category: string
          reclassified_at?: string
          rule: string
        }
        Update: {
          id?: number
          line_id?: string
          new_category?: string
          old_category?: string
          reclassified_at?: string
          rule?: string
        }
        Relationships: [
          {
            foreignKeyName: "payout_line_reclassifications_line_id_fkey"
            columns: ["line_id"]
            isOneToOne: false
            referencedRelation: "payout_adjustment_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_pilot_reports: {
        Row: {
          completed_at: string | null
          created_at: string
          end_date: string
          id: string
          refusal_status: number | null
          restaurant_id: string
          sections: Json | null
          start_date: string
          status: string
          uber_store_id: string
          workflow_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          end_date: string
          id?: string
          refusal_status?: number | null
          restaurant_id: string
          sections?: Json | null
          start_date: string
          status?: string
          uber_store_id: string
          workflow_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          end_date?: string
          id?: string
          refusal_status?: number | null
          restaurant_id?: string
          sections?: Json | null
          start_date?: string
          status?: string
          uber_store_id?: string
          workflow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payout_pilot_reports_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_source_transitions: {
        Row: {
          evidence: string
          payout_reference_id: string
          restaurant_id: string
          switched_at: string
        }
        ComputedFields: never
        Insert: {
          evidence: string
          payout_reference_id: string
          restaurant_id: string
          switched_at?: string
        }
        Update: {
          evidence?: string
          payout_reference_id?: string
          restaurant_id?: string
          switched_at?: string
        }
        Relationships: []
      }
      payouts: {
        Row: {
          bag_fee: number | null
          created_at: string
          currency: string | null
          delivery_cost_excl_vat: number | null
          delivery_cost_incl_vat: number | null
          delivery_fee_gain: number | null
          delivery_promo_excl_vat: number | null
          delivery_promo_incl_vat: number | null
          eco_contribution_charge: number | null
          eco_contribution_refund: number | null
          id: string
          item_promo_excl_vat: number | null
          item_promo_incl_vat: number | null
          marketing_fee_adjustment: number | null
          meal_voucher_amount: number | null
          merchant_delivery_fee_excl_vat: number | null
          merchant_delivery_fee_incl_vat: number | null
          net_payout: number | null
          offer_usage_fee: number | null
          order_count: number | null
          order_total_incl_vat: number | null
          other_payments_count: number | null
          other_payments_incl_vat: number | null
          packaging_fee: number | null
          payout_date: string
          payout_reference_id: string
          price_adjustment_excl_vat: number | null
          price_adjustment_incl_vat: number | null
          refund_excl_vat: number | null
          refund_incl_vat: number | null
          restaurant_id: string
          sales_excl_vat: number | null
          sales_incl_vat: number | null
          tips: number | null
          uber_fee_after_promo_excl_vat: number | null
          uber_fee_after_promo_incl_vat: number | null
          uber_fee_before_promo_excl_vat: number | null
          uber_fee_promo_excl_vat: number | null
          uber_store_id: string | null
          vat_1_item_promo: number | null
          vat_1_merchant_delivery: number | null
          vat_1_sales: number | null
          vat_2_item_promo: number | null
          vat_2_merchant_delivery: number | null
          vat_2_sales: number | null
          vat_3_item_promo: number | null
          vat_3_merchant_delivery: number | null
          vat_3_sales: number | null
          vat_adjustment: number | null
          vat_delivery_cost: number | null
          vat_delivery_promo: number | null
          vat_offer_usage_fee: number | null
          vat_packaging_fee: number | null
          vat_price_adjustment: number | null
          vat_refund: number | null
          vat_uber_fee: number | null
        }
        ComputedFields: never
        Insert: {
          bag_fee?: number | null
          created_at?: string
          currency?: string | null
          delivery_cost_excl_vat?: number | null
          delivery_cost_incl_vat?: number | null
          delivery_fee_gain?: number | null
          delivery_promo_excl_vat?: number | null
          delivery_promo_incl_vat?: number | null
          eco_contribution_charge?: number | null
          eco_contribution_refund?: number | null
          id?: string
          item_promo_excl_vat?: number | null
          item_promo_incl_vat?: number | null
          marketing_fee_adjustment?: number | null
          meal_voucher_amount?: number | null
          merchant_delivery_fee_excl_vat?: number | null
          merchant_delivery_fee_incl_vat?: number | null
          net_payout?: number | null
          offer_usage_fee?: number | null
          order_count?: number | null
          order_total_incl_vat?: number | null
          other_payments_count?: number | null
          other_payments_incl_vat?: number | null
          packaging_fee?: number | null
          payout_date: string
          payout_reference_id: string
          price_adjustment_excl_vat?: number | null
          price_adjustment_incl_vat?: number | null
          refund_excl_vat?: number | null
          refund_incl_vat?: number | null
          restaurant_id: string
          sales_excl_vat?: number | null
          sales_incl_vat?: number | null
          tips?: number | null
          uber_fee_after_promo_excl_vat?: number | null
          uber_fee_after_promo_incl_vat?: number | null
          uber_fee_before_promo_excl_vat?: number | null
          uber_fee_promo_excl_vat?: number | null
          uber_store_id?: string | null
          vat_1_item_promo?: number | null
          vat_1_merchant_delivery?: number | null
          vat_1_sales?: number | null
          vat_2_item_promo?: number | null
          vat_2_merchant_delivery?: number | null
          vat_2_sales?: number | null
          vat_3_item_promo?: number | null
          vat_3_merchant_delivery?: number | null
          vat_3_sales?: number | null
          vat_adjustment?: number | null
          vat_delivery_cost?: number | null
          vat_delivery_promo?: number | null
          vat_offer_usage_fee?: number | null
          vat_packaging_fee?: number | null
          vat_price_adjustment?: number | null
          vat_refund?: number | null
          vat_uber_fee?: number | null
        }
        Update: {
          bag_fee?: number | null
          created_at?: string
          currency?: string | null
          delivery_cost_excl_vat?: number | null
          delivery_cost_incl_vat?: number | null
          delivery_fee_gain?: number | null
          delivery_promo_excl_vat?: number | null
          delivery_promo_incl_vat?: number | null
          eco_contribution_charge?: number | null
          eco_contribution_refund?: number | null
          id?: string
          item_promo_excl_vat?: number | null
          item_promo_incl_vat?: number | null
          marketing_fee_adjustment?: number | null
          meal_voucher_amount?: number | null
          merchant_delivery_fee_excl_vat?: number | null
          merchant_delivery_fee_incl_vat?: number | null
          net_payout?: number | null
          offer_usage_fee?: number | null
          order_count?: number | null
          order_total_incl_vat?: number | null
          other_payments_count?: number | null
          other_payments_incl_vat?: number | null
          packaging_fee?: number | null
          payout_date?: string
          payout_reference_id?: string
          price_adjustment_excl_vat?: number | null
          price_adjustment_incl_vat?: number | null
          refund_excl_vat?: number | null
          refund_incl_vat?: number | null
          restaurant_id?: string
          sales_excl_vat?: number | null
          sales_incl_vat?: number | null
          tips?: number | null
          uber_fee_after_promo_excl_vat?: number | null
          uber_fee_after_promo_incl_vat?: number | null
          uber_fee_before_promo_excl_vat?: number | null
          uber_fee_promo_excl_vat?: number | null
          uber_store_id?: string | null
          vat_1_item_promo?: number | null
          vat_1_merchant_delivery?: number | null
          vat_1_sales?: number | null
          vat_2_item_promo?: number | null
          vat_2_merchant_delivery?: number | null
          vat_2_sales?: number | null
          vat_3_item_promo?: number | null
          vat_3_merchant_delivery?: number | null
          vat_3_sales?: number | null
          vat_adjustment?: number | null
          vat_delivery_cost?: number | null
          vat_delivery_promo?: number | null
          vat_offer_usage_fee?: number | null
          vat_packaging_fee?: number | null
          vat_price_adjustment?: number | null
          vat_refund?: number | null
          vat_uber_fee?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "payouts_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_connectors: {
        Row: {
          auth_type: string
          created_at: string
          description: string | null
          display_order: number
          id: string
          logo_url: string | null
          name: string
          required_fields: NonNullable<Json>
          status: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          auth_type?: string
          created_at?: string
          description?: string | null
          display_order?: number
          id: string
          logo_url?: string | null
          name: string
          required_fields?: NonNullable<Json>
          status?: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          auth_type?: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          logo_url?: string | null
          name?: string
          required_fields?: NonNullable<Json>
          status?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      price_history: {
        Row: {
          changed_at: string
          field_name: string
          id: string
          menu_item_id: string
          new_value: number | null
          notes: string | null
          old_value: number | null
          restaurant_action_id: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          field_name: string
          id?: string
          menu_item_id: string
          new_value?: number | null
          notes?: string | null
          old_value?: number | null
          restaurant_action_id?: string | null
        }
        Update: {
          changed_at?: string
          field_name?: string
          id?: string
          menu_item_id?: string
          new_value?: number | null
          notes?: string | null
          old_value?: number | null
          restaurant_action_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "price_history_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_history_restaurant_action_id_fkey"
            columns: ["restaurant_action_id"]
            isOneToOne: false
            referencedRelation: "restaurant_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      product_issues_ranking: {
        Row: {
          created_at: string
          date_range_end: string | null
          date_range_start: string | null
          has_missing_customization: boolean | null
          id: string
          issues_delta_percent: number | null
          item_title: string
          major_issue_type: string | null
          restaurant_id: string
          score: number
          volume: number
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_range_end?: string | null
          date_range_start?: string | null
          has_missing_customization?: boolean | null
          id?: string
          issues_delta_percent?: number | null
          item_title: string
          major_issue_type?: string | null
          restaurant_id: string
          score?: number
          volume?: number
          year: number
        }
        Update: {
          created_at?: string
          date_range_end?: string | null
          date_range_start?: string | null
          has_missing_customization?: boolean | null
          id?: string
          issues_delta_percent?: number | null
          item_title?: string
          major_issue_type?: string | null
          restaurant_id?: string
          score?: number
          volume?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_issues_ranking_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      promotions: {
        Row: {
          created_at: string
          end_at: string | null
          id: string
          raw_payload: Json | null
          restaurant_id: string
          start_at: string | null
          title: string
          type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_at?: string | null
          id?: string
          raw_payload?: Json | null
          restaurant_id: string
          start_at?: string | null
          title: string
          type?: string | null
        }
        Update: {
          created_at?: string
          end_at?: string | null
          id?: string
          raw_payload?: Json | null
          restaurant_id?: string
          start_at?: string | null
          title?: string
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promotions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      refund_daily_cache: {
        Row: {
          computed_at: string
          date: string
          refunded_orders: number
          restaurant_id: string
          total_orders: number
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          date: string
          refunded_orders?: number
          restaurant_id: string
          total_orders?: number
        }
        Update: {
          computed_at?: string
          date?: string
          refunded_orders?: number
          restaurant_id?: string
          total_orders?: number
        }
        Relationships: []
      }
      rep_check_snapshots: {
        Row: {
          chain_id: string | null
          checked_at: string
          created_at: string
          id: string
          inscrit_count: number
          non_trouve_count: number
          restaurant_count: number
          results: NonNullable<Json>
          sans_siret_count: number
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          checked_at?: string
          created_at?: string
          id?: string
          inscrit_count?: number
          non_trouve_count?: number
          restaurant_count?: number
          results?: NonNullable<Json>
          sans_siret_count?: number
        }
        Update: {
          chain_id?: string | null
          checked_at?: string
          created_at?: string
          id?: string
          inscrit_count?: number
          non_trouve_count?: number
          restaurant_count?: number
          results?: NonNullable<Json>
          sans_siret_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "rep_check_snapshots_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      report_templates: {
        Row: {
          created_at: string
          data_blocks: NonNullable<Json>
          description: string | null
          icon: string | null
          id: string
          intro_template: string | null
          is_default: boolean | null
          is_scheduled: boolean | null
          last_sent_at: string | null
          name: string
          objectives: Json | null
          outro_template: string | null
          requires_validation: boolean | null
          schedule_day: number | null
          schedule_day_of_month: number | null
          schedule_frequency: string | null
          schedule_time: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_blocks?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          intro_template?: string | null
          is_default?: boolean | null
          is_scheduled?: boolean | null
          last_sent_at?: string | null
          name: string
          objectives?: Json | null
          outro_template?: string | null
          requires_validation?: boolean | null
          schedule_day?: number | null
          schedule_day_of_month?: number | null
          schedule_frequency?: string | null
          schedule_time?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_blocks?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          intro_template?: string | null
          is_default?: boolean | null
          is_scheduled?: boolean | null
          last_sent_at?: string | null
          name?: string
          objectives?: Json | null
          outro_template?: string | null
          requires_validation?: boolean | null
          schedule_day?: number | null
          schedule_day_of_month?: number | null
          schedule_frequency?: string | null
          schedule_time?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          completed_at: string | null
          created_at: string
          end_date: string
          end_time_ms: number | null
          error_message: string | null
          id: string
          job_id: string | null
          report_type: string
          restaurant_id: string
          sections: Json | null
          start_date: string
          start_time_ms: number | null
          status: string
          workflow_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          end_date: string
          end_time_ms?: number | null
          error_message?: string | null
          id?: string
          job_id?: string | null
          report_type: string
          restaurant_id: string
          sections?: Json | null
          start_date: string
          start_time_ms?: number | null
          status?: string
          workflow_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          end_date?: string
          end_time_ms?: number | null
          error_message?: string | null
          id?: string
          job_id?: string | null
          report_type?: string
          restaurant_id?: string
          sections?: Json | null
          start_date?: string
          start_time_ms?: number | null
          status?: string
          workflow_id?: string | null
        }
        Relationships: []
      }
      restaurant_actions: {
        Row: {
          action_type: string
          category: string
          change_context: Json | null
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          impact_unit: string | null
          impact_value: number | null
          platform: string | null
          restaurant_id: string | null
          restaurant_ids: string[] | null
          start_date: string
          target_item_ids: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          category: string
          change_context?: Json | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          impact_unit?: string | null
          impact_value?: number | null
          platform?: string | null
          restaurant_id?: string | null
          restaurant_ids?: string[] | null
          start_date: string
          target_item_ids?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          action_type?: string
          category?: string
          change_context?: Json | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          impact_unit?: string | null
          impact_value?: number | null
          platform?: string | null
          restaurant_id?: string | null
          restaurant_ids?: string[] | null
          start_date?: string
          target_item_ids?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_actions_category_fkey"
            columns: ["category"]
            isOneToOne: false
            referencedRelation: "action_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "restaurant_actions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_backfill_notes: {
        Row: {
          created_at: string
          created_by: string | null
          flagged_period_end: string | null
          flagged_period_start: string | null
          id: string
          note: string
          report_type: string
          restaurant_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          flagged_period_end?: string | null
          flagged_period_start?: string | null
          id?: string
          note?: string
          report_type?: string
          restaurant_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          flagged_period_end?: string | null
          flagged_period_start?: string | null
          id?: string
          note?: string
          report_type?: string
          restaurant_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      restaurant_deliveroo_ids: {
        Row: {
          created_at: string
          deliveroo_store_name: string
          id: string
          is_primary: boolean | null
          label: string | null
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deliveroo_store_name: string
          id?: string
          is_primary?: boolean | null
          label?: string | null
          restaurant_id: string
        }
        Update: {
          created_at?: string
          deliveroo_store_name?: string
          id?: string
          is_primary?: boolean | null
          label?: string | null
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_deliveroo_ids_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_delivery_grid: {
        Row: {
          created_at: string
          effective_from: string
          effective_to: string | null
          grid_type: string
          id: string
          notes: string | null
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          effective_from: string
          effective_to?: string | null
          grid_type: string
          id?: string
          notes?: string | null
          restaurant_id: string
        }
        Update: {
          created_at?: string
          effective_from?: string
          effective_to?: string | null
          grid_type?: string
          id?: string
          notes?: string | null
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_delivery_grid_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_documents: {
        Row: {
          created_at: string
          document_type: string
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string
          id: string
          notes: string | null
          restaurant_id: string
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type?: string
          file_name: string
          file_path: string
          file_size?: number | null
          file_type: string
          id?: string
          notes?: string | null
          restaurant_id: string
          uploaded_at?: string
        }
        Update: {
          created_at?: string
          document_type?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string
          id?: string
          notes?: string | null
          restaurant_id?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_documents_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_menu_prices: {
        Row: {
          created_at: string
          description_override: string | null
          id: string
          is_available: boolean
          menu_item_id: string
          price_deliveroo: number | null
          price_uber: number | null
          restaurant_id: string
          tva_deliveroo: number | null
          tva_uber: number | null
          updated_at: string
          validated: boolean | null
          validated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_override?: string | null
          id?: string
          is_available?: boolean
          menu_item_id: string
          price_deliveroo?: number | null
          price_uber?: number | null
          restaurant_id: string
          tva_deliveroo?: number | null
          tva_uber?: number | null
          updated_at?: string
          validated?: boolean | null
          validated_at?: string | null
        }
        Update: {
          created_at?: string
          description_override?: string | null
          id?: string
          is_available?: boolean
          menu_item_id?: string
          price_deliveroo?: number | null
          price_uber?: number | null
          restaurant_id?: string
          tva_deliveroo?: number | null
          tva_uber?: number | null
          updated_at?: string
          validated?: boolean | null
          validated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_menu_prices_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "restaurant_menu_prices_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_name_aliases: {
        Row: {
          alias_name: string
          created_at: string
          id: string
          normalized_name: string
          restaurant_id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          alias_name: string
          created_at?: string
          id?: string
          normalized_name: string
          restaurant_id: string
          source?: string | null
        }
        Update: {
          alias_name?: string
          created_at?: string
          id?: string
          normalized_name?: string
          restaurant_id?: string
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_name_aliases_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_opening_hours: {
        Row: {
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          is_overnight: boolean | null
          platform: string
          restaurant_id: string
          start_time: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          is_overnight?: boolean | null
          platform?: string
          restaurant_id: string
          start_time: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          is_overnight?: boolean | null
          platform?: string
          restaurant_id?: string
          start_time?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_opening_hours_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_price_version: {
        Row: {
          method: string | null
          restaurant_id: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          method?: string | null
          restaurant_id: string
          updated_at?: string
          version: string
        }
        Update: {
          method?: string | null
          restaurant_id?: string
          updated_at?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "chataigne_price_version_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: true
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_uber_ids: {
        Row: {
          created_at: string
          id: string
          is_primary: boolean | null
          label: string | null
          restaurant_id: string
          uber_store_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_primary?: boolean | null
          label?: string | null
          restaurant_id: string
          uber_store_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_primary?: boolean | null
          label?: string | null
          restaurant_id?: string
          uber_store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_uber_ids_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_uber_reassignment_audit: {
        Row: {
          after_values: NonNullable<Json>
          batch_id: string
          before_values: NonNullable<Json>
          chain_id: string
          id: string
          recorded_at: string
          source_row_id: string
          source_table: string
        }
        ComputedFields: never
        Insert: {
          after_values: NonNullable<Json>
          batch_id: string
          before_values: NonNullable<Json>
          chain_id: string
          id?: string
          recorded_at?: string
          source_row_id: string
          source_table: string
        }
        Update: {
          after_values?: NonNullable<Json>
          batch_id?: string
          before_values?: NonNullable<Json>
          chain_id?: string
          id?: string
          recorded_at?: string
          source_row_id?: string
          source_table?: string
        }
        Relationships: []
      }
      restaurant_visibility_grants: {
        Row: {
          created_at: string | null
          granted_by_user_id: string
          granted_to_user_id: string
          id: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          granted_by_user_id: string
          granted_to_user_id: string
          id?: string
          restaurant_id: string
        }
        Update: {
          created_at?: string | null
          granted_by_user_id?: string
          granted_to_user_id?: string
          id?: string
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_visibility_grants_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants: {
        Row: {
          account_manager_email: string | null
          account_manager_name: string | null
          account_manager_phone: string | null
          account_manager_title: string | null
          address: string | null
          cash_first_date: string | null
          cash_history_start: string | null
          cash_is_opening: boolean | null
          chain_id: string
          channel_dates_refreshed_at: string | null
          city: string | null
          coverage_radius_km: number | null
          created_at: string
          csv_verified: boolean | null
          deliveroo_account_manager_email: string | null
          deliveroo_account_manager_name: string | null
          deliveroo_account_manager_phone: string | null
          deliveroo_account_manager_title: string | null
          deliveroo_closing_date: string | null
          deliveroo_first_date: string | null
          deliveroo_history_start: string | null
          deliveroo_is_opening: boolean | null
          deliveroo_opening_date: string | null
          deliveroo_store_id: string | null
          denomination_sociale: string | null
          dirigeant_legal: string | null
          first_activity_date: string | null
          first_activity_source: string | null
          id: string
          is_active: boolean | null
          is_pinned: boolean | null
          is_succursale: boolean | null
          latitude: number | null
          longitude: number | null
          manager_first_name: string | null
          manager_last_name: string | null
          manager_telegram: string | null
          manager_whatsapp: string | null
          name: string
          phone: string | null
          postal_code: string | null
          restaurant_email: string | null
          restaurant_phone: string | null
          siren: string | null
          siret: string | null
          street: string | null
          tablet_email: string | null
          tablet_password: string | null
          uber_api_access_granted: boolean
          uber_auth_checked_at: string | null
          uber_auth_error: string | null
          uber_closing_date: string | null
          uber_commission_rate: number | null
          uber_first_date: string | null
          uber_history_start: string | null
          uber_is_opening: boolean | null
          uber_opening_date: string | null
          uber_pos_activated_at: string | null
          uber_store_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_manager_email?: string | null
          account_manager_name?: string | null
          account_manager_phone?: string | null
          account_manager_title?: string | null
          address?: string | null
          cash_first_date?: string | null
          cash_history_start?: string | null
          cash_is_opening?: boolean | null
          chain_id: string
          channel_dates_refreshed_at?: string | null
          city?: string | null
          coverage_radius_km?: number | null
          created_at?: string
          csv_verified?: boolean | null
          deliveroo_account_manager_email?: string | null
          deliveroo_account_manager_name?: string | null
          deliveroo_account_manager_phone?: string | null
          deliveroo_account_manager_title?: string | null
          deliveroo_closing_date?: string | null
          deliveroo_first_date?: string | null
          deliveroo_history_start?: string | null
          deliveroo_is_opening?: boolean | null
          deliveroo_opening_date?: string | null
          deliveroo_store_id?: string | null
          denomination_sociale?: string | null
          dirigeant_legal?: string | null
          first_activity_date?: string | null
          first_activity_source?: string | null
          id?: string
          is_active?: boolean | null
          is_pinned?: boolean | null
          is_succursale?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager_first_name?: string | null
          manager_last_name?: string | null
          manager_telegram?: string | null
          manager_whatsapp?: string | null
          name: string
          phone?: string | null
          postal_code?: string | null
          restaurant_email?: string | null
          restaurant_phone?: string | null
          siren?: string | null
          siret?: string | null
          street?: string | null
          tablet_email?: string | null
          tablet_password?: string | null
          uber_api_access_granted?: boolean
          uber_auth_checked_at?: string | null
          uber_auth_error?: string | null
          uber_closing_date?: string | null
          uber_commission_rate?: number | null
          uber_first_date?: string | null
          uber_history_start?: string | null
          uber_is_opening?: boolean | null
          uber_opening_date?: string | null
          uber_pos_activated_at?: string | null
          uber_store_id?: string | null
        }
        Update: {
          account_manager_email?: string | null
          account_manager_name?: string | null
          account_manager_phone?: string | null
          account_manager_title?: string | null
          address?: string | null
          cash_first_date?: string | null
          cash_history_start?: string | null
          cash_is_opening?: boolean | null
          chain_id?: string
          channel_dates_refreshed_at?: string | null
          city?: string | null
          coverage_radius_km?: number | null
          created_at?: string
          csv_verified?: boolean | null
          deliveroo_account_manager_email?: string | null
          deliveroo_account_manager_name?: string | null
          deliveroo_account_manager_phone?: string | null
          deliveroo_account_manager_title?: string | null
          deliveroo_closing_date?: string | null
          deliveroo_first_date?: string | null
          deliveroo_history_start?: string | null
          deliveroo_is_opening?: boolean | null
          deliveroo_opening_date?: string | null
          deliveroo_store_id?: string | null
          denomination_sociale?: string | null
          dirigeant_legal?: string | null
          first_activity_date?: string | null
          first_activity_source?: string | null
          id?: string
          is_active?: boolean | null
          is_pinned?: boolean | null
          is_succursale?: boolean | null
          latitude?: number | null
          longitude?: number | null
          manager_first_name?: string | null
          manager_last_name?: string | null
          manager_telegram?: string | null
          manager_whatsapp?: string | null
          name?: string
          phone?: string | null
          postal_code?: string | null
          restaurant_email?: string | null
          restaurant_phone?: string | null
          siren?: string | null
          siret?: string | null
          street?: string | null
          tablet_email?: string | null
          tablet_password?: string | null
          uber_api_access_granted?: boolean
          uber_auth_checked_at?: string | null
          uber_auth_error?: string | null
          uber_closing_date?: string | null
          uber_commission_rate?: number | null
          uber_first_date?: string | null
          uber_history_start?: string | null
          uber_is_opening?: boolean | null
          uber_opening_date?: string | null
          uber_pos_activated_at?: string | null
          uber_store_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurants_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants_first_activity_backup_20261120: {
        Row: {
          first_activity_date: string | null
          first_activity_source: string | null
          id: string | null
          saved_at: string | null
        }
        ComputedFields: never
        Insert: {
          first_activity_date?: string | null
          first_activity_source?: string | null
          id?: string | null
          saved_at?: string | null
        }
        Update: {
          first_activity_date?: string | null
          first_activity_source?: string | null
          id?: string | null
          saved_at?: string | null
        }
        Relationships: []
      }
      scheduled_messages: {
        Row: {
          channel: string | null
          created_at: string
          error_message: string | null
          failed_count: number | null
          id: string
          media_type: string | null
          media_url: string | null
          message: string
          recipients: NonNullable<Json>
          results: Json | null
          scheduled_at: string
          sent_at: string | null
          sent_count: number | null
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          created_at?: string
          error_message?: string | null
          failed_count?: number | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          message: string
          recipients: NonNullable<Json>
          results?: Json | null
          scheduled_at: string
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          subject?: string | null
        }
        Update: {
          channel?: string | null
          created_at?: string
          error_message?: string | null
          failed_count?: number | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          message?: string
          recipients?: NonNullable<Json>
          results?: Json | null
          scheduled_at?: string
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          subject?: string | null
        }
        Relationships: []
      }
      splash_backfill_jobs: {
        Row: {
          attempts: number
          chain_id: string
          completed_at: string | null
          connection_id: string
          created_at: string
          id: string
          last_error: string | null
          month: number
          restaurant_name: string | null
          restaurant_splash_id: number
          rows_upserted: number | null
          started_at: string | null
          status: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          chain_id: string
          completed_at?: string | null
          connection_id: string
          created_at?: string
          id?: string
          last_error?: string | null
          month: number
          restaurant_name?: string | null
          restaurant_splash_id: number
          rows_upserted?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          year: number
        }
        Update: {
          attempts?: number
          chain_id?: string
          completed_at?: string | null
          connection_id?: string
          created_at?: string
          id?: string
          last_error?: string | null
          month?: number
          restaurant_name?: string | null
          restaurant_splash_id?: number
          rows_upserted?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      splash_deleted_backfill_jobs: {
        Row: {
          attempts: number
          chain_id: string
          completed_at: string | null
          created_at: string
          id: string
          last_error: string | null
          locked_until: string | null
          month: number
          next_attempt_at: string
          orders_upserted: number
          page_cursor: number
          priority: number
          restaurant_id: string
          started_at: string | null
          station: string
          status: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          chain_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          locked_until?: string | null
          month: number
          next_attempt_at?: string
          orders_upserted?: number
          page_cursor?: number
          priority?: number
          restaurant_id: string
          started_at?: string | null
          station?: string
          status?: string
          updated_at?: string
          year: number
        }
        Update: {
          attempts?: number
          chain_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          locked_until?: string | null
          month?: number
          next_attempt_at?: string
          orders_upserted?: number
          page_cursor?: number
          priority?: number
          restaurant_id?: string
          started_at?: string | null
          station?: string
          status?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      splash_notification_stations: {
        Row: {
          chain_id: string
          client_id: string
          created_at: string
          restaurant_id: string
          station_credentials_id: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          client_id: string
          created_at?: string
          restaurant_id: string
          station_credentials_id: string
        }
        Update: {
          chain_id?: string
          client_id?: string
          created_at?: string
          restaurant_id?: string
          station_credentials_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "splash_notification_stations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_notification_stations_station_credentials_id_fkey"
            columns: ["station_credentials_id"]
            isOneToOne: false
            referencedRelation: "splash_restaurant_credentials"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_payment_label_map: {
        Row: {
          brand: string | null
          category: string
          created_at: string
          id: string
          raw_label: string
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          category?: string
          created_at?: string
          id?: string
          raw_label: string
        }
        Update: {
          brand?: string | null
          category?: string
          created_at?: string
          id?: string
          raw_label?: string
        }
        Relationships: []
      }
      splash_product_monthly: {
        Row: {
          chain_id: string
          created_at: string
          id: string
          month: string
          order_count: number
          product_id: string
          product_name: string
          quantity_total: number
          restaurant_id: string
          revenue_excl_vat: number
          revenue_incl_vat: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          id?: string
          month: string
          order_count?: number
          product_id: string
          product_name: string
          quantity_total?: number
          restaurant_id: string
          revenue_excl_vat?: number
          revenue_incl_vat?: number
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          id?: string
          month?: string
          order_count?: number
          product_id?: string
          product_name?: string
          quantity_total?: number
          restaurant_id?: string
          revenue_excl_vat?: number
          revenue_incl_vat?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "splash_product_monthly_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_restaurant_credentials: {
        Row: {
          chain_id: string
          client_id: string
          client_secret: string
          created_at: string
          id: string
          is_active: boolean
          last_error: string | null
          last_ok_at: string | null
          restaurant_id: string
          splash_name: string | null
          splash_restaurant_id: number | null
          station: string
          station_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          client_id: string
          client_secret: string
          created_at?: string
          id?: string
          is_active?: boolean
          last_error?: string | null
          last_ok_at?: string | null
          restaurant_id: string
          splash_name?: string | null
          splash_restaurant_id?: number | null
          station?: string
          station_type?: string | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          client_id?: string
          client_secret?: string
          created_at?: string
          id?: string
          is_active?: boolean
          last_error?: string | null
          last_ok_at?: string | null
          restaurant_id?: string
          splash_name?: string | null
          splash_restaurant_id?: number | null
          station?: string
          station_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "splash_restaurant_credentials_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_restaurant_credentials_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_stock_events: {
        Row: {
          id: string
          item_id: string
          item_kind: string | null
          raw: Json | null
          received_at: string
          splash_api_key: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          item_id: string
          item_kind?: string | null
          raw?: Json | null
          received_at?: string
          splash_api_key?: string | null
          status: string
        }
        Update: {
          id?: string
          item_id?: string
          item_kind?: string | null
          raw?: Json | null
          received_at?: string
          splash_api_key?: string | null
          status?: string
        }
        Relationships: []
      }
      splash_ticket_backfill_jobs: {
        Row: {
          attempts: number
          chain_id: string
          completed_at: string | null
          created_at: string
          id: string
          last_error: string | null
          lines_upserted: number
          locked_until: string | null
          month: number
          next_attempt_at: string
          page_cursor: number
          priority: number
          restaurant_id: string
          started_at: string | null
          station: string
          status: string
          tickets_upserted: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          chain_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lines_upserted?: number
          locked_until?: string | null
          month: number
          next_attempt_at?: string
          page_cursor?: number
          priority?: number
          restaurant_id: string
          started_at?: string | null
          station?: string
          status?: string
          tickets_upserted?: number
          updated_at?: string
          year: number
        }
        Update: {
          attempts?: number
          chain_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          lines_upserted?: number
          locked_until?: string | null
          month?: number
          next_attempt_at?: string
          page_cursor?: number
          priority?: number
          restaurant_id?: string
          started_at?: string | null
          station?: string
          status?: string
          tickets_upserted?: number
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "splash_ticket_backfill_jobs_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_ticket_backfill_jobs_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_ticket_lines: {
        Row: {
          category: string | null
          chain_id: string
          created_at: string
          depth: number
          id: string
          line_key: string
          product_name: string | null
          product_ref: string | null
          quantity: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price: number | null
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chain_id: string
          created_at?: string
          depth?: number
          id?: string
          line_key: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          total_price?: number | null
          unit_price?: number | null
        }
        Update: {
          category?: string | null
          chain_id?: string
          created_at?: string
          depth?: number
          id?: string
          line_key?: string
          product_name?: string | null
          product_ref?: string | null
          quantity?: number
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          total_price?: number | null
          unit_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "splash_ticket_lines_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_ticket_lines_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_ticket_lines_ticket_uuid_fkey"
            columns: ["ticket_uuid"]
            isOneToOne: false
            referencedRelation: "splash_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_ticket_payments: {
        Row: {
          amount: number | null
          brand: string | null
          category: string
          chain_id: string
          created_at: string
          id: string
          payment_key: string
          raw_label: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id: string
          created_at?: string
          id?: string
          payment_key: string
          raw_label?: string | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
        }
        Update: {
          amount?: number | null
          brand?: string | null
          category?: string
          chain_id?: string
          created_at?: string
          id?: string
          payment_key?: string
          raw_label?: string | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
        }
        Relationships: [
          {
            foreignKeyName: "splash_ticket_payments_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_ticket_payments_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_ticket_payments_ticket_uuid_fkey"
            columns: ["ticket_uuid"]
            isOneToOne: false
            referencedRelation: "splash_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_ticket_raw: {
        Row: {
          chain_id: string
          payload: Json | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          payload?: Json | null
          restaurant_id: string
          ticket_date: string
          ticket_uuid: string
          updated_at?: string
        }
        Update: {
          chain_id?: string
          payload?: Json | null
          restaurant_id?: string
          ticket_date?: string
          ticket_uuid?: string
          updated_at?: string
        }
        Relationships: []
      }
      splash_tickets: {
        Row: {
          chain_id: string
          created_at: string
          discount_amount: number | null
          id: string
          payment_brand: string | null
          payment_category: string | null
          payment_label_raw: string | null
          raw: Json | null
          raw_payload: Json | null
          restaurant_id: string
          revenue_center: string | null
          service_type: string | null
          splash_ticket_id: string
          station: string
          status: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount: number | null
          total_ht: number | null
          total_vat: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          raw?: Json | null
          raw_payload?: Json | null
          restaurant_id: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id: string
          station?: string
          status?: string | null
          ticket_date: string
          ticket_datetime: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          discount_amount?: number | null
          id?: string
          payment_brand?: string | null
          payment_category?: string | null
          payment_label_raw?: string | null
          raw?: Json | null
          raw_payload?: Json | null
          restaurant_id?: string
          revenue_center?: string | null
          service_type?: string | null
          splash_ticket_id?: string
          station?: string
          status?: string | null
          ticket_date?: string
          ticket_datetime?: string
          total_amount?: number | null
          total_ht?: number | null
          total_vat?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "splash_tickets_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_tickets_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      splash_webhook_events: {
        Row: {
          chain_id: string | null
          event_type: string
          id: string
          payload: NonNullable<Json>
          received_at: string
          restaurant_id: string | null
          splash_client_id: string | null
          station_credentials_id: string | null
          status: string
          webhook_id: string
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          event_type: string
          id?: string
          payload: NonNullable<Json>
          received_at?: string
          restaurant_id?: string | null
          splash_client_id?: string | null
          station_credentials_id?: string | null
          status?: string
          webhook_id: string
        }
        Update: {
          chain_id?: string | null
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          received_at?: string
          restaurant_id?: string | null
          splash_client_id?: string | null
          station_credentials_id?: string | null
          status?: string
          webhook_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "splash_webhook_events_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_webhook_events_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_webhook_events_station_credentials_id_fkey"
            columns: ["station_credentials_id"]
            isOneToOne: false
            referencedRelation: "splash_restaurant_credentials"
            referencedColumns: ["id"]
          },
        ]
      }
      splash360_daily_sales: {
        Row: {
          average_basket: number
          chain_id: string
          created_at: string
          date: string
          granularity: string
          id: string
          n1_order_count: number | null
          n1_revenue_ttc: number | null
          order_count: number
          platform: string
          restaurant_id: string | null
          restaurant_splash_id: number
          revenue_ht: number
          revenue_ttc: number
          updated_at: string
          vat_amount: number
        }
        ComputedFields: never
        Insert: {
          average_basket?: number
          chain_id: string
          created_at?: string
          date: string
          granularity: string
          id?: string
          n1_order_count?: number | null
          n1_revenue_ttc?: number | null
          order_count?: number
          platform: string
          restaurant_id?: string | null
          restaurant_splash_id: number
          revenue_ht?: number
          revenue_ttc?: number
          updated_at?: string
          vat_amount?: number
        }
        Update: {
          average_basket?: number
          chain_id?: string
          created_at?: string
          date?: string
          granularity?: string
          id?: string
          n1_order_count?: number | null
          n1_revenue_ttc?: number | null
          order_count?: number
          platform?: string
          restaurant_id?: string | null
          restaurant_splash_id?: number
          revenue_ht?: number
          revenue_ttc?: number
          updated_at?: string
          vat_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "splash360_daily_sales_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      splash360_restaurant_mapping: {
        Row: {
          chain_id: string | null
          is_not_applicable: boolean
          matched_at: string
          restaurant_id: string | null
          restaurant_splash_id: number
          splash_name: string | null
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          is_not_applicable?: boolean
          matched_at?: string
          restaurant_id?: string | null
          restaurant_splash_id: number
          splash_name?: string | null
        }
        Update: {
          chain_id?: string | null
          is_not_applicable?: boolean
          matched_at?: string
          restaurant_id?: string | null
          restaurant_splash_id?: number
          splash_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "splash360_restaurant_mapping_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      splash360_sync_runs: {
        Row: {
          connections_processed: number
          created_at: string
          details: Json | null
          duration_ms: number | null
          errors_count: number
          finished_at: string | null
          id: string
          rows_upserted: number
          status: string
          trigger_source: string
          triggered_at: string
        }
        ComputedFields: never
        Insert: {
          connections_processed?: number
          created_at?: string
          details?: Json | null
          duration_ms?: number | null
          errors_count?: number
          finished_at?: string | null
          id?: string
          rows_upserted?: number
          status?: string
          trigger_source?: string
          triggered_at?: string
        }
        Update: {
          connections_processed?: number
          created_at?: string
          details?: Json | null
          duration_ms?: number | null
          errors_count?: number
          finished_at?: string | null
          id?: string
          rows_upserted?: number
          status?: string
          trigger_source?: string
          triggered_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          activated_at: string | null
          created_at: string | null
          deactivated_at: string | null
          id: string
          monthly_price: number
          notes: string | null
          payer_user_id: string
          restaurant_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          created_at?: string | null
          deactivated_at?: string | null
          id?: string
          monthly_price?: number
          notes?: string | null
          payer_user_id: string
          restaurant_id: string
          status?: string
        }
        Update: {
          activated_at?: string | null
          created_at?: string | null
          deactivated_at?: string | null
          id?: string
          monthly_price?: number
          notes?: string | null
          payer_user_id?: string
          restaurant_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: true
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      success_scores: {
        Row: {
          avoidable_courier_wait: number | null
          created_at: string
          currency_code: string | null
          food_quality: number | null
          id: string
          incorrect_orders: number | null
          menu_details: number | null
          operational_excellence: number | null
          ratings: number | null
          restaurant_id: string
          sales_amount: number | null
          score_month: string
          score_tier: string
          sustainable_packaging: number | null
          unfulfilled_orders: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avoidable_courier_wait?: number | null
          created_at?: string
          currency_code?: string | null
          food_quality?: number | null
          id?: string
          incorrect_orders?: number | null
          menu_details?: number | null
          operational_excellence?: number | null
          ratings?: number | null
          restaurant_id: string
          sales_amount?: number | null
          score_month: string
          score_tier: string
          sustainable_packaging?: number | null
          unfulfilled_orders?: number | null
          updated_at?: string
        }
        Update: {
          avoidable_courier_wait?: number | null
          created_at?: string
          currency_code?: string | null
          food_quality?: number | null
          id?: string
          incorrect_orders?: number | null
          menu_details?: number | null
          operational_excellence?: number | null
          ratings?: number | null
          restaurant_id?: string
          sales_amount?: number | null
          score_month?: string
          score_tier?: string
          sustainable_packaging?: number | null
          unfulfilled_orders?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "success_scores_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      uber_api_access_requests: {
        Row: {
          cancelled_at: string | null
          cancelled_by: string | null
          chain_id: string | null
          id: string
          note: string | null
          requested_at: string
          requested_by: string | null
          requested_by_name: string | null
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          chain_id?: string | null
          id?: string
          note?: string | null
          requested_at?: string
          requested_by?: string | null
          requested_by_name?: string | null
          restaurant_id: string
        }
        Update: {
          cancelled_at?: string | null
          cancelled_by?: string | null
          chain_id?: string | null
          id?: string
          note?: string | null
          requested_at?: string
          requested_by?: string | null
          requested_by_name?: string | null
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "uber_api_access_requests_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_api_access_requests_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_app_token: {
        Row: {
          access_token: string
          expires_at: string
          id: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          expires_at: string
          id?: boolean
          updated_at?: string
        }
        Update: {
          access_token?: string
          expires_at?: string
          id?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      uber_connection_stores: {
        Row: {
          activated_at: string | null
          connection_id: string
          created_at: string
          id: string
          pos_activation_error: string | null
          pos_activation_status: string
          restaurant_id: string
          store_address: string | null
          store_name: string | null
          uber_store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          connection_id: string
          created_at?: string
          id?: string
          pos_activation_error?: string | null
          pos_activation_status?: string
          restaurant_id: string
          store_address?: string | null
          store_name?: string | null
          uber_store_id: string
          updated_at?: string
        }
        Update: {
          activated_at?: string | null
          connection_id?: string
          created_at?: string
          id?: string
          pos_activation_error?: string | null
          pos_activation_status?: string
          restaurant_id?: string
          store_address?: string | null
          store_name?: string | null
          uber_store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "uber_connection_stores_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "uber_connections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_connection_stores_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: true
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_connections: {
        Row: {
          access_token: string | null
          account_label: string | null
          created_at: string
          expires_at: string | null
          id: string
          is_master: boolean
          raw_payload: Json | null
          refresh_token: string | null
          restaurant_id: string | null
          scopes: string | null
          token_type: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          account_label?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          is_master?: boolean
          raw_payload?: Json | null
          refresh_token?: string | null
          restaurant_id?: string | null
          scopes?: string | null
          token_type?: string | null
        }
        Update: {
          access_token?: string | null
          account_label?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          is_master?: boolean
          raw_payload?: Json | null
          refresh_token?: string | null
          restaurant_id?: string | null
          scopes?: string | null
          token_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "uber_connections_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_conversion_funnel: {
        Row: {
          cart_adds: number | null
          chain_id: string | null
          collected_at: string
          conversion_rate: number | null
          created_at: string
          id: string
          menu_views: number | null
          orders: number | null
          restaurant_id: string | null
          status: string | null
          store_name: string
          uber_store_uuid: string
          updated_at: string
          visits: number | null
          window_label: string
        }
        ComputedFields: never
        Insert: {
          cart_adds?: number | null
          chain_id?: string | null
          collected_at?: string
          conversion_rate?: number | null
          created_at?: string
          id?: string
          menu_views?: number | null
          orders?: number | null
          restaurant_id?: string | null
          status?: string | null
          store_name: string
          uber_store_uuid: string
          updated_at?: string
          visits?: number | null
          window_label?: string
        }
        Update: {
          cart_adds?: number | null
          chain_id?: string | null
          collected_at?: string
          conversion_rate?: number | null
          created_at?: string
          id?: string
          menu_views?: number | null
          orders?: number | null
          restaurant_id?: string | null
          status?: string | null
          store_name?: string
          uber_store_uuid?: string
          updated_at?: string
          visits?: number | null
          window_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "uber_conversion_funnel_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_direct_deliveries: {
        Row: {
          basket_value_cents: number | null
          batch_id: string | null
          chain_id: string
          client_delivery_fee_cents: number | null
          client_service_fee_cents: number | null
          complete: boolean | null
          created_at_uber: string | null
          currency: string | null
          delivered_in_min: number | null
          discount_cents: number | null
          distance_km: number | null
          dropoff_city: string | null
          dropoff_sequence_number: number | null
          dropoff_zip: string | null
          external_id: string | null
          external_store_id: string | null
          fee_cents: number | null
          first_seen_at: string
          id: string
          pickup_name: string | null
          products_gross_cents: number | null
          raw_sanitized: Json | null
          refunds: Json | null
          restaurant_id: string | null
          status: string | null
          synced_at: string
          tip_cents: number | null
          undeliverable_reason: string | null
          updated_at_uber: string | null
        }
        ComputedFields: never
        Insert: {
          basket_value_cents?: number | null
          batch_id?: string | null
          chain_id: string
          client_delivery_fee_cents?: number | null
          client_service_fee_cents?: number | null
          complete?: boolean | null
          created_at_uber?: string | null
          currency?: string | null
          delivered_in_min?: number | null
          discount_cents?: number | null
          distance_km?: number | null
          dropoff_city?: string | null
          dropoff_sequence_number?: number | null
          dropoff_zip?: string | null
          external_id?: string | null
          external_store_id?: string | null
          fee_cents?: number | null
          first_seen_at?: string
          id: string
          pickup_name?: string | null
          products_gross_cents?: number | null
          raw_sanitized?: Json | null
          refunds?: Json | null
          restaurant_id?: string | null
          status?: string | null
          synced_at?: string
          tip_cents?: number | null
          undeliverable_reason?: string | null
          updated_at_uber?: string | null
        }
        Update: {
          basket_value_cents?: number | null
          batch_id?: string | null
          chain_id?: string
          client_delivery_fee_cents?: number | null
          client_service_fee_cents?: number | null
          complete?: boolean | null
          created_at_uber?: string | null
          currency?: string | null
          delivered_in_min?: number | null
          discount_cents?: number | null
          distance_km?: number | null
          dropoff_city?: string | null
          dropoff_sequence_number?: number | null
          dropoff_zip?: string | null
          external_id?: string | null
          external_store_id?: string | null
          fee_cents?: number | null
          first_seen_at?: string
          id?: string
          pickup_name?: string | null
          products_gross_cents?: number | null
          raw_sanitized?: Json | null
          refunds?: Json | null
          restaurant_id?: string | null
          status?: string | null
          synced_at?: string
          tip_cents?: number | null
          undeliverable_reason?: string | null
          updated_at_uber?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "uber_direct_deliveries_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_direct_deliveries_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_direct_resync_queue: {
        Row: {
          account: string | null
          attempts: number
          id: number
          pass: string
          result: Json | null
          status: string
          updated_at: string
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          account?: string | null
          attempts?: number
          id?: number
          pass: string
          result?: Json | null
          status?: string
          updated_at?: string
          window_end: string
          window_start: string
        }
        Update: {
          account?: string | null
          attempts?: number
          id?: number
          pass?: string
          result?: Json | null
          status?: string
          updated_at?: string
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      uber_direct_store_mapping: {
        Row: {
          chain_id: string
          created_at: string
          external_store_id: string
          match_method: string | null
          pickup_name: string | null
          restaurant_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          external_store_id: string
          match_method?: string | null
          pickup_name?: string | null
          restaurant_id?: string | null
          updated_at?: string
        }
        Update: {
          chain_id?: string
          created_at?: string
          external_store_id?: string
          match_method?: string | null
          pickup_name?: string | null
          restaurant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "uber_direct_store_mapping_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_direct_store_mapping_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_direct_sync_runs: {
        Row: {
          error: string | null
          fetched: number | null
          finished_at: string | null
          id: number
          mode: string | null
          pages: number | null
          started_at: string
          status: string
          upserted: number | null
          window_end: string | null
          window_start: string | null
        }
        ComputedFields: never
        Insert: {
          error?: string | null
          fetched?: number | null
          finished_at?: string | null
          id?: number
          mode?: string | null
          pages?: number | null
          started_at?: string
          status?: string
          upserted?: number | null
          window_end?: string | null
          window_start?: string | null
        }
        Update: {
          error?: string | null
          fetched?: number | null
          finished_at?: string | null
          id?: number
          mode?: string | null
          pages?: number | null
          started_at?: string
          status?: string
          upserted?: number | null
          window_end?: string | null
          window_start?: string | null
        }
        Relationships: []
      }
      uber_direct_token_cache: {
        Row: {
          access_token: string
          expires_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          access_token: string
          expires_at: string
          id: number
        }
        Update: {
          access_token?: string
          expires_at?: string
          id?: number
        }
        Relationships: []
      }
      uber_live_orders: {
        Row: {
          chain_id: string | null
          consolidated: boolean
          created_at: string
          currency: string
          gross_amount_incl_vat: number | null
          id: string
          last_event_at: string
          order_placed_at: string
          raw_payload: Json | null
          restaurant_id: string | null
          status: string | null
          uber_order_id: string
          uber_store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          consolidated?: boolean
          created_at?: string
          currency?: string
          gross_amount_incl_vat?: number | null
          id?: string
          last_event_at?: string
          order_placed_at?: string
          raw_payload?: Json | null
          restaurant_id?: string | null
          status?: string | null
          uber_order_id: string
          uber_store_id: string
          updated_at?: string
        }
        Update: {
          chain_id?: string | null
          consolidated?: boolean
          created_at?: string
          currency?: string
          gross_amount_incl_vat?: number | null
          id?: string
          last_event_at?: string
          order_placed_at?: string
          raw_payload?: Json | null
          restaurant_id?: string | null
          status?: string | null
          uber_order_id?: string
          uber_store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "uber_live_orders_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_live_orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_chain_access: {
        Row: {
          chain_id: string | null
          created_at: string | null
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chain_id?: string | null
          created_at?: string | null
          id?: string
          role: string
          user_id: string
        }
        Update: {
          chain_id?: string | null
          created_at?: string | null
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_chain_access_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      weather_data: {
        Row: {
          created_at: string
          date: string
          id: string
          precipitation_mm: number | null
          restaurant_id: string
          temperature_avg: number | null
          temperature_max: number | null
          temperature_min: number | null
          weather_code: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          precipitation_mm?: number | null
          restaurant_id: string
          temperature_avg?: number | null
          temperature_max?: number | null
          temperature_min?: number | null
          weather_code?: number | null
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          precipitation_mm?: number | null
          restaurant_id?: string
          temperature_avg?: number | null
          temperature_max?: number | null
          temperature_min?: number | null
          weather_code?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "weather_data_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_capture_log: {
        Row: {
          body: string | null
          created_at: string
          headers: Json | null
          id: number
          method: string | null
          source: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          headers?: Json | null
          id?: never
          method?: string | null
          source: string
          url?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          headers?: Json | null
          id?: never
          method?: string | null
          source?: string
          url?: string | null
        }
        Relationships: []
      }
      webhook_logs: {
        Row: {
          event_type: string
          id: string
          payload: Json | null
          processed_at: string
          store_id: string | null
          webhook_uuid: string | null
        }
        ComputedFields: never
        Insert: {
          event_type: string
          id?: string
          payload?: Json | null
          processed_at?: string
          store_id?: string | null
          webhook_uuid?: string | null
        }
        Update: {
          event_type?: string
          id?: string
          payload?: Json | null
          processed_at?: string
          store_id?: string | null
          webhook_uuid?: string | null
        }
        Relationships: []
      }
      weekly_report_recipients: {
        Row: {
          active: boolean
          chain_id: string
          channel: string
          created_at: string
          email: string | null
          id: string
          name: string | null
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          chain_id: string
          channel?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
        }
        Update: {
          active?: boolean
          chain_id?: string
          channel?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "weekly_report_recipients_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
      weekly_reports: {
        Row: {
          chain_id: string
          created_at: string
          csv_path: string | null
          download_token: string | null
          error_message: string | null
          id: string
          sent_at: string | null
          sent_phones: string[] | null
          sent_to: string[] | null
          sent_via_whatsapp: boolean | null
          status: string
          token_expires_at: string | null
          totals: Json | null
          updated_at: string
          week_end: string
          week_start: string
          whatsapp_batch_id: string | null
          xlsx_path: string | null
        }
        ComputedFields: never
        Insert: {
          chain_id: string
          created_at?: string
          csv_path?: string | null
          download_token?: string | null
          error_message?: string | null
          id?: string
          sent_at?: string | null
          sent_phones?: string[] | null
          sent_to?: string[] | null
          sent_via_whatsapp?: boolean | null
          status?: string
          token_expires_at?: string | null
          totals?: Json | null
          updated_at?: string
          week_end: string
          week_start: string
          whatsapp_batch_id?: string | null
          xlsx_path?: string | null
        }
        Update: {
          chain_id?: string
          created_at?: string
          csv_path?: string | null
          download_token?: string | null
          error_message?: string | null
          id?: string
          sent_at?: string | null
          sent_phones?: string[] | null
          sent_to?: string[] | null
          sent_via_whatsapp?: boolean | null
          status?: string
          token_expires_at?: string | null
          totals?: Json | null
          updated_at?: string
          week_end?: string
          week_start?: string
          whatsapp_batch_id?: string | null
          xlsx_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "weekly_reports_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      ads_advertising_lines: {
        Row: {
          amount: number | null
          category: string | null
          payout_date: string | null
          payout_reference_id: string | null
          restaurant_id: string | null
          source_kind: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      backfill_jobs_stats: {
        Row: {
          done: number | null
          failed: number | null
          last_completed_at: string | null
          pending: number | null
          running: number | null
          skipped: number | null
          started_at: string | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      backfill_jobs_stats_by_vague: {
        Row: {
          done: number | null
          failed: number | null
          pending: number | null
          report_type: string | null
          running: number | null
          skipped: number | null
          total: number | null
          vague: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      caisse_product_names_mv: {
        Row: {
          chain_id: string | null
          name_norm: string | null
          qty: number | null
          restaurant_id: string | null
          sample_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      caisse_storage_by_month: {
        Row: {
          chain_id: string | null
          lines_count: number | null
          month: string | null
          payments_count: number | null
          restaurants: number | null
          tickets: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      daily_sales_uber_deduped: {
        Row: {
          average_basket: number | null
          created_at: string | null
          currency: string | null
          date: string | null
          id: string | null
          order_count: number | null
          period_type: string | null
          platform: string | null
          restaurant_id: string | null
          revenue_ttc: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "daily_sales_uber_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_contribution_lines: {
        Row: {
          amount: number | null
          description: string | null
          eco_kind: string | null
          id: string | null
          is_mirror: boolean | null
          is_rate_multiple: boolean | null
          is_single_line: boolean | null
          order_date: string | null
          payout_date: string | null
          payout_reference_id: string | null
          restaurant_id: string | null
          restaurant_name: string | null
          source_kind: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      payout_adjustments_effective: {
        Row: {
          amount: number | null
          category: string | null
          created_at: string | null
          description: string | null
          id: string | null
          payout_date: string | null
          payout_reference_id: string | null
          raw_columns: Json | null
          restaurant_id: string | null
          restaurant_name: string | null
          source_kind: string | null
          source_line_key: string | null
          source_record_index: number | null
          source_report_hash: string | null
          uber_store_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      payout_family_reconciliation: {
        Row: {
          cause: string | null
          delta: number | null
          delta_cents: number | null
          direction: number | null
          family: string | null
          new_amount: number | null
          new_cents: number | null
          new_lines: number | null
          old_amount: number | null
          old_cents: number | null
          old_lines: number | null
          payout_reference_id: string | null
          restaurant_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      payout_signed_reconciliation: {
        Row: {
          category: string | null
          cause: string | null
          delta: number | null
          description: string | null
          direction: number | null
          new_amount: number | null
          new_lines: number | null
          old_amount: number | null
          old_lines: number | null
          payout_reference_id: string | null
          restaurant_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      splash_ticket_coverage: {
        Row: {
          chain_id: string | null
          month: string | null
          restaurant_id: string | null
          ticket_count: number | null
          ticket_revenue: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "splash_tickets_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "splash_tickets_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_direct_cost_mv: {
        Row: {
          attribution: string | null
          chain_id: string | null
          chat_charges_cents: number | null
          chat_total_cents: number | null
          created_at_uber: string | null
          delivery_id: string | null
          delivery_status: string | null
          discount_cents: number | null
          dlv_cents: number | null
          external_id: string | null
          fee_cents: number | null
          fees_collected_cents: number | null
          fees_collected_max_cents: number | null
          fees_collected_min_cents: number | null
          fees_displayed_cents: number | null
          labelled_cents: number | null
          match_status: string | null
          order_id: string | null
          paris_date: string | null
          products_gross_cents: number | null
          promo_labels: string | null
          restaurant_id: string | null
          reste_a_charge_cents: number | null
          reste_a_charge_max_cents: number | null
          reste_a_charge_min_cents: number | null
          svc_cents: number | null
          total_paid_cents: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "uber_direct_deliveries_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_direct_deliveries_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_direct_cost_view: {
        Row: {
          attribution: string | null
          chain_id: string | null
          chat_charges_cents: number | null
          chat_total_cents: number | null
          created_at_uber: string | null
          delivery_id: string | null
          delivery_status: string | null
          discount_cents: number | null
          dlv_cents: number | null
          external_id: string | null
          fee_cents: number | null
          fees_collected_cents: number | null
          fees_collected_max_cents: number | null
          fees_collected_min_cents: number | null
          fees_displayed_cents: number | null
          labelled_cents: number | null
          match_status: string | null
          order_id: string | null
          paris_date: string | null
          products_gross_cents: number | null
          promo_labels: string | null
          restaurant_id: string | null
          reste_a_charge_cents: number | null
          reste_a_charge_max_cents: number | null
          reste_a_charge_min_cents: number | null
          svc_cents: number | null
          total_paid_cents: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "uber_direct_deliveries_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_direct_deliveries_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      uber_direct_order_match: {
        Row: {
          basket_value_cents: number | null
          chain_id: string | null
          client_delivery_fee_cents: number | null
          client_service_fee_cents: number | null
          created_at_uber: string | null
          delivery_fee_amount: number | null
          delivery_id: string | null
          delivery_status: string | null
          discount_cents: number | null
          external_id: string | null
          fee_cents: number | null
          match_status: string | null
          order_datetime: string | null
          order_id: string | null
          payment_amount: number | null
          restaurant_id: string | null
          reste_a_charge_cents: number | null
          service_charge_amount: number | null
          total_amount: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "uber_direct_deliveries_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "uber_direct_deliveries_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _ensure_ai_quota_row: { Args: { p_chain_id: string }; Returns: string }
      admin_ai_usage_by_chain: {
        Args: { p_month: string }
        Returns: {
          avg_cost_per_question: number
          chain_id: string
          chain_name: string
          cost_usd: number
          enabled: boolean
          last_activity: string
          model: string
          monthly_limit: number
          used_questions: number
        }[]
      }
      admin_ai_usage_daily: {
        Args: { p_month: string }
        Returns: {
          cost_usd: number
          day: string
          questions: number
        }[]
      }
      admin_ai_usage_errors: {
        Args: Record<PropertyKey, never>
        Returns: {
          chain_name: string
          created_at: string
          duration_ms: number
          email: string
          error_message: string
          status: string
        }[]
      }
      admin_ai_usage_kpis: { Args: { p_month: string }; Returns: Json }
      admin_ai_usage_top_users: {
        Args: { p_month: string }
        Returns: {
          avg_latency_s: number
          chain_id: string
          chain_name: string
          cost_usd: number
          email: string
          questions: number
          user_id: string
        }[]
      }
      admin_ai_user_conversations: {
        Args: { p_user_id: string }
        Returns: {
          conversation_id: string
          messages: Json
          title: string
          updated_at: string
        }[]
      }
      admin_get_ai_prompts: {
        Args: Record<PropertyKey, never>
        Returns: {
          chain_id: string
          chain_name: string
          content: string
          is_active: boolean
          scope: string
          updated_at: string
          updated_by_email: string
        }[]
      }
      admin_list_cron_jobs: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          command: string
          failed_runs_7d: number
          jobid: number
          jobname: string
          last_runs_7d: number
          schedule: string
        }[]
      }
      admin_set_ai_prompt: {
        Args: {
          p_chain_id: string
          p_content: string
          p_is_active: boolean
          p_scope: string
        }
        Returns: undefined
      }
      admin_set_ai_quota: {
        Args: {
          p_chain_id: string
          p_enabled: boolean
          p_model: string
          p_monthly_limit: number
        }
        Returns: Json
      }
      ads_reporting_date: { Args: { p_payout_date: string }; Returns: string }
      apply_splash_stock_event: {
        Args: { p_event_id: string }
        Returns: undefined
      }
      backfill_orders_data_source_for_restaurant: {
        Args: { p_restaurant_id: string }
        Returns: number
      }
      chataigne_delivery_gain_base: {
        Args: {
          p_end: string
          p_restaurant_ids: string[]
          p_start: string
          p_tax: string
        }
        Returns: {
          chain_id: string
          chataigne_fee: number
          delivery_fee: number
          discount: number
          distance_km: number
          gain: number
          item_qty: number
          items_delivery: number
          items_takeaway: number
          markup: number
          no_offer: boolean
          offer_kind: string
          offer_label: string
          order_datetime: string
          order_id: string
          paid_amount: number
          qty_no_ref: number
          qty_ref_grid: number
          qty_ref_resto: number
          qty_ref_version: number
          real_cost: number
          restaurant_id: string
          service_extra: number
          service_fee: number
          short_id: string
          stripe_extra: number
          stripe_fee: number
          takeaway_gap: number
          total_amount: number
        }[]
      }
      chataigne_delivery_gain_core: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          cap_cost: number
          chain_id: string
          delivery_fee: number
          discount: number
          distance_km: number
          item_qty: number
          markup: number
          no_offer: boolean
          offer_kind: string
          offer_label: string
          order_datetime: string
          order_id: string
          qty_no_ref: number
          qty_ref_grid: number
          qty_ref_resto: number
          qty_ref_version: number
          real_cost: number
          restaurant_id: string
          short_id: string
          takeaway_service_fee: number
          total_amount: number
        }[]
      }
      chataigne_fee_bill: {
        Args: { p_flat: number; p_orders: number; p_tiers: Json }
        Returns: number
      }
      chataigne_fee_flat_rate: {
        Args: { p_flat: number; p_orders: number; p_tiers: Json }
        Returns: number
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enqueue_order_history_backfill: {
        Args: { p_months: string[]; p_restaurant_id: string }
        Returns: number
      }
      enqueue_payment_details_backfill: {
        Args: { p_months: string[]; p_restaurant_id: string }
        Returns: number
      }
      enqueue_splash_backfill_for_chain: {
        Args: {
          p_chain_id: string
          p_end_month: number
          p_end_year: number
          p_start_month: number
          p_start_year: number
        }
        Returns: number
      }
      enqueue_splash_backfill_for_restaurants: {
        Args: {
          p_chain_id: string
          p_end_month: number
          p_end_year: number
          p_splash_ids: number[]
          p_start_month: number
          p_start_year: number
        }
        Returns: number
      }
      ensure_caisse_partitions: {
        Args: { p_from?: string; p_months?: number }
        Returns: number
      }
      get_active_hours_summary:
        | {
            Args: {
              p_end_date: string
              p_restaurant_ids: string[]
              p_start_date: string
            }
            Returns: {
              active_weeks: number
              avg_hours_per_week: number
              distinct_active_hours: number
              has_deliveroo: boolean
              has_uber: boolean
              restaurant_id: string
              total_orders: number
              total_revenue: number
            }[]
          }
        | {
            Args: {
              p_end_date: string
              p_platform?: string
              p_restaurant_ids: string[]
              p_start_date: string
            }
            Returns: {
              active_weeks: number
              avg_hours_per_week: number
              distinct_active_hours: number
              has_deliveroo: boolean
              has_uber: boolean
              restaurant_id: string
              total_orders: number
              total_revenue: number
            }[]
          }
      get_ads_budget_simulator: {
        Args: { p_chain_id: string }
        Returns: {
          ads_week_ht: number
          payout_ratio: number
          period_end: string
          period_start: string
          restaurant_id: string
          restaurant_name: string
          revenue_week: number
          weeks: number
        }[]
      }
      get_ads_efficiency: {
        Args: {
          p_end: string
          p_prev_end: string
          p_prev_start: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: {
          ads_ht: number
          payout: number
          payout_prev: number
          restaurant_id: string
          rev_prev_ttc: number
          rev_ttc: number
        }[]
      }
      get_ads_quarterly_summary: {
        Args: { p_restaurant_ids: string[]; p_year: number }
        Returns: {
          ads_spend_ht: number
          q_year: number
          quarter: number
          restaurant_id: string
          revenue_net_ht: number
          revenue_net_ttc: number
        }[]
      }
      get_ads_revenue_ratio: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          ads_pct: number
          ads_spend: number
          restaurant_id: string
          revenue_ttc: number
        }[]
      }
      get_ads_revenue_ratio_modes: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          ads_spend_ht: number
          restaurant_id: string
          revenue_net_ht: number
          revenue_net_ttc: number
        }[]
      }
      get_availability_by_restaurant: {
        Args: {
          p_end_date: string
          p_platform?: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          restaurant_id: string
          total_offline_minutes: number
          total_online_minutes: number
        }[]
      }
      get_availability_daily: {
        Args: {
          p_end_date: string
          p_platform?: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          day: string
          total_offline_minutes: number
          total_online_minutes: number
        }[]
      }
      get_availability_heatmap: {
        Args: {
          p_end_date: string
          p_platform?: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          avg_offline_minutes: number
          day_of_week: number
          hour: number
          record_count: number
        }[]
      }
      get_availability_monthly: {
        Args: {
          p_platform?: string
          p_restaurant_ids?: string[]
          p_year: number
        }
        Returns: {
          month: number
          total_offline_minutes: number
          total_online_minutes: number
        }[]
      }
      get_bogo_historical_sales: {
        Args: {
          p_item_names: string[]
          p_period_days: number
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          avg_per_day: number
          avg_sales_per_day: number
          matched_items_count: number
          period_days: number
          total_quantity: number
          total_sales: number
        }[]
      }
      get_caisse_attachment: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          attach_rate: number
          category: string
          tickets_total: number
          tickets_with_category: number
        }[]
      }
      get_caisse_avg_basket_by_restaurant: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          prev_revenue: number
          prev_tickets: number
          restaurant_id: string
          restaurant_name: string
          revenue: number
          tickets: number
        }[]
      }
      get_caisse_avg_basket_daily: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          date: string
          prev_revenue: number
          prev_tickets: number
          revenue: number
          tickets: number
        }[]
      }
      get_caisse_integrity_gaps: {
        Args: {
          p_chain_id: string
          p_from: string
          p_restaurant_ids?: string[]
          p_threshold?: number
          p_to: string
        }
        Returns: {
          completeness: number
          restaurants_incomplete: number
          ticket_date: string
          tickets_detail: number
          tickets_official: number
        }[]
      }
      get_caisse_payment_brands: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          amount: number
          brand: string
          category: string
          payments: number
        }[]
      }
      get_caisse_payment_breakdown: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          card_amount: number
          cash_amount: number
          days_covered: number
          other_amount: number
          paid_total: number
          platform_amount: number
          restaurant_id: string
          restaurant_name: string
          revenue: number
          tickets: number
          tr_amount: number
          tr_share: number
        }[]
      }
      get_caisse_payment_weekly: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          card_amount: number
          cash_amount: number
          other_amount: number
          platform_amount: number
          total_amount: number
          tr_amount: number
          tr_share: number
          week_start: string
        }[]
      }
      get_caisse_product_candidates: {
        Args: { p_chain_id: string }
        Returns: {
          n_restaurants: number
          name_norm: string
          qty: number
          sample_name: string
        }[]
      }
      get_caisse_product_movers: {
        Args: {
          p_bucket?: string
          p_end: string
          p_restaurant_ids?: string[]
          p_start: string
          p_top_n?: number
        }
        Returns: {
          first_rank: number
          first_revenue: number
          first_share: number
          last_rank: number
          last_revenue: number
          last_share: number
          product_name: string
          product_ref: string
          rank_delta: number
          share_delta: number
        }[]
      }
      get_caisse_product_seasonality: {
        Args: { p_product_ref: string; p_restaurant_ids?: string[] }
        Returns: {
          avg_revenue: number
          month_of_year: number
          total_quantity: number
          total_revenue: number
          years_covered: number
        }[]
      }
      get_caisse_product_trends: {
        Args: {
          p_bucket?: string
          p_end: string
          p_restaurant_ids?: string[]
          p_start: string
          p_top_n?: number
        }
        Returns: {
          bucket: string
          product_name: string
          product_ref: string
          quantity: number
          rank: number
          revenue: number
          share: number
        }[]
      }
      get_caisse_product_volume_daily: {
        Args: {
          p_end: string
          p_product: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: {
          date: string
          prev_qty: number
          qty: number
        }[]
      }
      get_caisse_product_volume_list: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          prev_qty: number
          product: string
          qty: number
        }[]
      }
      get_caisse_tickets_daily_by_restaurant: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          date: string
          prev_tickets: number
          restaurant_id: string
          tickets: number
        }[]
      }
      get_channel_price_matrix: { Args: { p_chain_id: string }; Returns: Json }
      get_chataigne_basket_segments: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca: number
          commandes: number
          ordre: number
          panier_moyen: number
          segment: string
        }[]
      }
      get_chataigne_by_restaurant: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca_brut: number
          city: string
          commandes: number
          dernier_jour: string
          panier_moyen: number
          restaurant_id: string
          restaurant_name: string
        }[]
      }
      get_chataigne_cohort_retention: {
        Args: { p_restaurant_ids?: string[] }
        Returns: {
          clients_actifs: number
          cohorte: string
          mois_offset: number
          taille_cohorte: number
          taux_pct: number
        }[]
      }
      get_chataigne_consent_audience: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: Json
      }
      get_chataigne_cross_store: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: Json
      }
      get_chataigne_customer_evolution: {
        Args: {
          p_end: string
          p_granularity?: string
          p_restaurant_ids?: string[]
          p_start: string
        }
        Returns: {
          actifs: number
          ca_nouveaux: number
          ca_recurrents: number
          commandes: number
          nouveaux: number
          periode: string
          recurrents: number
        }[]
      }
      get_chataigne_customer_orders: {
        Args: { p_code_client: string }
        Returns: {
          chataigne_order_id: string
          delivery_fee_amount: number
          discount_total_amount: number
          expected_delivery_time: string
          expected_pickup_time: string
          item_count: number
          order_datetime: string
          payment_status: string
          restaurant_name: string
          service_charge_amount: number
          service_type: string
          short_id: string
          status: string
          total_amount: number
        }[]
      }
      get_chataigne_customer_summary: {
        Args: { p_code_client: string }
        Returns: {
          avg_basket: number
          avg_days_between: number
          first_order: string
          last_order: string
          pct_delivery: number
          total_discount: number
          total_orders: number
          total_spent: number
        }[]
      }
      get_chataigne_daily_by_service: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          day: string
          orders: number
          revenue: number
          service_type: string
        }[]
      }
      get_chataigne_daily_totals: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          date: string
          order_count: number
          revenue_ttc: number
        }[]
      }
      get_chataigne_delivery_gain: {
        Args: {
          p_end: string
          p_restaurant_ids: string[]
          p_scope?: string
          p_start: string
          p_tax?: string
        }
        Returns: {
          avg_distance_km: number
          cap_cost: number
          cap_orders: number
          chataigne_fees: number
          delivery_fees: number
          gain_cap: number
          gain_real: number
          item_qty: number
          loss_orders_cap: number
          markup: number
          orders: number
          orders_with_offer: number
          qty_no_ref: number
          qty_ref_grid: number
          qty_ref_resto: number
          qty_ref_version: number
          real_cost: number
          real_delivery_fees: number
          real_markup: number
          real_orders: number
          real_service_extra: number
          real_service_fees: number
          real_stripe_extra: number
          real_total: number
          restaurant_id: string
          restaurant_name: string
          stripe_fees: number
          takeaway_gap: number
        }[]
      }
      get_chataigne_delivery_gain_by_offer: {
        Args: {
          p_end: string
          p_restaurant_ids: string[]
          p_start: string
          p_tax?: string
        }
        Returns: {
          chataigne_fees: number
          delivery_fees: number
          discounts: number
          discounts_all: number
          gain_real: number
          items_delivery: number
          loss_orders: number
          markup: number
          offer_kind: string
          offer_labels: string
          orders: number
          real_cost: number
          real_orders: number
          service_fees: number
          stripe_fees: number
          takeaway_gap: number
        }[]
      }
      get_chataigne_delivery_gain_order_items: {
        Args: { p_end: string; p_order_id: string; p_start: string }
        Returns: {
          item_row_id: string
          price_source: string
          takeaway_service_fee: number
          takeaway_unit_price: number
        }[]
      }
      get_chataigne_delivery_gain_orders: {
        Args: {
          p_end: string
          p_restaurant_id: string
          p_scope?: string
          p_start: string
          p_tax?: string
        }
        Returns: {
          cap_cost: number
          chataigne_fee: number
          delivery_fee: number
          discount: number
          distance_km: number
          full_result: number
          gain_cap: number
          gain_real: number
          items_delivery: number
          items_takeaway: number
          items_without_ref: number
          markup: number
          offer_kind: string
          offer_label: string
          order_datetime: string
          order_id: string
          paid_amount: number
          real_cost: number
          service_balance: number
          service_extra: number
          service_fee: number
          short_id: string
          stripe_extra: number
          stripe_fee: number
          takeaway_gap: number
          total_amount: number
        }[]
      }
      get_chataigne_delivery_gain_settings: {
        Args: { p_chain_id: string }
        Returns: {
          chataigne_fee_basis: string
          chataigne_fee_eur: number
          chataigne_fee_tiers: Json
          grace_max_fee: number
          grace_until: string
          stripe_fixed_eur: number
          stripe_pct: number
          vat_chataigne: number
          vat_customer_fees: number
          vat_items: number
          vat_note: string
          vat_uber_direct: number
        }[]
      }
      get_chataigne_delivery_gain_timeline: {
        Args: {
          p_end: string
          p_restaurant_ids: string[]
          p_scope?: string
          p_start: string
          p_tax?: string
        }
        Returns: {
          chataigne_fees: number
          delivery_fees: number
          gain: number
          markup: number
          orders: number
          priced_orders: number
          service_extra: number
          service_fees: number
          stripe_extra: number
          stripe_fees: number
          takeaway_gap: number
          uber_cost: number
          week_start: string
        }[]
      }
      get_chataigne_heatmap: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          commandes: number
          heure: number
          jour: number
        }[]
      }
      get_chataigne_hourly: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca: number
          commandes: number
          heure: number
          panier_moyen: number
        }[]
      }
      get_chataigne_mapping_coverage: {
        Args: { p_chain_id: string; p_end: string; p_start: string }
        Returns: {
          ca_mapped: number
          ca_ttc: number
          n_lines: number
          n_mapped: number
        }[]
      }
      get_chataigne_markup: {
        Args: { p_restaurant_ids?: string[] }
        Returns: {
          item_name: string
          markup_pct: number
          nb_livraison: number
          prix_emport: number
          prix_livraison: number
          restaurant_id: string
          restaurant_name: string
        }[]
      }
      get_chataigne_monthly: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca_brut: number
          commandes: number
          mois: string
          restos_actifs: number
        }[]
      }
      get_chataigne_orders_breakdown: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca: number
          commandes: number
          dimension: string
          panier_moyen: number
          valeur: string
        }[]
      }
      get_chataigne_orders_list: {
        Args: {
          p_end: string
          p_limit?: number
          p_offset?: number
          p_restaurant_ids?: string[]
          p_search?: string
          p_service_type?: string
          p_sort_dir?: string
          p_sort_field?: string
          p_start: string
        }
        Returns: {
          channel: string
          chataigne_order_id: string
          city: string
          client_order_rank: number
          client_total_orders: number
          customer_ref: string
          delivery_fee_amount: number
          discount_total_amount: number
          discounts: Json
          expected_delivery_time: string
          expected_pickup_time: string
          item_count: number
          order_datetime: string
          payment_amount: number
          payment_status: string
          restaurant_id: string
          restaurant_name: string
          service_charge_amount: number
          service_type: string
          short_id: string
          status: string
          total_amount: number
          total_count: number
        }[]
      }
      get_chataigne_orders_uber_costs: {
        Args: { p_chataigne_order_ids: string[] }
        Returns: {
          attribution: string
          chataigne_order_id: string
          delivery_id: string
          discount_cents: number
          dlv_collected_cents: number
          dlv_displayed_cents: number
          fee_cents: number
          fees_collected_cents: number
          match_status: string
          products_gross_cents: number
          reste_a_charge_cents: number
          svc_collected_cents: number
          svc_displayed_cents: number
          total_paid_cents: number
        }[]
      }
      get_chataigne_overview: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca_brut: number
          commandes: number
          derniere_sync: string
          panier_moyen: number
          restos_actifs: number
        }[]
      }
      get_chataigne_price_alerts: {
        Args: { p_restaurant_ids?: string[] }
        Returns: {
          ecart: number
          item_name: string
          prix_emport_observe: number
          prix_grille: number
          restaurant_id: string
          restaurant_name: string
          version: string
        }[]
      }
      get_chataigne_products: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca_estime: number
          commandes: number
          item_name: string
          pu_moyen: number
          quantite: number
        }[]
      }
      get_chataigne_promos: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          montant_total: number
          promo: string
          remise_moyenne: number
          utilisations: number
        }[]
      }
      get_chataigne_rates: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          cancelled: number
          discounts: number
          gross_before_discount: number
          period: string
          total_orders: number
        }[]
      }
      get_chataigne_referral_acquisition: {
        Args: {
          p_end: string
          p_granularity?: string
          p_restaurant_ids?: string[]
          p_start: string
        }
        Returns: {
          cac: number
          cout_filleul: number
          cout_parrain: number
          filleuls: number
          nouveaux_clients: number
          offert_count: number
          offert_vente: number
          panier_moyen_filleul: number
          parrains: number
          part_parrainage: number
          periode: string
          viralite: number
        }[]
      }
      get_chataigne_referral_evolution: {
        Args: {
          p_end: string
          p_granularity?: string
          p_restaurant_ids?: string[]
          p_start: string
        }
        Returns: {
          cout: number
          filleuls: number
          panier_moyen_filleuls: number
          parrains_convertis: number
          periode: string
        }[]
      }
      get_chataigne_referral_ltv: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca_cumul_par_client: number
          cac: number
          clients_actifs: number
          cohorte: string
          commandes: number
          contribution_cumul_par_client: number
          mois_observes: number
          mois_offset: number
          segment: string
          taille_cohorte: number
        }[]
      }
      get_chataigne_referral_payback: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          basis: string
          cac: number
          clients: number
          contribution_cumul: number
          contribution_moy: number
          filleuls_total: number
          x: number
        }[]
      }
      get_chataigne_referral_retention: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          clients_actifs: number
          cohorte: string
          mois_offset: number
          segment: string
          taille_cohorte: number
          taux_pct: number
        }[]
      }
      get_chataigne_referral_segments: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          clients: number
          commandes_moy: number
          contribution_moy: number
          ordre: number
          panier_moyen: number
          segment: string
          taux_reachat: number
        }[]
      }
      get_chataigne_referral_summary: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          conversions: number
          cout_total: number
          filleuls: number
          filleuls_revenus: number
          panier_moyen_filleul: number
          taux_reachat: number
        }[]
      }
      get_chataigne_restaurant_performance: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ca_brut: number
          cancellation_rate: number
          city: string
          clients: number
          commandes: number
          delivery_rate: number
          discount_rate: number
          evolution: number
          panier_moyen: number
          restaurant_id: string
          restaurant_name: string
        }[]
      }
      get_chataigne_retention_by_acquisition: {
        Args: { p_restaurant_ids?: string[] }
        Returns: {
          clients: number
          ordre: number
          revenus: number
          taux_reachat: number
          type_acquisition: string
        }[]
      }
      get_chataigne_rfm: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: Json
      }
      get_chataigne_service_comparison: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          avg_basket: number
          collection_rate: number
          has_promo: boolean
          instore_ref: number
          net_collected: number
          orders: number
          orders_with_ref: number
          revenue: number
          service_type: string
        }[]
      }
      get_chataigne_service_recurrence: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: Json
      }
      get_chataigne_unmapped_products: {
        Args: { p_chain_id: string; p_end: string; p_start: string }
        Returns: {
          ca_ttc: number
          chataigne_name_norm: string
          n_lines: number
          n_restaurants: number
          n_restaurants_unmapped: number
          sample_name: string
        }[]
      }
      get_daily_chataigne: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          average_basket: number
          date: string
          order_count: number
          restaurant_id: string
          revenue_ttc: number
        }[]
      }
      get_daily_deliveroo_sales: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          commission_total: number
          day: string
          net: number
          order_count: number
          restaurant_id: string
          revenue: number
        }[]
      }
      get_daily_onsite_from_splash: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          average_basket: number
          date: string
          order_count: number
          restaurant_id: string
          revenue_ttc: number
        }[]
      }
      get_daily_platforms_from_splash: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          date: string
          order_count: number
          platform: string
          restaurant_id: string
          revenue_ttc: number
        }[]
      }
      get_daily_revenue_from_orders: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          average_basket: number
          date: string
          order_count: number
          platform: string
          restaurant_id: string
          revenue_ttc: number
        }[]
      }
      get_daily_sales_uber: {
        Args: {
          p_end_date: string
          p_period_type?: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          average_basket: number
          date: string
          order_count: number
          platform: string
          restaurant_id: string
          revenue_ttc: number
        }[]
      }
      get_deliveroo_channel_summary: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: Json
      }
      get_deliveroo_payouts_detail: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          payout_date: string
          refund_incl_vat: number
          restaurant_id: string
          sales_incl_vat: number
          uber_fee_after_promo_excl_vat: number
          uber_fee_after_promo_incl_vat: number
        }[]
      }
      get_deliveroo_profitability: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          ad_orders: number
          ad_sales: number
          ca: number
          commission: number
          food_cost: number
          marge: number
          marge_pct: number
          orders_count: number
          pub: number
          restaurant_id: string
          restaurant_name: string
        }[]
      }
      get_delivery_pnl: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          bogo_full_value: number
          frais_livraison: number
          markup_total: number
          nb_bogo: number
          nb_livraisons: number
          restaurant_id: string
          restaurant_name: string
          version: string
        }[]
      }
      get_downtime_comparison: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: Json
      }
      get_eco_reconciliation_report: {
        Args: { p_chain_id: string }
        Returns: Json
      }
      get_eco_reconciliation_source: {
        Args: { p_restaurant_id: string }
        Returns: {
          amount: number
          category: string
          chain_id: string
          description: string
          id: string
          payout_date: string
          period_end: string
          period_start: string
          restaurant_id: string
          source_line_key: string
          volume: number
        }[]
      }
      get_finances_daily_uber: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          day: string
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          promo_incl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          sales_incl_vat: number
          uber_fee_incl_vat: number
        }[]
      }
      get_finances_hourly_uber: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          hour: number
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          promo_incl_vat: number
          refund_incl_vat: number
          sales_incl_vat: number
          uber_fee_incl_vat: number
        }[]
      }
      get_finances_orders_paginated_uber: {
        Args: {
          p_end_date: string
          p_fulfillment?: string
          p_limit?: number
          p_offset?: number
          p_restaurant_ids: string[]
          p_search?: string
          p_sort_dir?: string
          p_sort_field?: string
          p_start_date: string
        }
        Returns: {
          fulfillment_type: string
          has_items: boolean
          id: string
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          meal_voucher_amount: number
          net_payout: number
          offer_usage_fee: number
          order_datetime: string
          promotion_discount: number
          refund_incl_vat: number
          sales_excl_vat: number
          sales_incl_vat: number
          total_count: number
          uber_fee_after_promo_incl_vat: number
          uber_order_id: string
          vat_1_sales: number
          vat_2_sales: number
          vat_3_sales: number
          vat_offer_usage_fee: number
        }[]
      }
      get_finances_products_uber: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          category: string
          item_id: string
          item_title: string
          order_count: number
          promo_incl_vat: number
          quantity: number
          refund_incl_vat: number
          sales_incl_vat: number
        }[]
      }
      get_hourly_order_performance:
        | {
            Args: {
              p_end_date: string
              p_restaurant_ids: string[]
              p_start_date: string
            }
            Returns: {
              hour: number
              order_count: number
              restaurant_id: string
              revenue: number
            }[]
          }
        | {
            Args: {
              p_end_date: string
              p_platform?: string
              p_restaurant_ids: string[]
              p_start_date: string
            }
            Returns: {
              hour: number
              order_count: number
              restaurant_id: string
              revenue: number
            }[]
          }
      get_instore_price_grid: {
        Args: { p_chain_id: string }
        Returns: {
          price: number
          product_key: string
          product_label: string
          version: string
        }[]
      }
      get_instore_price_matrix: { Args: { p_chain_id: string }; Returns: Json }
      get_live_dishop_today: {
        Args: { p_day: string; p_restaurant_ids: string[] }
        Returns: Json
      }
      get_live_splash_today: {
        Args: { p_day: string; p_restaurant_ids: string[] }
        Returns: Json
      }
      get_live_top_restaurants: {
        Args: { p_day: string; p_limit?: number; p_restaurant_ids: string[] }
        Returns: Json
      }
      get_live_uber_today: {
        Args: { p_day: string; p_restaurant_ids: string[] }
        Returns: Json
      }
      get_local_benchmark_conversion: {
        Args: {
          p_chain_id: string
          p_end_date: string
          p_platform?: string
          p_start_date: string
        }
        Returns: {
          anon_id: string
          city: string
          conversion_rate: number
          orders: number
          visits: number
        }[]
      }
      get_meal_voucher_breakdown: {
        Args: {
          p_date_from: string
          p_date_to: string
          p_restaurant_ids: string[]
        }
        Returns: {
          amount: number
          order_count: number
          provider: string
          restaurant_id: string
        }[]
      }
      get_meal_voucher_totals: {
        Args: {
          p_date_from: string
          p_date_to: string
          p_restaurant_ids: string[]
        }
        Returns: {
          restaurant_id: string
          tr_amount: number
          tr_order_count: number
          uber_order_count: number
          uber_revenue_ttc: number
        }[]
      }
      get_monthly_payouts_detail: {
        Args: { p_month: number; p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          delivery_promo_excl_vat: number
          delivery_promo_incl_vat: number
          eco_contribution_charge: number
          eco_contribution_refund: number
          item_promo_excl_vat: number
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          payout_date: string
          price_adjustment_excl_vat: number
          price_adjustment_incl_vat: number
          refund_excl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          sales_excl_vat: number
          sales_incl_vat: number
          tips: number
          uber_fee_after_promo_excl_vat: number
          uber_fee_after_promo_incl_vat: number
          uber_fee_before_promo_excl_vat: number
          uber_fee_promo_excl_vat: number
          vat_refund: number
          vat_uber_fee: number
        }[]
      }
      get_monthly_payouts_summary: {
        Args: { p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          delivery_promo_incl_vat: number
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          month: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          sales_incl_vat: number
          tips: number
          uber_fee_incl_vat: number
          year: number
        }[]
      }
      get_monthly_revenue_from_orders: {
        Args: { p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          average_basket: number
          month: number
          order_count: number
          platform: string
          restaurant_id: string
          revenue_ttc: number
          year: number
        }[]
      }
      get_monthly_sales_from_daily: {
        Args: {
          p_period_type?: string
          p_restaurant_ids?: string[]
          p_year: number
        }
        Returns: {
          average_basket: number
          month: number
          order_count: number
          platform: string
          restaurant_id: string
          revenue_ttc: number
          year: number
        }[]
      }
      get_myli_reputation: {
        Args: {
          p_chain_id: string
          p_end: string
          p_include_revenue?: boolean
          p_platform?: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: Json
      }
      get_myli_reputation_coverage: {
        Args: {
          p_chain_id: string
          p_end: string
          p_platform?: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: Json
      }
      get_myli_reputation_revenue: {
        Args: {
          p_chain_id: string
          p_end: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: Json
      }
      get_myli_restaurant_reputation: {
        Args: {
          p_chain_id: string
          p_end: string
          p_platform?: string
          p_restaurant_id: string
          p_start: string
          p_weeks?: number
        }
        Returns: Json
      }
      get_network_cash_revenue: {
        Args: { p_chain_id: string; p_end_date: string; p_start_date: string }
        Returns: {
          days_with_data: number
          prev_days_with_data: number
          prev_total_cash: number
          prev_total_cash_orders: number
          total_cash_ht: number
          total_cash_vat: number
          total_deliveroo: number
          total_deliveroo_orders: number
          total_global: number
          total_global_orders: number
          total_uber: number
          total_uber_orders: number
        }[]
      }
      get_network_cash_revenue_v2: {
        Args: {
          p_chain_id: string
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          days_with_data: number
          prev_days_with_data: number
          prev_total_cash: number
          prev_total_cash_orders: number
          total_cash_ht: number
          total_cash_vat: number
          total_deliveroo: number
          total_deliveroo_orders: number
          total_global: number
          total_global_orders: number
          total_uber: number
          total_uber_orders: number
        }[]
      }
      get_network_deliveroo_summary: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          order_count: number
          restaurant_id: string
          total_payable: number
          total_revenue: number
        }[]
      }
      get_network_dishop_summary: {
        Args: {
          p_chain_id: string
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          avg_basket: number
          by_restaurant: Json
          days_with_data: number
          prev_days_with_data: number
          prev_total_orders: number
          prev_total_revenue: number
          total_orders: number
          total_revenue: number
        }[]
      }
      get_network_orders_summary: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          order_count: number
          restaurant_id: string
          total_item_promo_incl_vat: number
          total_meal_voucher: number
          total_net_payout: number
          total_sales_incl_vat: number
        }[]
      }
      get_network_prep_time_summary: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          avg_avoidable_wait_time: number
          avg_prep_time: number
          avg_total_delivery_time: number
          avoidable_wait_count: number
          delivery_count: number
          prep_count: number
          restaurant_id: string
        }[]
      }
      get_network_ratings_summary: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          avg_rating: number
          platform: string
          restaurant_id: string
          review_count: number
        }[]
      }
      get_offers_analytics: {
        Args: {
          p_end_date?: string
          p_restaurant_ids?: string[]
          p_start_date?: string
        }
        Returns: {
          month_key: string
          promo_orders: number
          restaurant_id: string
          taxed_orders: number
          total_offer_fees: number
          total_orders: number
          total_promo_amount: number
        }[]
      }
      get_or_create_monthly_ai_quota: {
        Args: { p_chain_id: string; p_default_limit?: number }
        Returns: Json
      }
      get_order_counts_for_accuracy: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          hour: number
          hourly_orders: number
          restaurant_id: string
          total_orders: number
          weekday: number
          weekday_orders: number
        }[]
      }
      get_order_errors_summary: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          category: string
          error_lines: number
          error_orders: number
          financial_impact: number
          level: string
          restaurant_id: string
          weekday: number
        }[]
      }
      get_orders_commission_by_fulfillment: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          channel: string
          day: string
          item_promo_incl_vat: number
          order_count: number
          restaurant_id: string
          sales_incl_vat: number
          uber_fee_after_promo_excl_vat: number
          uber_fee_before_promo_excl_vat: number
        }[]
      }
      get_orders_data_source_breakdown: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          data_source: string
          order_count: number
          restaurant_id: string
          revenue: number
        }[]
      }
      get_orders_finance_detail: {
        Args: { p_month: number; p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          delivery_promo_excl_vat: number
          delivery_promo_incl_vat: number
          eco_contribution_charge: number
          eco_contribution_refund: number
          item_promo_excl_vat: number
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          payout_date: string
          price_adjustment_excl_vat: number
          price_adjustment_incl_vat: number
          refund_excl_vat: number
          refund_incl_vat: number
          refund_net: number
          refund_to_customer: number
          refund_uber_cancellation: number
          restaurant_id: string
          sales_excl_vat: number
          sales_incl_vat: number
          tips: number
          uber_fee_after_promo_excl_vat: number
          uber_fee_after_promo_incl_vat: number
          uber_fee_before_promo_excl_vat: number
          uber_fee_promo_excl_vat: number
          vat_refund: number
          vat_uber_fee: number
        }[]
      }
      get_orders_finance_summary: {
        Args: { p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          delivery_promo_incl_vat: number
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          month: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          sales_incl_vat: number
          tips: number
          uber_fee_incl_vat: number
          year: number
        }[]
      }
      get_orders_finance_yearly_detail: {
        Args: { p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          delivery_promo_excl_vat: number
          delivery_promo_incl_vat: number
          eco_contribution_charge: number
          eco_contribution_refund: number
          item_promo_excl_vat: number
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          payout_date: string
          price_adjustment_excl_vat: number
          price_adjustment_incl_vat: number
          refund_excl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          sales_excl_vat: number
          sales_incl_vat: number
          tips: number
          uber_fee_after_promo_excl_vat: number
          uber_fee_after_promo_incl_vat: number
          uber_fee_before_promo_excl_vat: number
          uber_fee_promo_excl_vat: number
          vat_refund: number
          vat_uber_fee: number
        }[]
      }
      get_payout_backfill_queue_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          newest_window: string
          oldest_window: string
          pending_jobs: number
          retro_jobs: number
          running_jobs: number
          throttle_failed_jobs: number
          throttled_jobs: number
        }[]
      }
      get_payouts_consolidation_status: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: {
          coverage_pct: number
          month: number
          orders_total: number
          orders_with_payout_date: number
          stores_pending_auth: number
          year: number
        }[]
      }
      get_payouts_summary_range: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          payout_date: string
          restaurant_id: string
          sales_incl_vat: number
        }[]
      }
      get_prep_time_daily:
        | {
            Args: {
              p_end_date: string
              p_platform?: string
              p_restaurant_ids: string[]
              p_start_date: string
            }
            Returns: {
              avg_prep_time: number
              day: string
              hour: number
              max_prep_time: number
              min_prep_time: number
              order_count: number
              restaurant_id: string
            }[]
          }
        | {
            Args: {
              p_end_date: string
              p_mode?: string
              p_platform?: string
              p_restaurant_ids: string[]
              p_start_date: string
            }
            Returns: {
              avg_prep_time: number
              day: string
              hour: number
              max_prep_time: number
              min_prep_time: number
              order_count: number
              restaurant_id: string
            }[]
          }
      get_product_mix_daily: {
        Args: {
          p_channel: string
          p_days: number
          p_launch: string
          p_products: string[]
          p_restaurant_ids: string[]
        }
        Returns: {
          d: string
          qty_all: number
          qty_sel: number
          rev_all: number
          rev_sel: number
          tickets: number
        }[]
      }
      get_product_mix_diagnostic: {
        Args: {
          p_channel: string
          p_days: number
          p_launch: string
          p_restaurant_ids: string[]
        }
        Returns: {
          product: string
          qty_after: number
          qty_before: number
          rev_after: number
          rev_before: number
        }[]
      }
      get_product_mix_hourly: {
        Args: {
          p_from: string
          p_products: string[]
          p_restaurant_ids: string[]
          p_to: string
        }
        Returns: {
          hour: number
          product: string
          qty: number
          revenue: number
          tickets: number
        }[]
      }
      get_product_mix_hourly_v2: {
        Args: {
          p_chain_id: string
          p_from: string
          p_products: string[]
          p_restaurant_ids: string[]
          p_to: string
        }
        Returns: {
          hour: number
          product: string
          qty: number
          revenue: number
          tickets: number
        }[]
      }
      get_product_mix_totals: {
        Args: {
          p_channel: string
          p_days: number
          p_launch: string
          p_restaurant_ids: string[]
        }
        Returns: {
          rev_after: number
          rev_before: number
          tickets_after: number
          tickets_before: number
        }[]
      }
      get_product_sales_for_period:
        | {
            Args: {
              p_end_date?: string
              p_restaurant_ids?: string[]
              p_start_date?: string
            }
            Returns: {
              item_title: string
              total_quantity: number
            }[]
          }
        | {
            Args: { p_restaurant_ids?: string[]; p_start_date?: string }
            Returns: {
              item_title: string
              total_quantity: number
            }[]
          }
      get_products_by_time_slot: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
          p_top_n?: number
        }
        Returns: {
          percent_of_slot: number
          product_title: string
          quantity: number
          rank: number
          revenue: number
          slot_label: string
          slot_range: string
          slot_total_orders: number
          slot_total_revenue: number
        }[]
      }
      get_profitability_daily: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          day: string
          item_promo_incl_vat: number
          meal_voucher: number
          net_payout: number
          orders_count: number
          payout: number
          restaurant_id: string
          sales: number
        }[]
      }
      get_profitability_monthly: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          day: string
          item_promo_incl_vat: number
          meal_voucher: number
          net_payout: number
          orders_count: number
          payout: number
          restaurant_id: string
          sales: number
        }[]
      }
      get_refund_contestation_funnel: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          contested_won_amount: number
          contested_won_count: number
          net_amount: number
          net_count: number
          refunded_amount: number
          refunded_count: number
        }[]
      }
      get_refund_orders_detail: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          dispute_status: string
          net_refund: number
          order_datetime: string
          order_id: string
          refund_contested_incl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          restaurant_name: string
          uber_order_id: string
        }[]
      }
      get_refunded_orders_count: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          refunded_orders: number
          restaurant_id: string
          total_orders: number
        }[]
      }
      get_restaurant_cash_revenue: {
        Args: { p_chain_id: string; p_end_date: string; p_start_date: string }
        Returns: {
          cash_orders: number
          cash_revenue: number
          cash_revenue_ht: number
          days_with_data: number
          global_revenue: number
          prev_cash_orders: number
          prev_cash_revenue: number
          restaurant_id: string
        }[]
      }
      get_restaurant_cash_revenue_v2: {
        Args: {
          p_chain_id: string
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          cash_orders: number
          cash_revenue: number
          cash_revenue_ht: number
          days_with_data: number
          global_revenue: number
          prev_cash_orders: number
          prev_cash_revenue: number
          restaurant_id: string
        }[]
      }
      get_restaurant_data_source_calendar: {
        Args: {
          p_end_date: string
          p_restaurant_id: string
          p_start_date: string
        }
        Returns: {
          api_count: number
          csv_count: number
          month_start: string
          total_count: number
        }[]
      }
      get_restaurant_local_benchmark: {
        Args: {
          p_end_date: string
          p_restaurant_id: string
          p_start_date: string
        }
        Returns: {
          avg_conversion_rate: number
          avg_visits: number
          city: string
          competitor_count: number
          match_level: string
          postal_code: string
        }[]
      }
      get_restaurant_price_versions: {
        Args: { p_chain_id: string }
        Returns: {
          city: string
          method: string
          restaurant_id: string
          restaurant_name: string
          version: string
        }[]
      }
      get_restaurants_data_source_summary: {
        Args: { p_end_date: string; p_start_date: string }
        Returns: {
          api_count: number
          chain_id: string
          csv_count: number
          months_api_only: number
          months_csv_only: number
          months_mixed: number
          months_with_data: number
          restaurant_id: string
          restaurant_name: string
          uber_store_id: string
        }[]
      }
      get_reviews_overview_stats: {
        Args: {
          p_date_mode?: string
          p_end_date: string
          p_platform: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: Json
      }
      get_splash_onsite_monthly: {
        Args: {
          p_chain_id: string
          p_restaurant_ids?: string[]
          p_year?: number
        }
        Returns: {
          days_count: number
          days_zero: number
          month_num: number
          orders_onsite: number
          restaurant_id: string
          restaurant_name: string
          revenue_onsite_ht: number
          revenue_onsite_ttc: number
          year_bucket: number
        }[]
      }
      get_splash_onsite_monthly_v2: {
        Args: {
          p_chain_id: string
          p_restaurant_ids?: string[]
          p_year?: number
        }
        Returns: Json
      }
      get_splash_platforms_by_restaurant: {
        Args: {
          p_end_date: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          deliveroo_orders: number
          deliveroo_revenue: number
          has_splash: boolean
          restaurant_id: string
          uber_orders: number
          uber_revenue: number
        }[]
      }
      get_splash_stockouts: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          category: string
          duration_minutes: number
          ended_at: string
          is_ongoing: boolean
          item_id: string
          product_name: string
          restaurant_id: string
          restaurant_name: string
          started_at: string
        }[]
      }
      get_total_delivery_time_daily: {
        Args: {
          p_end_date: string
          p_mode?: string
          p_platform?: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          avg_time: number
          day: string
          hour: number
          max_time: number
          min_time: number
          order_count: number
          restaurant_id: string
        }[]
      }
      get_uber_api_access_status: {
        Args: { p_chain_id?: string }
        Returns: {
          chain_id: string
          last_api_order_at: string
          last_refusal_at: string
          refusal_reason: string
          request_id: string
          requested_at: string
          requested_by_name: string
          restaurant_id: string
          status: string
        }[]
      }
      get_uber_available_weeks: {
        Args: { p_chain_id: string }
        Returns: {
          week_end: string
          week_start: string
        }[]
      }
      get_uber_direct_attention_list: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          attribution: string
          created_at_uber: string
          delivery_id: string
          discount_cents: number
          external_id: string
          fee_cents: number
          products_gross_cents: number
          restaurant_id: string
          reste_a_charge_cents: number
          reste_a_charge_max_cents: number
          reste_a_charge_min_cents: number
          total_paid_cents: number
        }[]
      }
      get_uber_direct_cost_summary: {
        Args: { p_end: string; p_restaurant_ids: string[]; p_start: string }
        Returns: {
          courses: number
          courses_livrees: number
          fee_calc_cents: number
          fee_cents: number
          fees_collected_cents: number
          n_a_verifier: number
          n_calcules: number
          n_detail_absent: number
          n_ecart_prix: number
          n_non_apparies: number
          n_produits_prouve: number
          rac_a_verifier_max_cents: number
          rac_a_verifier_min_cents: number
          restaurant_id: string
          reste_a_charge_cents: number
        }[]
      }
      get_uber_one_stats: {
        Args: {
          p_end_date: string
          p_granularity?: string
          p_platform?: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          non_uber_one_count: number
          non_uber_one_prep_count: number
          non_uber_one_prep_sum: number
          non_uber_one_revenue: number
          period_key: string
          restaurant_id: string
          uber_one_count: number
          uber_one_prep_count: number
          uber_one_prep_sum: number
          uber_one_revenue: number
        }[]
      }
      get_unmapped_splash_stores: {
        Args: { p_chain_id: string; p_days?: number }
        Returns: {
          restaurant_splash_id: number
          revenue_ttc: number
          splash_name: string
        }[]
      }
      get_user_role: { Args: Record<PropertyKey, never>; Returns: string }
      get_wait_time_daily: {
        Args: {
          p_end_date: string
          p_mode?: string
          p_platform?: string
          p_restaurant_ids: string[]
          p_start_date: string
        }
        Returns: {
          avg_avoidable_wait: number
          avg_courier_wait: number
          day: string
          hour: number
          orders_with_avoidable: number
          orders_with_courier_wait: number
          restaurant_id: string
          total_orders: number
        }[]
      }
      get_weekly_uber_report: {
        Args: { p_chain_id: string; p_week_end: string; p_week_start: string }
        Returns: Json
      }
      get_yearly_payouts_detail: {
        Args: { p_restaurant_ids?: string[]; p_year: number }
        Returns: {
          delivery_promo_excl_vat: number
          delivery_promo_incl_vat: number
          eco_contribution_charge: number
          eco_contribution_refund: number
          item_promo_excl_vat: number
          item_promo_incl_vat: number
          marketing_fee_adjustment: number
          meal_voucher_amount: number
          net_payout: number
          order_count: number
          other_payments_incl_vat: number
          payout_date: string
          price_adjustment_excl_vat: number
          price_adjustment_incl_vat: number
          refund_excl_vat: number
          refund_incl_vat: number
          restaurant_id: string
          sales_excl_vat: number
          sales_incl_vat: number
          tips: number
          uber_fee_after_promo_excl_vat: number
          uber_fee_after_promo_incl_vat: number
          uber_fee_before_promo_excl_vat: number
          uber_fee_promo_excl_vat: number
          vat_refund: number
          vat_uber_fee: number
        }[]
      }
      import_channel_restaurant_prices: {
        Args: { p_chain_id: string; p_rows: Json }
        Returns: number
      }
      import_instore_restaurant_prices: {
        Args: { p_chain_id: string; p_rows: Json }
        Returns: number
      }
      import_payout_adjustment_lines: {
        Args: { p_rows: Json }
        Returns: number
      }
      increment_ai_quota: {
        Args: { p_chain_id: string; p_cost_usd?: number }
        Returns: Json
      }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      mark_cross_report_payout_duplicates: {
        Args: { p_payout_refs: string[]; p_restaurant_ids: string[] }
        Returns: {
          category: string
          marked: number
        }[]
      }
      mark_uber_live_orders_consolidated: {
        Args: { _date_paris: string; _restaurant_id: string }
        Returns: number
      }
      mijo_classement: {
        Args: {
          p_chain_id: string
          p_end: string
          p_limite?: number
          p_metrique: string
          p_ordre?: string
          p_start: string
        }
        Returns: {
          ca: number
          commandes: number
          rentabilite_pct: number
          restaurant: string
          versement: number
        }[]
      }
      mijo_daily_base: {
        Args: {
          p_canal: string
          p_chain_id: string
          p_end: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: {
          ca: number
          canal: string
          commandes: number
          day: string
          restaurant_id: string
          versement: number
        }[]
      }
      mijo_evolution_mensuelle: {
        Args: {
          p_canal?: string
          p_chain_id: string
          p_end: string
          p_restaurant_ids?: string[]
          p_start: string
        }
        Returns: {
          ca: number
          canal: string
          commandes: number
          mois: string
          rentabilite_pct: number
          versement: number
        }[]
      }
      mijo_kpis_periode: {
        Args: {
          p_canal?: string
          p_chain_id: string
          p_end: string
          p_restaurant_ids?: string[]
          p_start: string
        }
        Returns: {
          ca: number
          canal: string
          commandes: number
          rentabilite_pct: number
          versement: number
        }[]
      }
      mijo_resolve_restaurants: {
        Args: { p_chain_id: string; p_name: string }
        Returns: {
          id: string
          name: string
        }[]
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      myli_finish_backfill: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      myli_match_locations: { Args: Record<PropertyKey, never>; Returns: Json }
      myli_norm: { Args: { t: string }; Returns: string }
      myli_rating_alert: {
        Args: {
          p_before: number
          p_before_count: number
          p_count: number
          p_recent: number
        }
        Returns: boolean
      }
      myli_rating_snapshot: {
        Args: {
          p_chain_id: string
          p_end: string
          p_platform?: string
          p_restaurant_ids: string[]
          p_start: string
        }
        Returns: {
          five_pct: number
          n1_count: number
          n1_score: number
          name: string
          negative_pct: number
          previous_count: number
          previous_score: number
          restaurant_id: string
          review_count: number
          score: number
        }[]
      }
      myli_reputation_scope: {
        Args: { p_chain_id: string; p_restaurant_ids: string[] }
        Returns: string[]
      }
      myli_theme_alert: {
        Args: { p_before: number; p_recent: number }
        Returns: boolean
      }
      myli_theme_family: { Args: { p_category: string }; Returns: string }
      myli_theme_mentions: {
        Args: { p_absa: Json }
        Returns: {
          family: string
          sentiment: string
        }[]
      }
      myli_update_absa: {
        Args: { p_group: number; p_rows: Json }
        Returns: number
      }
      norm_product_name: { Args: { t: string }; Returns: string }
      normalize_city_name: { Args: { input: string }; Returns: string }
      normalize_resto_name: { Args: { input: string }; Returns: string }
      ods_backfill_step: { Args: Record<PropertyKey, never>; Returns: string }
      ods_business_day: { Args: { ts: string }; Returns: string }
      ods_ht_backfill_step: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      ods_nightly: { Args: Record<PropertyKey, never>; Returns: undefined }
      ods_recompute_pairs: { Args: { p_pairs: Json }; Returns: undefined }
      ods_recompute_range: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: undefined
      }
      ods_source_recompute_range: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: undefined
      }
      ohds_backfill_step: { Args: Record<PropertyKey, never>; Returns: string }
      ohds_nightly: { Args: Record<PropertyKey, never>; Returns: undefined }
      ohds_recompute_pairs: { Args: { p_pairs: Json }; Returns: undefined }
      ohds_recompute_range: {
        Args: { p_end: string; p_restaurant_ids?: string[]; p_start: string }
        Returns: undefined
      }
      parse_uber_csv_date: { Args: { _value: string }; Returns: string }
      parse_uber_csv_numeric: { Args: { _value: string }; Returns: number }
      payout_line_was_eco: { Args: { p_line_id: string }; Returns: boolean }
      payout_raw_autres_frais_total: {
        Args: { p_payout_ref: string; p_restaurant_id: string }
        Returns: number
      }
      payout_raw_num: {
        Args: { p_long: string; p_raw: Json; p_short: string }
        Returns: number
      }
      payout_reporting_family: {
        Args: { p_category: string; p_description: string }
        Returns: string
      }
      payout_wave_finish: { Args: { p_token: string }; Returns: undefined }
      payout_wave_lock: { Args: { p_token: string }; Returns: boolean }
      pick_next_backfill_job: {
        Args: { p_limit?: number }
        Returns: {
          attempts: number
          job_id: string
          month_end: string
          month_start: string
          report_type: string
          restaurant_id: string
          restaurant_name: string
          uber_store_id: string
          vague: number
        }[]
      }
      promote_concordant_payout: {
        Args: {
          p_evidence: string
          p_payout_reference_id: string
          p_restaurant_id: string
          p_source_complete: boolean
        }
        Returns: undefined
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      rebuild_chataigne_daily_from_orders: {
        Args: {
          p_chain_id: string
          p_end: string
          p_location_ids?: string[]
          p_start: string
        }
        Returns: number
      }
      reclassify_small_payout_lines: {
        Args: { p_restaurant_ids?: string[] }
        Returns: {
          lines: number
          rule: string
        }[]
      }
      refresh_caisse_product_names_mv: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      refresh_caisse_rollups: {
        Args: { p_from: string; p_restaurant_id: string; p_to: string }
        Returns: undefined
      }
      refresh_caisse_ticket_integrity: {
        Args: { p_from: string; p_to: string }
        Returns: number
      }
      refresh_refund_daily_cache: {
        Args: {
          p_end_date: string
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: number
      }
      refresh_restaurant_channel_dates: {
        Args: { p_restaurant_ids?: string[] }
        Returns: number
      }
      refresh_restaurant_first_activity: {
        Args: { p_restaurant_ids?: string[] }
        Returns: number
      }
      refresh_uber_direct_cost_mv: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      requeue_current_month_splash_deleted: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      requeue_incomplete_caisse_months: {
        Args: { p_lookback_days?: number; p_threshold?: number }
        Returns: number
      }
      requeue_recent_splash_tickets: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reset_pg_stat_statements: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reset_stale_backfill_jobs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      resync_live_tag_all_restaurants: {
        Args: Record<PropertyKey, never>
        Returns: {
          restaurant_id: string
          restaurant_name: string
          retagged_count: number
          status: string
        }[]
      }
      resync_live_tag_restaurants: {
        Args: { p_restaurant_ids?: string[] }
        Returns: {
          message: string
          restaurant_id: string
          restaurant_name: string
          retagged_count: number
          status: string
        }[]
      }
      seed_backfill_jobs: {
        Args: {
          p_end_date: string
          p_report_types?: string[]
          p_restaurant_ids?: string[]
          p_start_date: string
        }
        Returns: {
          inserted_count: number
          skipped_count: number
        }[]
      }
      set_channel_restaurant_price: {
        Args: {
          p_channel: string
          p_price: number
          p_product_key: string
          p_product_label: string
          p_restaurant_id: string
        }
        Returns: undefined
      }
      set_chataigne_product_mapping: {
        Args: {
          p_caisse_name_norm: string
          p_chain_id: string
          p_chataigne_name_norm: string
          p_restaurant_id?: string
        }
        Returns: undefined
      }
      set_instore_grid_price: {
        Args: {
          p_chain_id: string
          p_price: number
          p_product_key: string
          p_version: string
        }
        Returns: undefined
      }
      set_instore_restaurant_price: {
        Args: {
          p_price: number
          p_product_key: string
          p_product_label: string
          p_restaurant_id: string
        }
        Returns: undefined
      }
      set_restaurant_price_version: {
        Args: { p_restaurant_id: string; p_version: string }
        Returns: undefined
      }
      splash_backfill_pick_batch: {
        Args: { p_batch_size?: number }
        Returns: {
          attempts: number
          chain_id: string
          connection_id: string
          id: string
          month: number
          restaurant_name: string
          restaurant_splash_id: number
          year: number
        }[]
      }
      splash_backfill_progress: {
        Args: { p_chain_id: string }
        Returns: {
          done: number
          error: number
          latest_completed: string
          oldest_pending_created: string
          pending: number
          running: number
          total: number
        }[]
      }
      splash_backfill_reset_stuck: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      splash_duplicate_mappings: {
        Args: { p_chain_id: string }
        Returns: {
          days_count: number
          first_sale: string
          is_not_applicable: boolean
          last_sale: string
          order_count: number
          restaurant_id: string
          restaurant_name: string
          restaurant_splash_id: number
          revenue_ttc: number
          splash_name: string
        }[]
      }
      splash_mapping_overview: {
        Args: { p_chain_id: string }
        Returns: {
          duplicate_splash_ids: number[]
          is_mapped: boolean
          restaurant_id: string
          restaurant_name: string
          restaurant_splash_id: number
          splash_name: string
        }[]
      }
      splash360_auto_map_restaurants: {
        Args: Record<PropertyKey, never>
        Returns: {
          matched_count: number
          total_count: number
          unmatched_count: number
        }[]
      }
      splash360_reset_stuck_runs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      stage_payout_adjustment_lines: { Args: { p_rows: Json }; Returns: number }
      uber_direct_promo_target: { Args: { _name: string }; Returns: string }
      uber_direct_resync_stop: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      unaccent: { Args: { "": string }; Returns: string }
      update_splash_mapping: {
        Args: { p_restaurant_id: string; p_splash_id: number }
        Returns: undefined
      }
      update_uber_commission_rates: {
        Args: Record<PropertyKey, never>
        Returns: {
          new_rate: number
          old_rate: number
          payout_count: number
          restaurant_id: string
          restaurant_name: string
        }[]
      }
      user_has_chain_access: { Args: { p_chain_id: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
