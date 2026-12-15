export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      event_admins: {
        Row: {
          event_id: string
          role: Database['public']['Enums']['event_admin_role']
          user_id: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          role: Database['public']['Enums']['event_admin_role']
          user_id: string
        }
        Update: {
          event_id?: string
          role?: Database['public']['Enums']['event_admin_role']
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'event_admins_event_id_fkey'
            columns: ['event_id']
            isOneToOne: false
            referencedRelation: 'events'
            referencedColumns: ['id']
          },
        ]
      }
      events: {
        Row: {
          couple_display_name: string
          id: string
          invitation_expires_at: string | null
          rsvp_deadline_at: string | null
          slug: string
          starts_at: string | null
          timezone: string
          web_rsvp_policy: string
        }
        ComputedFields: never
        Insert: {
          couple_display_name: string
          id?: string
          invitation_expires_at?: string | null
          rsvp_deadline_at?: string | null
          slug: string
          starts_at?: string | null
          timezone?: string
          web_rsvp_policy?: string
        }
        Update: {
          couple_display_name?: string
          id?: string
          invitation_expires_at?: string | null
          rsvp_deadline_at?: string | null
          slug?: string
          starts_at?: string | null
          timezone?: string
          web_rsvp_policy?: string
        }
        Relationships: []
      }
      invitation_operations: {
        Row: {
          action: string
          actor_id: string | null
          affected: number
          batch_key: string | null
          created_at: string
          event_id: string
          invitation_id: string | null
          revision: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          affected: number
          batch_key?: string | null
          created_at?: string
          event_id: string
          invitation_id?: string | null
          revision: number
        }
        Update: {
          action?: string
          actor_id?: string | null
          affected?: number
          batch_key?: string | null
          created_at?: string
          event_id?: string
          invitation_id?: string | null
          revision?: number
        }
        Relationships: [
          {
            foreignKeyName: 'invitation_operations_event_id_fkey'
            columns: ['event_id']
            isOneToOne: false
            referencedRelation: 'events'
            referencedColumns: ['id']
          },
        ]
      }
      invitations: {
        Row: {
          active: boolean
          created_at: string
          display_name: string
          event_id: string
          id: string
          reserved_passes: number
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          display_name: string
          event_id: string
          id?: string
          reserved_passes: number
          token_hash: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          display_name?: string
          event_id?: string
          id?: string
          reserved_passes?: number
          token_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'invitations_event_id_fkey'
            columns: ['event_id']
            isOneToOne: false
            referencedRelation: 'events'
            referencedColumns: ['id']
          },
        ]
      }
      rsvp_history: {
        Row: {
          actor_id: string | null
          created_at: string
          id: string
          invitation_id: string
          new_count: number | null
          new_status: Database['public']['Enums']['rsvp_status']
          old_count: number | null
          old_status: Database['public']['Enums']['rsvp_status'] | null
          source: Database['public']['Enums']['rsvp_source']
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          id?: string
          invitation_id: string
          new_count?: number | null
          new_status: Database['public']['Enums']['rsvp_status']
          old_count?: number | null
          old_status?: Database['public']['Enums']['rsvp_status'] | null
          source: Database['public']['Enums']['rsvp_source']
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          id?: string
          invitation_id?: string
          new_count?: number | null
          new_status?: Database['public']['Enums']['rsvp_status']
          old_count?: number | null
          old_status?: Database['public']['Enums']['rsvp_status'] | null
          source?: Database['public']['Enums']['rsvp_source']
        }
        Relationships: [
          {
            foreignKeyName: 'rsvp_history_invitation_id_fkey'
            columns: ['invitation_id']
            isOneToOne: false
            referencedRelation: 'invitations'
            referencedColumns: ['id']
          },
        ]
      }
      rsvp_reviews: {
        Row: {
          expected_version: number
          invitation_id: string
          proposed_count: number
          requested_at: string
          requested_by: string | null
        }
        ComputedFields: never
        Insert: {
          expected_version: number
          invitation_id: string
          proposed_count: number
          requested_at?: string
          requested_by?: string | null
        }
        Update: {
          expected_version?: number
          invitation_id?: string
          proposed_count?: number
          requested_at?: string
          requested_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'rsvp_reviews_invitation_id_fkey'
            columns: ['invitation_id']
            isOneToOne: false
            referencedRelation: 'invitations'
            referencedColumns: ['id']
          },
        ]
      }
      rsvps: {
        Row: {
          attendee_count: number | null
          invitation_id: string
          source: Database['public']['Enums']['rsvp_source']
          status: Database['public']['Enums']['rsvp_status']
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          attendee_count?: number | null
          invitation_id: string
          source: Database['public']['Enums']['rsvp_source']
          status?: Database['public']['Enums']['rsvp_status']
          updated_at?: string
          version?: number
        }
        Update: {
          attendee_count?: number | null
          invitation_id?: string
          source?: Database['public']['Enums']['rsvp_source']
          status?: Database['public']['Enums']['rsvp_status']
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: 'rsvps_invitation_id_fkey'
            columns: ['invitation_id']
            isOneToOne: true
            referencedRelation: 'invitations'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_rsvp: {
        Args: {
          p_action: string
          p_actor_id: string
          p_attendee_count: number
          p_event_id: string
          p_expected_version: number
          p_invitation_id: string
          p_status: Database['public']['Enums']['rsvp_status']
          p_token_hash: string
        }
        Returns: Json
      }
      attendance_snapshot: {
        Args: { p_actor: string; p_event: string; p_export: boolean }
        Returns: Json
      }
      consume_invitation_access: {
        Args: { p_client_key: string }
        Returns: boolean
      }
      manage_invitations: {
        Args: {
          p_action: string
          p_actor: string
          p_event: string
          p_input: Json
        }
        Returns: Json
      }
      record_whatsapp_rsvp: {
        Args: {
          p_action: string
          p_actor_id: string
          p_attendee_count: number
          p_event_id: string
          p_expected_version: number
          p_invitation_id: string
          p_status: Database['public']['Enums']['rsvp_status']
        }
        Returns: Json
      }
      resolve_invitation: {
        Args: { p_event_id: string; p_token_hash: string }
        Returns: {
          display_name: string
          reserved_passes: number
        }[]
      }
      resolve_invitation_with_rsvp: {
        Args: { p_event_id: string; p_token_hash: string }
        Returns: {
          display_name: string
          reply: Json
          reserved_passes: number
        }[]
      }
      rotate_invitation_token: {
        Args: {
          p_event_id: string
          p_expected_hash: string
          p_invitation_id: string
          p_new_hash: string
        }
        Returns: boolean
      }
      rsvp_open: {
        Args: { checked_at: string; deadline: string }
        Returns: boolean
      }
      submit_web_rsvp: {
        Args: {
          p_attendee_count: number
          p_event_id: string
          p_expected_version: number
          p_status: Database['public']['Enums']['rsvp_status']
          p_token_hash: string
        }
        Returns: Json
      }
    }
    Enums: {
      event_admin_role: 'admin' | 'operator'
      rsvp_source: 'web' | 'whatsapp' | 'admin'
      rsvp_status: 'pending' | 'confirmed' | 'declined'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      event_admin_role: ['admin', 'operator'],
      rsvp_source: ['web', 'whatsapp', 'admin'],
      rsvp_status: ['pending', 'confirmed', 'declined'],
    },
  },
} as const
