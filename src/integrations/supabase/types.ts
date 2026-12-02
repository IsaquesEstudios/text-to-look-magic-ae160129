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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      account_deletion_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          status?: string
        }
        Relationships: []
      }
      auction_deposits: {
        Row: {
          amount: number
          auction_id: string
          created_at: string
          id: string
          service_fee: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          auction_id: string
          created_at?: string
          id?: string
          service_fee?: number
          user_id: string
        }
        Update: {
          amount?: number
          auction_id?: string
          created_at?: string
          id?: string
          service_fee?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_deposits_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_items: {
        Row: {
          auction_id: string
          cover_image_url: string | null
          created_at: string
          description: string | null
          estimated_auction_value: number | null
          estimated_renovation_cost: number | null
          estimated_sale_value: number | null
          estimated_timeline: string | null
          gallery_images: string[] | null
          id: string
          image_url: string | null
          location: string | null
          property_id: string | null
          state_code: string | null
          status: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          estimated_auction_value?: number | null
          estimated_renovation_cost?: number | null
          estimated_sale_value?: number | null
          estimated_timeline?: string | null
          gallery_images?: string[] | null
          id?: string
          image_url?: string | null
          location?: string | null
          property_id?: string | null
          state_code?: string | null
          status?: string | null
          title: string
          type?: string
        }
        Update: {
          auction_id?: string
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          estimated_auction_value?: number | null
          estimated_renovation_cost?: number | null
          estimated_sale_value?: number | null
          estimated_timeline?: string | null
          gallery_images?: string[] | null
          id?: string
          image_url?: string | null
          location?: string | null
          property_id?: string | null
          state_code?: string | null
          status?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_items_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_items_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      auction_reads: {
        Row: {
          id: string
          last_read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          last_read_at?: string
          user_id?: string
        }
        Relationships: []
      }
      auctions: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          scheduled_start: string
          status: string
          title: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          scheduled_start: string
          status?: string
          title: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          scheduled_start?: string
          status?: string
          title?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string | null
          category: string | null
          content: string | null
          created_at: string
          excerpt: string | null
          id: string
          image_url: string | null
          language: string
          published_at: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          category?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          language: string
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string | null
          category?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          language?: string
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          admin_signed_at: string | null
          created_at: string
          id: string
          pdf_url: string
          title: string
          updated_at: string
          user_id: string
          user_signed_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_signed_at?: string | null
          created_at?: string
          id?: string
          pdf_url: string
          title: string
          updated_at?: string
          user_id: string
          user_signed_at?: string | null
        }
        Update: {
          admin_signed_at?: string | null
          created_at?: string
          id?: string
          pdf_url?: string
          title?: string
          updated_at?: string
          user_id?: string
          user_signed_at?: string | null
        }
        Relationships: []
      }
      credit_transactions: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          type?: string
          user_id?: string
        }
        Relationships: []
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
      login_attempts: {
        Row: {
          attempted_at: string
          email: string
          id: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          email: string
          id?: string
          success?: boolean
        }
        Update: {
          attempted_at?: string
          email?: string
          id?: string
          success?: boolean
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address_city: string | null
          address_complement: string | null
          address_neighborhood: string | null
          address_number: string | null
          address_state: string | null
          address_street: string | null
          avatar_url: string | null
          country: string | null
          created_at: string
          credits: number
          ein: string | null
          full_name: string | null
          id: string
          itin_ssn: string | null
          passport: string | null
          person_type: string | null
          phone: string | null
          postal_code: string | null
          preferred_language: string
          registration_dismissed: boolean
          status: string
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address_city?: string | null
          address_complement?: string | null
          address_neighborhood?: string | null
          address_number?: string | null
          address_state?: string | null
          address_street?: string | null
          avatar_url?: string | null
          country?: string | null
          created_at?: string
          credits?: number
          ein?: string | null
          full_name?: string | null
          id?: string
          itin_ssn?: string | null
          passport?: string | null
          person_type?: string | null
          phone?: string | null
          postal_code?: string | null
          preferred_language?: string
          registration_dismissed?: boolean
          status?: string
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          address_city?: string | null
          address_complement?: string | null
          address_neighborhood?: string | null
          address_number?: string | null
          address_state?: string | null
          address_street?: string | null
          avatar_url?: string | null
          country?: string | null
          created_at?: string
          credits?: number
          ein?: string | null
          full_name?: string | null
          id?: string
          itin_ssn?: string | null
          passport?: string | null
          person_type?: string | null
          phone?: string | null
          postal_code?: string | null
          preferred_language?: string
          registration_dismissed?: boolean
          status?: string
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      properties: {
        Row: {
          actual_purchase_value: number | null
          actual_renovation_value: number | null
          available_shares: number
          broker_commission: number
          cover_image_url: string | null
          created_at: string
          created_by: string
          default_tax_rate: number | null
          doc_commission_rate: number
          estimated_auction_value: number | null
          estimated_renovation_cost: number | null
          estimated_return_pct: number
          estimated_sale_value: number | null
          estimated_timeline: string | null
          id: string
          location: string
          purchase_price: number
          sale_discovery_fee: number
          sale_doc_cost: number
          share_price: number
          state_code: string | null
          status: string
          title: string
          total_shares: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_purchase_value?: number | null
          actual_renovation_value?: number | null
          available_shares?: number
          broker_commission?: number
          cover_image_url?: string | null
          created_at?: string
          created_by: string
          default_tax_rate?: number | null
          doc_commission_rate?: number
          estimated_auction_value?: number | null
          estimated_renovation_cost?: number | null
          estimated_return_pct?: number
          estimated_sale_value?: number | null
          estimated_timeline?: string | null
          id?: string
          location: string
          purchase_price: number
          sale_discovery_fee?: number
          sale_doc_cost?: number
          share_price: number
          state_code?: string | null
          status?: string
          title: string
          total_shares?: number
          type: string
          updated_at?: string
        }
        Update: {
          actual_purchase_value?: number | null
          actual_renovation_value?: number | null
          available_shares?: number
          broker_commission?: number
          cover_image_url?: string | null
          created_at?: string
          created_by?: string
          default_tax_rate?: number | null
          doc_commission_rate?: number
          estimated_auction_value?: number | null
          estimated_renovation_cost?: number | null
          estimated_return_pct?: number
          estimated_sale_value?: number | null
          estimated_timeline?: string | null
          id?: string
          location?: string
          purchase_price?: number
          sale_discovery_fee?: number
          sale_doc_cost?: number
          share_price?: number
          state_code?: string | null
          status?: string
          title?: string
          total_shares?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      property_expense_reads: {
        Row: {
          id: string
          last_read_at: string
          property_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_read_at?: string
          property_id: string
          user_id: string
        }
        Update: {
          id?: string
          last_read_at?: string
          property_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_expense_reads_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_expenses: {
        Row: {
          category: string
          created_at: string
          id: string
          month: string | null
          price: number
          product: string
          property_id: string
          quantity: number
          state_code: string | null
          tax_rate: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          month?: string | null
          price: number
          product: string
          property_id: string
          quantity?: number
          state_code?: string | null
          tax_rate?: number | null
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          month?: string | null
          price?: number
          product?: string
          property_id?: string
          quantity?: number
          state_code?: string | null
          tax_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "property_expenses_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_images: {
        Row: {
          created_at: string
          id: string
          image_url: string
          property_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          property_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          property_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "property_images_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_message_reads: {
        Row: {
          id: string
          last_read_at: string
          property_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_read_at?: string
          property_id: string
          user_id: string
        }
        Update: {
          id?: string
          last_read_at?: string
          property_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_message_reads_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_messages: {
        Row: {
          content: string | null
          created_at: string
          id: string
          media_type: string | null
          media_url: string | null
          property_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          property_id: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          property_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_messages_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      shares: {
        Row: {
          amount_paid: number
          fee_profit_rate: number
          fee_renovation: number
          fee_sales: number
          fee_service: number
          id: string
          investment_plan: string
          phase: string
          phase_fee: number
          property_id: string
          purchased_at: string
          quantity: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid: number
          fee_profit_rate?: number
          fee_renovation?: number
          fee_sales?: number
          fee_service?: number
          id?: string
          investment_plan?: string
          phase?: string
          phase_fee?: number
          property_id: string
          purchased_at?: string
          quantity?: number
          user_id: string
        }
        Update: {
          amount_paid?: number
          fee_profit_rate?: number
          fee_renovation?: number
          fee_sales?: number
          fee_service?: number
          id?: string
          investment_plan?: string
          phase?: string
          phase_fee?: number
          property_id?: string
          purchased_at?: string
          quantity?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shares_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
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
      system_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      us_state_taxes: {
        Row: {
          id: string
          state_code: string
          state_name: string
          tax_rate: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          state_code: string
          state_name: string
          tax_rate?: number
        }
        Update: {
          id?: string
          state_code?: string
          state_name?: string
          tax_rate?: number
        }
        Relationships: []
      }
      user_payment_images: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string
          type: string
          uploaded_by: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url: string
          type: string
          uploaded_by: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string
          type?: string
          uploaded_by?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_create_auction_deposit: {
        Args: {
          p_amount: number
          p_auction_id: string
          p_auction_title: string
          p_user_id: string
        }
        Returns: undefined
      }
      admin_delete_property: {
        Args: { p_property_id: string }
        Returns: undefined
      }
      admin_link_investor_phase: {
        Args: {
          p_amount: number
          p_fee: number
          p_phase: string
          p_property_id: string
          p_user_id: string
        }
        Returns: undefined
      }
      admin_link_investor_to_property: {
        Args: {
          p_amount: number
          p_fee_profit_rate?: number
          p_fee_renovation?: number
          p_fee_sales?: number
          p_fee_service?: number
          p_property_id: string
          p_property_title: string
          p_user_id: string
        }
        Returns: undefined
      }
      admin_remove_share: { Args: { p_share_id: string }; Returns: undefined }
      admin_unlink_investor: {
        Args: { p_property_id: string; p_user_id: string }
        Returns: undefined
      }
      admin_update_share_amount: {
        Args: { p_new_amount: number; p_share_id: string }
        Returns: undefined
      }
      admin_update_share_phase: {
        Args: { p_fee: number; p_new_amount: number; p_share_id: string }
        Returns: undefined
      }
      auto_finish_expired_auctions: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      check_login_rate_limit: { Args: { p_email: string }; Returns: boolean }
      check_name_available: { Args: { p_name: string }; Returns: boolean }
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
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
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
      process_auction_deposit: {
        Args: {
          p_amount: number
          p_auction_id: string
          p_auction_title: string
          p_user_id: string
        }
        Returns: undefined
      }
      property_has_investors: { Args: { prop_id: string }; Returns: boolean }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      record_login_attempt: {
        Args: { p_email: string; p_success: boolean }
        Returns: undefined
      }
      refund_auction_deposit: {
        Args: { p_deposit_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
