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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      _mig_parts: {
        Row: {
          chunk: string | null
          i: number
          mig: string
        }
        ComputedFields: never
        Insert: {
          chunk?: string | null
          i: number
          mig: string
        }
        Update: {
          chunk?: string | null
          i?: number
          mig?: string
        }
        Relationships: []
      }
      admin_activity_log: {
        Row: {
          action: string
          admin_id: string
          created_at: string | null
          details: Json | null
          id: string
          target_teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id: string
          created_at?: string | null
          details?: Json | null
          id?: string
          target_teacher_id?: string | null
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          target_teacher_id?: string | null
        }
        Relationships: []
      }
      app_internal_config: {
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
      attention_reads: {
        Row: {
          actor_key: string
          actor_type: string
          created_at: string
          id: string
          last_seen_at: string
          student_id: string | null
          subject_id: string
          surface: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor_key: string
          actor_type: string
          created_at?: string
          id?: string
          last_seen_at?: string
          student_id?: string | null
          subject_id?: string
          surface: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          actor_key?: string
          actor_type?: string
          created_at?: string
          id?: string
          last_seen_at?: string
          student_id?: string | null
          subject_id?: string
          surface?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      billing_charge_audit: {
        Row: {
          created_at: string
          detail: NonNullable<Json>
          id: string
          outcome: string
          reason: string
          source: string
          teacher_id: string | null
          worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
          outcome: string
          reason: string
          source: string
          teacher_id?: string | null
          worksheet_id?: string | null
        }
        Update: {
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
          outcome?: string
          reason?: string
          source?: string
          teacher_id?: string | null
          worksheet_id?: string | null
        }
        Relationships: []
      }
      billing_free_windows: {
        Row: {
          created_at: string
          ends_at: string
          is_active: boolean
          label: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at: string
          is_active?: boolean
          label: string
          starts_at: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          is_active?: boolean
          label?: string
          starts_at?: string
        }
        Relationships: []
      }
      bug_reports: {
        Row: {
          admin_note: string | null
          attachment_paths: string[]
          console_errors: NonNullable<Json>
          created_at: string
          description: string
          email_error: string | null
          email_status: string
          id: string
          page_url: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          teacher_id: string
          title: string
          updated_at: string
          user_agent: string | null
          viewport: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          attachment_paths?: string[]
          console_errors?: NonNullable<Json>
          created_at?: string
          description: string
          email_error?: string | null
          email_status?: string
          id?: string
          page_url?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          teacher_id: string
          title: string
          updated_at?: string
          user_agent?: string | null
          viewport?: string | null
        }
        Update: {
          admin_note?: string | null
          attachment_paths?: string[]
          console_errors?: NonNullable<Json>
          created_at?: string
          description?: string
          email_error?: string | null
          email_status?: string
          id?: string
          page_url?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          teacher_id?: string
          title?: string
          updated_at?: string
          user_agent?: string | null
          viewport?: string | null
        }
        Relationships: []
      }
      calendar_gcal_tokens: {
        Row: {
          access_token: string
          created_at: string | null
          gcal_calendar_id: string | null
          id: string
          refresh_token: string
          teacher_id: string
          token_expires_at: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string | null
          gcal_calendar_id?: string | null
          id?: string
          refresh_token: string
          teacher_id: string
          token_expires_at: string
          updated_at?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string | null
          gcal_calendar_id?: string | null
          id?: string
          refresh_token?: string
          teacher_id?: string
          token_expires_at?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_gcal_tokens_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          is_resolved: boolean
          message: string
          metadata: Json | null
          notification_type: string
          resolved_action: string | null
          slot_id: string | null
          student_name: string | null
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          is_resolved?: boolean
          message: string
          metadata?: Json | null
          notification_type: string
          resolved_action?: string | null
          slot_id?: string | null
          student_name?: string | null
          teacher_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          is_resolved?: boolean
          message?: string
          metadata?: Json | null
          notification_type?: string
          resolved_action?: string | null
          slot_id?: string | null
          student_name?: string | null
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_notifications_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "calendar_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_notifications_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_payment_records: {
        Row: {
          amount: number
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          currency: string
          id: string
          is_confirmed: boolean
          lessons_count: number | null
          notes: string | null
          payment_date: string | null
          payment_method: string | null
          payment_type: string
          slot_id: string | null
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          currency?: string
          id?: string
          is_confirmed?: boolean
          lessons_count?: number | null
          notes?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_type?: string
          slot_id?: string | null
          student_id: string
          teacher_id: string
        }
        Update: {
          amount?: number
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          currency?: string
          id?: string
          is_confirmed?: boolean
          lessons_count?: number | null
          notes?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_type?: string
          slot_id?: string | null
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_payment_records_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "calendar_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_payment_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_payment_records_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_recurrence_rules: {
        Row: {
          auto_generate_weeks_ahead: number
          created_at: string
          day_of_week: number
          effective_from: string
          effective_until: string | null
          end_time: string
          id: string
          is_active: boolean
          start_time: string
          student_id: string | null
          teacher_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          auto_generate_weeks_ahead?: number
          created_at?: string
          day_of_week: number
          effective_from?: string
          effective_until?: string | null
          end_time: string
          id?: string
          is_active?: boolean
          start_time: string
          student_id?: string | null
          teacher_id: string
          title?: string | null
        }
        Update: {
          auto_generate_weeks_ahead?: number
          created_at?: string
          day_of_week?: number
          effective_from?: string
          effective_until?: string | null
          end_time?: string
          id?: string
          is_active?: boolean
          start_time?: string
          student_id?: string | null
          teacher_id?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_recurrence_rules_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_recurrence_rules_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_settings: {
        Row: {
          allow_student_reschedule: boolean
          auto_create_meet_link: boolean | null
          auto_create_student_meeting_link: boolean
          buffer_minutes: number
          created_at: string
          currency: string | null
          default_booking_mode: string
          default_lesson_duration_minutes: number
          default_lesson_price: number | null
          default_meeting_link: string | null
          display_end_hour: number
          display_start_hour: number
          enforce_slot_limit: boolean
          gcal_color_available: string | null
          gcal_color_booked: string | null
          gcal_color_completed: string | null
          gcal_color_no_show: string | null
          gcal_color_pending: string | null
          gcal_default_color: string | null
          gcal_default_reminder_minutes: number | null
          gcal_integration_enabled: boolean
          gcal_on_cancel_action: string | null
          gcal_sync_available_new: boolean | null
          gcal_sync_available_on_cancel: boolean | null
          gcal_sync_booked: boolean | null
          gcal_sync_mode: string | null
          gcal_sync_pending: boolean | null
          hub_token: string | null
          id: string
          max_slots_per_student_per_week: number | null
          min_cancellation_hours: number | null
          notify_email_on_booking: boolean
          notify_email_on_cancellation: boolean
          notify_email_on_confirmation: boolean
          notify_email_on_lesson_created: boolean
          notify_email_on_rejection: boolean
          notify_email_on_reschedule: boolean
          notify_on_booking: boolean
          notify_on_cancellation: boolean
          notify_payment_reminder: boolean
          notify_student_reminder_hours: number | null
          payment_tracking_enabled: boolean
          public_calendar_enabled: boolean
          public_calendar_slug: string | null
          public_calendar_token: string | null
          teacher_id: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_student_reschedule?: boolean
          auto_create_meet_link?: boolean | null
          auto_create_student_meeting_link?: boolean
          buffer_minutes?: number
          created_at?: string
          currency?: string | null
          default_booking_mode?: string
          default_lesson_duration_minutes?: number
          default_lesson_price?: number | null
          default_meeting_link?: string | null
          display_end_hour?: number
          display_start_hour?: number
          enforce_slot_limit?: boolean
          gcal_color_available?: string | null
          gcal_color_booked?: string | null
          gcal_color_completed?: string | null
          gcal_color_no_show?: string | null
          gcal_color_pending?: string | null
          gcal_default_color?: string | null
          gcal_default_reminder_minutes?: number | null
          gcal_integration_enabled?: boolean
          gcal_on_cancel_action?: string | null
          gcal_sync_available_new?: boolean | null
          gcal_sync_available_on_cancel?: boolean | null
          gcal_sync_booked?: boolean | null
          gcal_sync_mode?: string | null
          gcal_sync_pending?: boolean | null
          hub_token?: string | null
          id?: string
          max_slots_per_student_per_week?: number | null
          min_cancellation_hours?: number | null
          notify_email_on_booking?: boolean
          notify_email_on_cancellation?: boolean
          notify_email_on_confirmation?: boolean
          notify_email_on_lesson_created?: boolean
          notify_email_on_rejection?: boolean
          notify_email_on_reschedule?: boolean
          notify_on_booking?: boolean
          notify_on_cancellation?: boolean
          notify_payment_reminder?: boolean
          notify_student_reminder_hours?: number | null
          payment_tracking_enabled?: boolean
          public_calendar_enabled?: boolean
          public_calendar_slug?: string | null
          public_calendar_token?: string | null
          teacher_id: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          allow_student_reschedule?: boolean
          auto_create_meet_link?: boolean | null
          auto_create_student_meeting_link?: boolean
          buffer_minutes?: number
          created_at?: string
          currency?: string | null
          default_booking_mode?: string
          default_lesson_duration_minutes?: number
          default_lesson_price?: number | null
          default_meeting_link?: string | null
          display_end_hour?: number
          display_start_hour?: number
          enforce_slot_limit?: boolean
          gcal_color_available?: string | null
          gcal_color_booked?: string | null
          gcal_color_completed?: string | null
          gcal_color_no_show?: string | null
          gcal_color_pending?: string | null
          gcal_default_color?: string | null
          gcal_default_reminder_minutes?: number | null
          gcal_integration_enabled?: boolean
          gcal_on_cancel_action?: string | null
          gcal_sync_available_new?: boolean | null
          gcal_sync_available_on_cancel?: boolean | null
          gcal_sync_booked?: boolean | null
          gcal_sync_mode?: string | null
          gcal_sync_pending?: boolean | null
          hub_token?: string | null
          id?: string
          max_slots_per_student_per_week?: number | null
          min_cancellation_hours?: number | null
          notify_email_on_booking?: boolean
          notify_email_on_cancellation?: boolean
          notify_email_on_confirmation?: boolean
          notify_email_on_lesson_created?: boolean
          notify_email_on_rejection?: boolean
          notify_email_on_reschedule?: boolean
          notify_on_booking?: boolean
          notify_on_cancellation?: boolean
          notify_payment_reminder?: boolean
          notify_student_reminder_hours?: number | null
          payment_tracking_enabled?: boolean
          public_calendar_enabled?: boolean
          public_calendar_slug?: string | null
          public_calendar_token?: string | null
          teacher_id?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_settings_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_slot_logs: {
        Row: {
          action: string
          actor: string
          created_at: string
          details: Json | null
          id: string
          slot_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          details?: Json | null
          id?: string
          slot_id: string
          teacher_id: string
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          details?: Json | null
          id?: string
          slot_id?: string
          teacher_id?: string
        }
        Relationships: []
      }
      calendar_slots: {
        Row: {
          booked_at: string | null
          booked_by: string | null
          booking_type: string
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          confirmed_at: string | null
          created_at: string
          discount_percent: number | null
          end_time: string
          gcal_event_id: string | null
          id: string
          is_paid: boolean
          meeting_link: string | null
          notes: string | null
          recurrence_rule_id: string | null
          reschedule_request_from_slot_id: string | null
          reschedule_request_to_slot_id: string | null
          slot_date: string
          slot_type: string
          start_time: string
          status: string
          student_id: string | null
          student_notes: string | null
          teacher_id: string
          title: string | null
          updated_at: string
          worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          booked_at?: string | null
          booked_by?: string | null
          booking_type?: string
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          confirmed_at?: string | null
          created_at?: string
          discount_percent?: number | null
          end_time: string
          gcal_event_id?: string | null
          id?: string
          is_paid?: boolean
          meeting_link?: string | null
          notes?: string | null
          recurrence_rule_id?: string | null
          reschedule_request_from_slot_id?: string | null
          reschedule_request_to_slot_id?: string | null
          slot_date: string
          slot_type?: string
          start_time: string
          status?: string
          student_id?: string | null
          student_notes?: string | null
          teacher_id: string
          title?: string | null
          updated_at?: string
          worksheet_id?: string | null
        }
        Update: {
          booked_at?: string | null
          booked_by?: string | null
          booking_type?: string
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          confirmed_at?: string | null
          created_at?: string
          discount_percent?: number | null
          end_time?: string
          gcal_event_id?: string | null
          id?: string
          is_paid?: boolean
          meeting_link?: string | null
          notes?: string | null
          recurrence_rule_id?: string | null
          reschedule_request_from_slot_id?: string | null
          reschedule_request_to_slot_id?: string | null
          slot_date?: string
          slot_type?: string
          start_time?: string
          status?: string
          student_id?: string | null
          student_notes?: string | null
          teacher_id?: string
          title?: string | null
          updated_at?: string
          worksheet_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_slots_recurrence_rule_id_fkey"
            columns: ["recurrence_rule_id"]
            isOneToOne: false
            referencedRelation: "calendar_recurrence_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_slots_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_slots_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_slots_worksheet_id_fkey"
            columns: ["worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_student_settings: {
        Row: {
          booking_mode_override: string | null
          created_at: string
          default_meeting_link: string | null
          generated_meeting_link: string | null
          id: string
          lesson_price_override: number | null
          meeting_link_mode: string
          prepaid_lessons_remaining: number
          student_id: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_mode_override?: string | null
          created_at?: string
          default_meeting_link?: string | null
          generated_meeting_link?: string | null
          id?: string
          lesson_price_override?: number | null
          meeting_link_mode?: string
          prepaid_lessons_remaining?: number
          student_id: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          booking_mode_override?: string | null
          created_at?: string
          default_meeting_link?: string | null
          generated_meeting_link?: string | null
          id?: string
          lesson_price_override?: number | null
          meeting_link_mode?: string
          prepaid_lessons_remaining?: number
          student_id?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_student_settings_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_student_settings_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_teacher_vacations: {
        Row: {
          created_at: string
          end_date: string
          id: string
          label: string | null
          start_date: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          label?: string | null
          start_date: string
          teacher_id: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          label?: string | null
          start_date?: string
          teacher_id?: string
        }
        Relationships: []
      }
      closed_loop_signals: {
        Row: {
          created_at: string
          id: string
          loop_id: string
          payload: NonNullable<Json>
          resolution_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          severity: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          loop_id: string
          payload?: NonNullable<Json>
          resolution_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          loop_id?: string
          payload?: NonNullable<Json>
          resolution_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      download_sessions: {
        Row: {
          created_at: string
          downloads_count: number | null
          expires_at: string
          id: string
          payment_id: string | null
          session_token: string
          worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          downloads_count?: number | null
          expires_at?: string
          id?: string
          payment_id?: string | null
          session_token: string
          worksheet_id?: string | null
        }
        Update: {
          created_at?: string
          downloads_count?: number | null
          expires_at?: string
          id?: string
          payment_id?: string | null
          session_token?: string
          worksheet_id?: string | null
        }
        Relationships: []
      }
      dslm_backfill_audit: {
        Row: {
          after: Json | null
          before: Json | null
          created_at: string
          id: number
          row_id: string
          run_id: string
          step: string
          table_name: string
        }
        ComputedFields: never
        Insert: {
          after?: Json | null
          before?: Json | null
          created_at?: string
          id?: number
          row_id: string
          run_id: string
          step: string
          table_name: string
        }
        Update: {
          after?: Json | null
          before?: Json | null
          created_at?: string
          id?: number
          row_id?: string
          run_id?: string
          step?: string
          table_name?: string
        }
        Relationships: []
      }
      dslm_curriculum_phases: {
        Row: {
          created_at: string
          deleted_at: string | null
          description: string | null
          estimated_weeks_end: number | null
          estimated_weeks_start: number | null
          focus_areas: string[] | null
          generation_context: Json | null
          id: string
          rationale: string | null
          sequence_number: number
          status: string
          student_id: string
          teacher_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          estimated_weeks_end?: number | null
          estimated_weeks_start?: number | null
          focus_areas?: string[] | null
          generation_context?: Json | null
          id?: string
          rationale?: string | null
          sequence_number: number
          status?: string
          student_id: string
          teacher_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          estimated_weeks_end?: number | null
          estimated_weeks_start?: number | null
          focus_areas?: string[] | null
          generation_context?: Json | null
          id?: string
          rationale?: string | null
          sequence_number?: number
          status?: string
          student_id?: string
          teacher_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dslm_curriculum_phases_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dslm_curriculum_phases_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dslm_decision_log: {
        Row: {
          created_at: string
          decision_type: string
          id: string
          param_version: number
          payload: NonNullable<Json>
          source_id: string | null
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decision_type: string
          id?: string
          param_version?: number
          payload?: NonNullable<Json>
          source_id?: string | null
          student_id: string
          teacher_id: string
        }
        Update: {
          created_at?: string
          decision_type?: string
          id?: string
          param_version?: number
          payload?: NonNullable<Json>
          source_id?: string | null
          student_id?: string
          teacher_id?: string
        }
        Relationships: []
      }
      dslm_event_errors: {
        Row: {
          created_at: string
          id: string
          message: string | null
          row_id: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          row_id?: string | null
          source: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          row_id?: string | null
          source?: string
        }
        Relationships: []
      }
      dslm_interpretation_params: {
        Row: {
          created_at: string
          description: string | null
          id: number
          name: string
          value: NonNullable<Json>
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          name: string
          value: NonNullable<Json>
          version: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          name?: string
          value?: NonNullable<Json>
          version?: number
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          metadata: Json | null
          provider_message_id: string | null
          recipient_email: string
          sent_at: string | null
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          provider_message_id?: string | null
          recipient_email: string
          sent_at?: string | null
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          provider_message_id?: string | null
          recipient_email?: string
          sent_at?: string | null
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      engine_rate_limits: {
        Row: {
          bucket: string
          key: string
          request_count: number
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          key: string
          request_count?: number
          window_started_at?: string
        }
        Update: {
          bucket?: string
          key?: string
          request_count?: number
          window_started_at?: string
        }
        Relationships: []
      }
      error_logs: {
        Row: {
          component: string | null
          context: NonNullable<Json>
          created_at: string
          error_code: string | null
          id: string
          message: string
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          source: string
          source_name: string
          stack: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          component?: string | null
          context?: NonNullable<Json>
          created_at?: string
          error_code?: string | null
          id?: string
          message: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          source?: string
          source_name: string
          stack?: string | null
          user_id?: string | null
        }
        Update: {
          component?: string | null
          context?: NonNullable<Json>
          created_at?: string
          error_code?: string | null
          id?: string
          message?: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          source?: string
          source_name?: string
          stack?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      exercise_credit_accounts: {
        Row: {
          teacher_id: string
          tokens_settled: number
          units_accrued: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          teacher_id: string
          tokens_settled?: number
          units_accrued?: number
          updated_at?: string
        }
        Update: {
          teacher_id?: string
          tokens_settled?: number
          units_accrued?: number
          updated_at?: string
        }
        Relationships: []
      }
      exercise_credit_actions: {
        Row: {
          action: string
          action_ref: string
          created_at: string
          teacher_id: string
          tokens_charged: number
          units: number
          worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          action_ref: string
          created_at?: string
          teacher_id: string
          tokens_charged?: number
          units: number
          worksheet_id?: string | null
        }
        Update: {
          action?: string
          action_ref?: string
          created_at?: string
          teacher_id?: string
          tokens_charged?: number
          units?: number
          worksheet_id?: string | null
        }
        Relationships: []
      }
      export_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string | null
          id: string
          status: string
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          updated_at: string
          user_email: string | null
          user_id: string | null
          user_identifier: string | null
          worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          currency?: string | null
          id?: string
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_email?: string | null
          user_id?: string | null
          user_identifier?: string | null
          worksheet_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string | null
          id?: string
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_email?: string | null
          user_id?: string | null
          user_identifier?: string | null
          worksheet_id?: string | null
        }
        Relationships: []
      }
      feedbacks: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          rating: number
          status: string
          user_id: string | null
          worksheet_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          rating: number
          status?: string
          user_id?: string | null
          worksheet_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          rating?: number
          status?: string
          user_id?: string | null
          worksheet_id?: string
        }
        Relationships: []
      }
      flashcard_cards: {
        Row: {
          back_text: string
          card_position: number
          cefr_level: string | null
          created_at: string | null
          created_by_student: boolean
          deleted_at: string | null
          front_example: string | null
          front_text: string
          id: string
          set_id: string
          source_type: string
          source_worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          back_text: string
          card_position?: number
          cefr_level?: string | null
          created_at?: string | null
          created_by_student?: boolean
          deleted_at?: string | null
          front_example?: string | null
          front_text: string
          id?: string
          set_id: string
          source_type?: string
          source_worksheet_id?: string | null
        }
        Update: {
          back_text?: string
          card_position?: number
          cefr_level?: string | null
          created_at?: string | null
          created_by_student?: boolean
          deleted_at?: string | null
          front_example?: string | null
          front_text?: string
          id?: string
          set_id?: string
          source_type?: string
          source_worksheet_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_cards_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "flashcard_sets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flashcard_cards_source_worksheet_id_fkey"
            columns: ["source_worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcard_progress: {
        Row: {
          card_id: string
          correct_count: number | null
          created_at: string | null
          direction: number
          easiness_factor: number | null
          id: string
          incorrect_count: number | null
          interval_days: number | null
          last_quality_rating: number | null
          last_response_time_ms: number | null
          last_reviewed_at: string | null
          learner_identifier: string
          next_review_date: string | null
          repetition: number | null
          set_id: string
          total_reviews: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          card_id: string
          correct_count?: number | null
          created_at?: string | null
          direction?: number
          easiness_factor?: number | null
          id?: string
          incorrect_count?: number | null
          interval_days?: number | null
          last_quality_rating?: number | null
          last_response_time_ms?: number | null
          last_reviewed_at?: string | null
          learner_identifier: string
          next_review_date?: string | null
          repetition?: number | null
          set_id: string
          total_reviews?: number | null
          updated_at?: string | null
        }
        Update: {
          card_id?: string
          correct_count?: number | null
          created_at?: string | null
          direction?: number
          easiness_factor?: number | null
          id?: string
          incorrect_count?: number | null
          interval_days?: number | null
          last_quality_rating?: number | null
          last_response_time_ms?: number | null
          last_reviewed_at?: string | null
          learner_identifier?: string
          next_review_date?: string | null
          repetition?: number | null
          set_id?: string
          total_reviews?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_progress_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "flashcard_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flashcard_progress_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "flashcard_sets"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcard_sets: {
        Row: {
          allow_student_contributions: boolean
          back_type: string | null
          created_at: string | null
          deleted_at: string | null
          description: string | null
          id: string
          is_bidirectional: boolean | null
          share_expires_at: string | null
          share_token: string | null
          student_id: string
          teacher_id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allow_student_contributions?: boolean
          back_type?: string | null
          created_at?: string | null
          deleted_at?: string | null
          description?: string | null
          id?: string
          is_bidirectional?: boolean | null
          share_expires_at?: string | null
          share_token?: string | null
          student_id: string
          teacher_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          allow_student_contributions?: boolean
          back_type?: string | null
          created_at?: string | null
          deleted_at?: string | null
          description?: string | null
          id?: string
          is_bidirectional?: boolean | null
          share_expires_at?: string | null
          share_token?: string | null
          student_id?: string
          teacher_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_sets_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flashcard_sets_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      future_worksheet_suggestions: {
        Row: {
          created_at: string | null
          deleted_at: string | null
          difficulty_level: string | null
          estimated_impact: Json | null
          focus_elements: string[] | null
          focus_skill_names: string[] | null
          generation_context: Json | null
          id: string
          is_used: boolean | null
          phase_id: string | null
          rationale: string | null
          sequence_number: number
          source: string
          student_id: string
          suggested_additional_info: string | null
          suggested_exercise_focus_map: Json | null
          suggested_exercises: string[] | null
          suggested_goal: string | null
          suggested_grammar_focus: string | null
          suggested_topic: string
          suggestion_kind: string | null
          teacher_id: string
          updated_at: string | null
          used_at: string | null
          used_worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          deleted_at?: string | null
          difficulty_level?: string | null
          estimated_impact?: Json | null
          focus_elements?: string[] | null
          focus_skill_names?: string[] | null
          generation_context?: Json | null
          id?: string
          is_used?: boolean | null
          phase_id?: string | null
          rationale?: string | null
          sequence_number?: number
          source?: string
          student_id: string
          suggested_additional_info?: string | null
          suggested_exercise_focus_map?: Json | null
          suggested_exercises?: string[] | null
          suggested_goal?: string | null
          suggested_grammar_focus?: string | null
          suggested_topic: string
          suggestion_kind?: string | null
          teacher_id: string
          updated_at?: string | null
          used_at?: string | null
          used_worksheet_id?: string | null
        }
        Update: {
          created_at?: string | null
          deleted_at?: string | null
          difficulty_level?: string | null
          estimated_impact?: Json | null
          focus_elements?: string[] | null
          focus_skill_names?: string[] | null
          generation_context?: Json | null
          id?: string
          is_used?: boolean | null
          phase_id?: string | null
          rationale?: string | null
          sequence_number?: number
          source?: string
          student_id?: string
          suggested_additional_info?: string | null
          suggested_exercise_focus_map?: Json | null
          suggested_exercises?: string[] | null
          suggested_goal?: string | null
          suggested_grammar_focus?: string | null
          suggested_topic?: string
          suggestion_kind?: string | null
          teacher_id?: string
          updated_at?: string | null
          used_at?: string | null
          used_worksheet_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "future_worksheet_suggestions_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "dslm_curriculum_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "future_worksheet_suggestions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "future_worksheet_suggestions_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "future_worksheet_suggestions_used_worksheet_id_fkey"
            columns: ["used_worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      geolocation_cache: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          ip: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          ip: string
          updated_at?: string
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          ip?: string
          updated_at?: string
        }
        Relationships: []
      }
      homework_assignments: {
        Row: {
          attempt: number
          completed_at: string | null
          completed_by_teacher: boolean | null
          created_at: string
          deadline: string | null
          id: string
          prompt: string | null
          reminder_hours: number | null
          reminder_scheduled_at: string | null
          reminder_sent_at: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          selected_exercises: NonNullable<Json>
          share_token: string | null
          source_worksheet_id: string | null
          student_id: string | null
          teacher_id: string
          title: string
          updated_at: string
          view_count: number
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          attempt?: number
          completed_at?: string | null
          completed_by_teacher?: boolean | null
          created_at?: string
          deadline?: string | null
          id?: string
          prompt?: string | null
          reminder_hours?: number | null
          reminder_scheduled_at?: string | null
          reminder_sent_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selected_exercises?: NonNullable<Json>
          share_token?: string | null
          source_worksheet_id?: string | null
          student_id?: string | null
          teacher_id: string
          title: string
          updated_at?: string
          view_count?: number
          viewed_at?: string | null
        }
        Update: {
          attempt?: number
          completed_at?: string | null
          completed_by_teacher?: boolean | null
          created_at?: string
          deadline?: string | null
          id?: string
          prompt?: string | null
          reminder_hours?: number | null
          reminder_scheduled_at?: string | null
          reminder_sent_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selected_exercises?: NonNullable<Json>
          share_token?: string | null
          source_worksheet_id?: string | null
          student_id?: string | null
          teacher_id?: string
          title?: string
          updated_at?: string
          view_count?: number
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "homework_assignments_source_worksheet_id_fkey"
            columns: ["source_worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_assignments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_assignments_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_attempts: {
        Row: {
          answers: NonNullable<Json>
          archived_at: string
          attempt: number
          comments: NonNullable<Json>
          homework_id: string
          id: string
          reviewed_at: string | null
          student_email: string | null
          submitted_at: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          archived_at?: string
          attempt: number
          comments?: NonNullable<Json>
          homework_id: string
          id?: string
          reviewed_at?: string | null
          student_email?: string | null
          submitted_at?: string | null
        }
        Update: {
          answers?: NonNullable<Json>
          archived_at?: string
          attempt?: number
          comments?: NonNullable<Json>
          homework_id?: string
          id?: string
          reviewed_at?: string | null
          student_email?: string | null
          submitted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "homework_attempts_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_mistake_cards: {
        Row: {
          card_id: string
          created_at: string
          exercise_index: number
          id: string
          mistake_set_id: string
          question_index: number
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          exercise_index: number
          id?: string
          mistake_set_id: string
          question_index: number
          teacher_id: string
          updated_at?: string
        }
        Update: {
          card_id?: string
          created_at?: string
          exercise_index?: number
          id?: string
          mistake_set_id?: string
          question_index?: number
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_mistake_cards_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "flashcard_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_mistake_cards_mistake_set_id_fkey"
            columns: ["mistake_set_id"]
            isOneToOne: false
            referencedRelation: "homework_mistake_sets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_mistake_cards_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_mistake_sets: {
        Row: {
          attempt: number
          created_at: string
          homework_id: string
          id: string
          set_id: string
          student_id: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt: number
          created_at?: string
          homework_id: string
          id?: string
          set_id: string
          student_id: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          attempt?: number
          created_at?: string
          homework_id?: string
          id?: string
          set_id?: string
          student_id?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_mistake_sets_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_mistake_sets_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "flashcard_sets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_mistake_sets_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_mistake_sets_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_notifications: {
        Row: {
          created_at: string | null
          homework_id: string | null
          id: string
          is_read: boolean | null
          message: string
          notification_type: string
          read_at: string | null
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          homework_id?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          notification_type: string
          read_at?: string | null
          student_id: string
          teacher_id: string
        }
        Update: {
          created_at?: string | null
          homework_id?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          notification_type?: string
          read_at?: string | null
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_notifications_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_notifications_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_prompt_backup_20261029: {
        Row: {
          backed_up_at: string
          id: string
          prompt: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          id: string
          prompt: string
        }
        Update: {
          backed_up_at?: string
          id?: string
          prompt?: string
        }
        Relationships: []
      }
      homework_student_answers: {
        Row: {
          ai_eval_attempts: number
          ai_eval_last_attempt_at: string | null
          ai_eval_note: string | null
          ai_evaluation: Json | null
          answers: NonNullable<Json>
          audio_answers: Json | null
          eval_trigger: string | null
          exercise_index: number
          exercise_type: string
          homework_id: string
          id: string
          is_submitted: boolean
          item_evaluations: Json | null
          last_saved_at: string
          mastery: number | null
          started_at: string
          student_email: string
          submitted_at: string | null
          time_spent_ms: number | null
        }
        ComputedFields: never
        Insert: {
          ai_eval_attempts?: number
          ai_eval_last_attempt_at?: string | null
          ai_eval_note?: string | null
          ai_evaluation?: Json | null
          answers?: NonNullable<Json>
          audio_answers?: Json | null
          eval_trigger?: string | null
          exercise_index: number
          exercise_type: string
          homework_id: string
          id?: string
          is_submitted?: boolean
          item_evaluations?: Json | null
          last_saved_at?: string
          mastery?: number | null
          started_at?: string
          student_email: string
          submitted_at?: string | null
          time_spent_ms?: number | null
        }
        Update: {
          ai_eval_attempts?: number
          ai_eval_last_attempt_at?: string | null
          ai_eval_note?: string | null
          ai_evaluation?: Json | null
          answers?: NonNullable<Json>
          audio_answers?: Json | null
          eval_trigger?: string | null
          exercise_index?: number
          exercise_type?: string
          homework_id?: string
          id?: string
          is_submitted?: boolean
          item_evaluations?: Json | null
          last_saved_at?: string
          mastery?: number | null
          started_at?: string
          student_email?: string
          submitted_at?: string | null
          time_spent_ms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "homework_student_answers_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_teacher_comments: {
        Row: {
          comment_text: string
          created_at: string
          exercise_index: number
          homework_id: string
          id: string
          student_email: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment_text: string
          created_at?: string
          exercise_index: number
          homework_id: string
          id?: string
          student_email: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          comment_text?: string
          created_at?: string
          exercise_index?: number
          homework_id?: string
          id?: string
          student_email?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_teacher_comments_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homework_teacher_comments_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_teacher_corrections: {
        Row: {
          corrections: NonNullable<Json>
          created_at: string | null
          exercise_index: number
          exercise_type: string
          homework_id: string
          id: string
          teacher_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          corrections?: NonNullable<Json>
          created_at?: string | null
          exercise_index: number
          exercise_type: string
          homework_id: string
          id?: string
          teacher_id: string
          updated_at?: string | null
        }
        Update: {
          corrections?: NonNullable<Json>
          created_at?: string | null
          exercise_index?: number
          exercise_type?: string
          homework_id?: string
          id?: string
          teacher_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "homework_teacher_corrections_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      mcp_tokens: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          last_used_at: string | null
          name: string
          revoked_at: string | null
          scopes: string[]
          teacher_id: string
          token_hash: string
          token_prefix: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          name: string
          revoked_at?: string | null
          scopes?: string[]
          teacher_id: string
          token_hash: string
          token_prefix: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          name?: string
          revoked_at?: string | null
          scopes?: string[]
          teacher_id?: string
          token_hash?: string
          token_prefix?: string
        }
        Relationships: []
      }
      model_audit_reports: {
        Row: {
          advisor: Json | null
          created_at: string
          deprecation_scan: Json | null
          id: string
          lifecycle: NonNullable<Json>
          mode: string
          probes: NonNullable<Json>
          summary: NonNullable<Json>
          unregistered: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          advisor?: Json | null
          created_at?: string
          deprecation_scan?: Json | null
          id?: string
          lifecycle?: NonNullable<Json>
          mode: string
          probes?: NonNullable<Json>
          summary?: NonNullable<Json>
          unregistered?: NonNullable<Json>
        }
        Update: {
          advisor?: Json | null
          created_at?: string
          deprecation_scan?: Json | null
          id?: string
          lifecycle?: NonNullable<Json>
          mode?: string
          probes?: NonNullable<Json>
          summary?: NonNullable<Json>
          unregistered?: NonNullable<Json>
        }
        Relationships: []
      }
      model_health_checks: {
        Row: {
          check_kind: string | null
          checked_at: string
          days_to_shutdown: number | null
          error: string | null
          expected: boolean
          id: string
          latency_ms: number | null
          model: string
          ok: boolean
          provider: string
          purpose: string | null
          shutdown_date: string | null
          status: number
        }
        ComputedFields: never
        Insert: {
          check_kind?: string | null
          checked_at?: string
          days_to_shutdown?: number | null
          error?: string | null
          expected?: boolean
          id?: string
          latency_ms?: number | null
          model: string
          ok: boolean
          provider: string
          purpose?: string | null
          shutdown_date?: string | null
          status: number
        }
        Update: {
          check_kind?: string | null
          checked_at?: string
          days_to_shutdown?: number | null
          error?: string | null
          expected?: boolean
          id?: string
          latency_ms?: number | null
          model?: string
          ok?: boolean
          provider?: string
          purpose?: string | null
          shutdown_date?: string | null
          status?: number
        }
        Relationships: []
      }
      newsletter_rate_limits: {
        Row: {
          action: string
          key_hash: string
          request_count: number
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          key_hash: string
          request_count?: number
          window_started_at?: string
        }
        Update: {
          action?: string
          key_hash?: string
          request_count?: number
          window_started_at?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          confirmation_expires_at: string | null
          confirmation_sent_at: string | null
          confirmation_token_hash: string | null
          confirmed_at: string | null
          consent_version: string
          created_at: string
          email: string
          id: string
          source: string
          status: string
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmation_expires_at?: string | null
          confirmation_sent_at?: string | null
          confirmation_token_hash?: string | null
          confirmed_at?: string | null
          consent_version?: string
          created_at?: string
          email: string
          id?: string
          source?: string
          status?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          confirmation_expires_at?: string | null
          confirmation_sent_at?: string | null
          confirmation_token_hash?: string | null
          confirmed_at?: string | null
          consent_version?: string
          created_at?: string
          email?: string
          id?: string
          source?: string
          status?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pacing_proposals: {
        Row: {
          created_at: string
          current_pacing: number
          decided_at: string | null
          decided_by: string | null
          id: string
          param_version: number
          proposed_pacing: number
          reasoning: NonNullable<Json>
          status: string
          student_id: string
          teacher_id: string
          trigger_details: Json | null
          trigger_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_pacing: number
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          param_version?: number
          proposed_pacing: number
          reasoning?: NonNullable<Json>
          status?: string
          student_id: string
          teacher_id: string
          trigger_details?: Json | null
          trigger_type: string
        }
        Update: {
          created_at?: string
          current_pacing?: number
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          param_version?: number
          proposed_pacing?: number
          reasoning?: NonNullable<Json>
          status?: string
          student_id?: string
          teacher_id?: string
          trigger_details?: Json | null
          trigger_type?: string
        }
        Relationships: []
      }
      pending_worksheet_ai_evaluations: {
        Row: {
          answers: NonNullable<Json>
          attempts: number
          context: Json | null
          created_at: string
          english_level: string | null
          error_message: string | null
          exercise_index: number
          exercise_type: string
          id: string
          locked_at: string | null
          processed_at: string | null
          status: string
          student_email: string
          worksheet_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          attempts?: number
          context?: Json | null
          created_at?: string
          english_level?: string | null
          error_message?: string | null
          exercise_index: number
          exercise_type: string
          id?: string
          locked_at?: string | null
          processed_at?: string | null
          status?: string
          student_email: string
          worksheet_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          attempts?: number
          context?: Json | null
          created_at?: string
          english_level?: string | null
          error_message?: string | null
          exercise_index?: number
          exercise_type?: string
          id?: string
          locked_at?: string | null
          processed_at?: string | null
          status?: string
          student_email?: string
          worksheet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pending_worksheet_ai_evaluations_worksheet_id_fkey"
            columns: ["worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      phase_advance_proposals: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          evidence: NonNullable<Json>
          id: string
          next_phase_id: string | null
          phase_id: string
          status: string
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          evidence?: NonNullable<Json>
          id?: string
          next_phase_id?: string | null
          phase_id: string
          status?: string
          student_id: string
          teacher_id: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          evidence?: NonNullable<Json>
          id?: string
          next_phase_id?: string | null
          phase_id?: string
          status?: string
          student_id?: string
          teacher_id?: string
        }
        Relationships: []
      }
      processed_upgrade_sessions: {
        Row: {
          email: string | null
          id: string
          processed_at: string
          session_id: string
          teacher_id: string
          tokens_added: number
          upgrade_details: Json | null
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          id?: string
          processed_at?: string
          session_id: string
          teacher_id: string
          tokens_added?: number
          upgrade_details?: Json | null
        }
        Update: {
          email?: string | null
          id?: string
          processed_at?: string
          session_id?: string
          teacher_id?: string
          tokens_added?: number
          upgrade_details?: Json | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          available_tokens: number
          created_at: string
          deleted_at: string | null
          email: string | null
          first_name: string | null
          id: string
          is_tokens_frozen: boolean
          last_limit_reset: string | null
          last_name: string | null
          monthly_worksheet_limit: number | null
          monthly_worksheets_used: number
          onboarding_progress: Json | null
          rollover_tokens: number
          school_institution: string | null
          subscription_expires_at: string | null
          subscription_status: string | null
          subscription_type: string | null
          teaching_preferences: Json | null
          total_tokens_consumed: number | null
          total_tokens_received: number | null
          total_worksheets_created: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_tokens?: number
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          first_name?: string | null
          id: string
          is_tokens_frozen?: boolean
          last_limit_reset?: string | null
          last_name?: string | null
          monthly_worksheet_limit?: number | null
          monthly_worksheets_used?: number
          onboarding_progress?: Json | null
          rollover_tokens?: number
          school_institution?: string | null
          subscription_expires_at?: string | null
          subscription_status?: string | null
          subscription_type?: string | null
          teaching_preferences?: Json | null
          total_tokens_consumed?: number | null
          total_tokens_received?: number | null
          total_worksheets_created?: number | null
          updated_at?: string
        }
        Update: {
          available_tokens?: number
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          is_tokens_frozen?: boolean
          last_limit_reset?: string | null
          last_name?: string | null
          monthly_worksheet_limit?: number | null
          monthly_worksheets_used?: number
          onboarding_progress?: Json | null
          rollover_tokens?: number
          school_institution?: string | null
          subscription_expires_at?: string | null
          subscription_status?: string | null
          subscription_type?: string | null
          teaching_preferences?: Json | null
          total_tokens_consumed?: number | null
          total_tokens_received?: number | null
          total_worksheets_created?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      public_flashcard_sets: {
        Row: {
          cards: NonNullable<Json>
          created_at: string
          expires_at: string
          id: string
          send_count: number
          sent_at: string | null
          share_token: string
          student_email: string | null
          student_name: string | null
          teacher_email: string | null
          teacher_name: string | null
        }
        ComputedFields: never
        Insert: {
          cards: NonNullable<Json>
          created_at?: string
          expires_at: string
          id?: string
          send_count?: number
          sent_at?: string | null
          share_token: string
          student_email?: string | null
          student_name?: string | null
          teacher_email?: string | null
          teacher_name?: string | null
        }
        Update: {
          cards?: NonNullable<Json>
          created_at?: string
          expires_at?: string
          id?: string
          send_count?: number
          sent_at?: string | null
          share_token?: string
          student_email?: string | null
          student_name?: string | null
          teacher_email?: string | null
          teacher_name?: string | null
        }
        Relationships: []
      }
      public_placement_invites: {
        Row: {
          completed_at: string | null
          completed_report_id: string | null
          created_at: string
          expires_at: string
          id: string
          invite_token: string
          student_email: string | null
          student_id: string | null
          student_name: string
          teacher_email: string
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_report_id?: string | null
          created_at?: string
          expires_at: string
          id?: string
          invite_token: string
          student_email?: string | null
          student_id?: string | null
          student_name: string
          teacher_email: string
          teacher_id?: string | null
        }
        Update: {
          completed_at?: string | null
          completed_report_id?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          invite_token?: string
          student_email?: string | null
          student_id?: string | null
          student_name?: string
          teacher_email?: string
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "public_placement_invites_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      public_placement_reports: {
        Row: {
          answers: Json | null
          claimed_at: string | null
          claimed_by: string | null
          claimed_student_id: string | null
          created_at: string
          expires_at: string
          forward_count: number
          id: string
          invite_id: string | null
          placement_learning_path: Json | null
          placement_next_steps: Json | null
          report_token: string
          result: NonNullable<Json>
          student_email: string | null
          student_name: string
          student_report_token: string | null
          teacher_email: string
          unclaimed_student_id: string | null
          unclaimed_test_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          claimed_at?: string | null
          claimed_by?: string | null
          claimed_student_id?: string | null
          created_at?: string
          expires_at: string
          forward_count?: number
          id?: string
          invite_id?: string | null
          placement_learning_path?: Json | null
          placement_next_steps?: Json | null
          report_token: string
          result: NonNullable<Json>
          student_email?: string | null
          student_name: string
          student_report_token?: string | null
          teacher_email: string
          unclaimed_student_id?: string | null
          unclaimed_test_id?: string | null
          updated_at?: string
        }
        Update: {
          answers?: Json | null
          claimed_at?: string | null
          claimed_by?: string | null
          claimed_student_id?: string | null
          created_at?: string
          expires_at?: string
          forward_count?: number
          id?: string
          invite_id?: string | null
          placement_learning_path?: Json | null
          placement_next_steps?: Json | null
          report_token?: string
          result?: NonNullable<Json>
          student_email?: string | null
          student_name?: string
          student_report_token?: string | null
          teacher_email?: string
          unclaimed_student_id?: string | null
          unclaimed_test_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "public_placement_reports_unclaimed_student_id_fkey"
            columns: ["unclaimed_student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "public_placement_reports_unclaimed_test_id_fkey"
            columns: ["unclaimed_test_id"]
            isOneToOne: false
            referencedRelation: "student_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      schema_migrations_historical_backup_20261028: {
        Row: {
          backed_up_at: string
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version: string
        }
        Update: {
          backed_up_at?: string
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string
        }
        Relationships: []
      }
      schema_migrations_p1_backup_20261028: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Relationships: []
      }
      schema_migrations_p2_backup_20261028: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Relationships: []
      }
      schema_migrations_p3_backup_20261028: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Relationships: []
      }
      schema_migrations_p4_backup_20261028: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string | null
        }
        Relationships: []
      }
      schema_migrations_p5_backup_20261028: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version: string
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string
        }
        Relationships: []
      }
      schema_migrations_p6_backup_20261029: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version: string
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string
        }
        Relationships: []
      }
      schema_migrations_p8_backup_20261029: {
        Row: {
          backed_up_at: string | null
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version: string
        }
        Update: {
          backed_up_at?: string | null
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string
        }
        Relationships: []
      }
      schema_migrations_p9_backup_20261029: {
        Row: {
          created_by: string | null
          idempotency_key: string | null
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          version: string
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version: string
        }
        Update: {
          created_by?: string | null
          idempotency_key?: string | null
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          version?: string
        }
        Relationships: []
      }
      schema_migrations_twin_backup_20261028: {
        Row: {
          backed_up_at: string
          created_by: string | null
          idempotency_key: string | null
          kind: string
          local_version: string
          name: string | null
          rollback: string[] | null
          statements: string[] | null
          twin_version: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          created_by?: string | null
          idempotency_key?: string | null
          kind: string
          local_version: string
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          twin_version: string
        }
        Update: {
          backed_up_at?: string
          created_by?: string | null
          idempotency_key?: string | null
          kind?: string
          local_version?: string
          name?: string | null
          rollback?: string[] | null
          statements?: string[] | null
          twin_version?: string
        }
        Relationships: []
      }
      student_events: {
        Row: {
          created_at: string
          element_type: string | null
          event_payload: NonNullable<Json>
          event_source: string
          event_type: string
          id: string
          is_processed: boolean
          mastery: number | null
          session_id: string | null
          skill_ids: string[] | null
          source_id: string | null
          student_id: string
          superseded_at: string | null
          superseded_by: string | null
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          element_type?: string | null
          event_payload?: NonNullable<Json>
          event_source: string
          event_type: string
          id?: string
          is_processed?: boolean
          mastery?: number | null
          session_id?: string | null
          skill_ids?: string[] | null
          source_id?: string | null
          student_id: string
          superseded_at?: string | null
          superseded_by?: string | null
          teacher_id: string
        }
        Update: {
          created_at?: string
          element_type?: string | null
          event_payload?: NonNullable<Json>
          event_source?: string
          event_type?: string
          id?: string
          is_processed?: boolean
          mastery?: number | null
          session_id?: string | null
          skill_ids?: string[] | null
          source_id?: string | null
          student_id?: string
          superseded_at?: string | null
          superseded_by?: string | null
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_events_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_events_junk_backup_20261028: {
        Row: {
          backed_up_at: string | null
          created_at: string | null
          element_type: string | null
          event_payload: Json | null
          event_source: string | null
          event_type: string | null
          id: string | null
          is_processed: boolean | null
          mastery: number | null
          session_id: string | null
          skill_ids: string[] | null
          source_id: string | null
          student_id: string | null
          superseded_at: string | null
          superseded_by: string | null
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          created_at?: string | null
          element_type?: string | null
          event_payload?: Json | null
          event_source?: string | null
          event_type?: string | null
          id?: string | null
          is_processed?: boolean | null
          mastery?: number | null
          session_id?: string | null
          skill_ids?: string[] | null
          source_id?: string | null
          student_id?: string | null
          superseded_at?: string | null
          superseded_by?: string | null
          teacher_id?: string | null
        }
        Update: {
          backed_up_at?: string | null
          created_at?: string | null
          element_type?: string | null
          event_payload?: Json | null
          event_source?: string | null
          event_type?: string | null
          id?: string | null
          is_processed?: boolean | null
          mastery?: number | null
          session_id?: string | null
          skill_ids?: string[] | null
          source_id?: string | null
          student_id?: string | null
          superseded_at?: string | null
          superseded_by?: string | null
          teacher_id?: string | null
        }
        Relationships: []
      }
      student_gcal_tokens: {
        Row: {
          access_token: string
          created_at: string | null
          gcal_calendar_id: string | null
          id: string
          refresh_token: string
          settings: Json | null
          student_email: string
          teacher_id: string
          token_expires_at: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string | null
          gcal_calendar_id?: string | null
          id?: string
          refresh_token: string
          settings?: Json | null
          student_email: string
          teacher_id: string
          token_expires_at: string
          updated_at?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string | null
          gcal_calendar_id?: string | null
          id?: string
          refresh_token?: string
          settings?: Json | null
          student_email?: string
          teacher_id?: string
          token_expires_at?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_gcal_tokens_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_intake_extractions: {
        Row: {
          applied_student_updates: NonNullable<Json>
          created_at: string
          created_entry_ids: string[]
          created_goal_ids: string[]
          created_pacing_proposal_id: string | null
          extracted_json: NonNullable<Json>
          id: string
          model: string
          pre_update_snapshot: NonNullable<Json>
          raw_text: string
          status: string
          student_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          applied_student_updates?: NonNullable<Json>
          created_at?: string
          created_entry_ids?: string[]
          created_goal_ids?: string[]
          created_pacing_proposal_id?: string | null
          extracted_json: NonNullable<Json>
          id?: string
          model: string
          pre_update_snapshot?: NonNullable<Json>
          raw_text: string
          status?: string
          student_id: string
          teacher_id: string
        }
        Update: {
          applied_student_updates?: NonNullable<Json>
          created_at?: string
          created_entry_ids?: string[]
          created_goal_ids?: string[]
          created_pacing_proposal_id?: string | null
          extracted_json?: NonNullable<Json>
          id?: string
          model?: string
          pre_update_snapshot?: NonNullable<Json>
          raw_text?: string
          status?: string
          student_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_intake_extractions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_knowledge_entries: {
        Row: {
          ai_classified: boolean | null
          ai_confidence: number | null
          archived_at: string | null
          category: string
          content: string
          created_at: string | null
          deleted_at: string | null
          entry_source: string | null
          id: string
          is_outdated: boolean | null
          metadata: Json | null
          outdated_at: string | null
          outdated_reason: string | null
          student_id: string
          tags: string[] | null
          teacher_id: string
          updated_at: string | null
          used_in_worksheet_id: string | null
          worksheet_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_classified?: boolean | null
          ai_confidence?: number | null
          archived_at?: string | null
          category: string
          content: string
          created_at?: string | null
          deleted_at?: string | null
          entry_source?: string | null
          id?: string
          is_outdated?: boolean | null
          metadata?: Json | null
          outdated_at?: string | null
          outdated_reason?: string | null
          student_id: string
          tags?: string[] | null
          teacher_id: string
          updated_at?: string | null
          used_in_worksheet_id?: string | null
          worksheet_id?: string | null
        }
        Update: {
          ai_classified?: boolean | null
          ai_confidence?: number | null
          archived_at?: string | null
          category?: string
          content?: string
          created_at?: string | null
          deleted_at?: string | null
          entry_source?: string | null
          id?: string
          is_outdated?: boolean | null
          metadata?: Json | null
          outdated_at?: string | null
          outdated_reason?: string | null
          student_id?: string
          tags?: string[] | null
          teacher_id?: string
          updated_at?: string | null
          used_in_worksheet_id?: string | null
          worksheet_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_knowledge_entries_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_knowledge_entries_used_in_worksheet_id_fkey"
            columns: ["used_in_worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_knowledge_entries_worksheet_id_fkey"
            columns: ["worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      student_learning_elements: {
        Row: {
          created_at: string | null
          current_rating: number | null
          deleted_at: string | null
          description: string | null
          display_order: number
          element_type: string
          goal_id: string
          id: string
          last_rated_at: string | null
          source: string
          student_id: string
          target_rating: number | null
          teacher_id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_rating?: number | null
          deleted_at?: string | null
          description?: string | null
          display_order?: number
          element_type: string
          goal_id: string
          id?: string
          last_rated_at?: string | null
          source?: string
          student_id: string
          target_rating?: number | null
          teacher_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          current_rating?: number | null
          deleted_at?: string | null
          description?: string | null
          display_order?: number
          element_type?: string
          goal_id?: string
          id?: string
          last_rated_at?: string | null
          source?: string
          student_id?: string
          target_rating?: number | null
          teacher_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_learning_elements_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "student_progress_goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_learning_elements_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_learning_elements_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_learning_profile_versions: {
        Row: {
          created_at: string
          id: string
          snapshot: NonNullable<Json>
          student_id: string
          teacher_id: string
          welcome_test_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          snapshot: NonNullable<Json>
          student_id: string
          teacher_id: string
          welcome_test_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          snapshot?: NonNullable<Json>
          student_id?: string
          teacher_id?: string
          welcome_test_id?: string | null
        }
        Relationships: []
      }
      student_learning_profiles: {
        Row: {
          ai_summary: string | null
          ambiguity_tolerance: string | null
          answer_behaviour: Json | null
          anxiety_level: string | null
          communication_score: number | null
          confidence_listening: number | null
          confidence_presenting: number | null
          confidence_reading: number | null
          confidence_small_talk: number | null
          confidence_speaking: number | null
          confidence_writing: number | null
          created_at: string
          divergences: Json | null
          error_attitude: string | null
          estimated_level: string | null
          evolution_summary: string | null
          feedback_preference: string | null
          grammar_score: number | null
          id: string
          idk_count_skill: number
          idk_count_total: number
          interest_topics: string[] | null
          learning_path: Json | null
          level_confidence: string | null
          motivation_type: string | null
          preferred_activities: string[] | null
          preferred_input_channel: string | null
          raw_answers: Json | null
          reading_score: number | null
          self_assessed_level: string | null
          self_awareness_score: number | null
          signal_coverage: number | null
          speaking_score: number | null
          strongest_skill: string | null
          student_id: string
          teacher_id: string
          traits: Json | null
          updated_at: string
          vocabulary_score: number | null
          weakest_skill: string | null
          weekly_study_time: string | null
          welcome_test_id: string | null
          writing_score: number | null
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          ambiguity_tolerance?: string | null
          answer_behaviour?: Json | null
          anxiety_level?: string | null
          communication_score?: number | null
          confidence_listening?: number | null
          confidence_presenting?: number | null
          confidence_reading?: number | null
          confidence_small_talk?: number | null
          confidence_speaking?: number | null
          confidence_writing?: number | null
          created_at?: string
          divergences?: Json | null
          error_attitude?: string | null
          estimated_level?: string | null
          evolution_summary?: string | null
          feedback_preference?: string | null
          grammar_score?: number | null
          id?: string
          idk_count_skill?: number
          idk_count_total?: number
          interest_topics?: string[] | null
          learning_path?: Json | null
          level_confidence?: string | null
          motivation_type?: string | null
          preferred_activities?: string[] | null
          preferred_input_channel?: string | null
          raw_answers?: Json | null
          reading_score?: number | null
          self_assessed_level?: string | null
          self_awareness_score?: number | null
          signal_coverage?: number | null
          speaking_score?: number | null
          strongest_skill?: string | null
          student_id: string
          teacher_id: string
          traits?: Json | null
          updated_at?: string
          vocabulary_score?: number | null
          weakest_skill?: string | null
          weekly_study_time?: string | null
          welcome_test_id?: string | null
          writing_score?: number | null
        }
        Update: {
          ai_summary?: string | null
          ambiguity_tolerance?: string | null
          answer_behaviour?: Json | null
          anxiety_level?: string | null
          communication_score?: number | null
          confidence_listening?: number | null
          confidence_presenting?: number | null
          confidence_reading?: number | null
          confidence_small_talk?: number | null
          confidence_speaking?: number | null
          confidence_writing?: number | null
          created_at?: string
          divergences?: Json | null
          error_attitude?: string | null
          estimated_level?: string | null
          evolution_summary?: string | null
          feedback_preference?: string | null
          grammar_score?: number | null
          id?: string
          idk_count_skill?: number
          idk_count_total?: number
          interest_topics?: string[] | null
          learning_path?: Json | null
          level_confidence?: string | null
          motivation_type?: string | null
          preferred_activities?: string[] | null
          preferred_input_channel?: string | null
          raw_answers?: Json | null
          reading_score?: number | null
          self_assessed_level?: string | null
          self_awareness_score?: number | null
          signal_coverage?: number | null
          speaking_score?: number | null
          strongest_skill?: string | null
          student_id?: string
          teacher_id?: string
          traits?: Json | null
          updated_at?: string
          vocabulary_score?: number | null
          weakest_skill?: string | null
          weekly_study_time?: string | null
          welcome_test_id?: string | null
          writing_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_learning_profiles_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_learning_profiles_welcome_test_id_fkey"
            columns: ["welcome_test_id"]
            isOneToOne: false
            referencedRelation: "student_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      student_progress_goals: {
        Row: {
          accepted_at: string | null
          achieved_at: string | null
          archived_at: string | null
          created_at: string | null
          deleted_at: string | null
          description: string | null
          display_order: number
          goal_type: string
          id: string
          is_achieved: boolean | null
          kind: string
          manual_progress_pct: number | null
          metadata: NonNullable<Json>
          source: string | null
          student_id: string
          target_category: string
          target_date: string | null
          teacher_id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          achieved_at?: string | null
          archived_at?: string | null
          created_at?: string | null
          deleted_at?: string | null
          description?: string | null
          display_order?: number
          goal_type: string
          id?: string
          is_achieved?: boolean | null
          kind?: string
          manual_progress_pct?: number | null
          metadata?: NonNullable<Json>
          source?: string | null
          student_id: string
          target_category?: string
          target_date?: string | null
          teacher_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          achieved_at?: string | null
          archived_at?: string | null
          created_at?: string | null
          deleted_at?: string | null
          description?: string | null
          display_order?: number
          goal_type?: string
          id?: string
          is_achieved?: boolean | null
          kind?: string
          manual_progress_pct?: number | null
          metadata?: NonNullable<Json>
          source?: string | null
          student_id?: string
          target_category?: string
          target_date?: string | null
          teacher_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_progress_goals_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_progress_goals_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_skill_metrics: {
        Row: {
          created_at: string
          current_mastery: number | null
          first_event_at: string | null
          id: string
          last_event_at: string | null
          mastery_history: Json | null
          micro_skill: string | null
          param_version: number
          skill_category: string
          skill_name: string
          student_id: string
          teacher_id: string
          total_events: number | null
          trend: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_mastery?: number | null
          first_event_at?: string | null
          id?: string
          last_event_at?: string | null
          mastery_history?: Json | null
          micro_skill?: string | null
          param_version?: number
          skill_category: string
          skill_name: string
          student_id: string
          teacher_id: string
          total_events?: number | null
          trend?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_mastery?: number | null
          first_event_at?: string | null
          id?: string
          last_event_at?: string | null
          mastery_history?: Json | null
          micro_skill?: string | null
          param_version?: number
          skill_category?: string
          skill_name?: string
          student_id?: string
          teacher_id?: string
          total_events?: number | null
          trend?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_skill_metrics_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_skill_metrics_junk_backup_20261027: {
        Row: {
          backed_up_at: string | null
          created_at: string | null
          current_mastery: number | null
          first_event_at: string | null
          id: string | null
          last_event_at: string | null
          mastery_history: Json | null
          micro_skill: string | null
          param_version: number | null
          skill_category: string | null
          skill_name: string | null
          student_id: string | null
          teacher_id: string | null
          total_events: number | null
          trend: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          created_at?: string | null
          current_mastery?: number | null
          first_event_at?: string | null
          id?: string | null
          last_event_at?: string | null
          mastery_history?: Json | null
          micro_skill?: string | null
          param_version?: number | null
          skill_category?: string | null
          skill_name?: string | null
          student_id?: string | null
          teacher_id?: string | null
          total_events?: number | null
          trend?: string | null
          updated_at?: string | null
        }
        Update: {
          backed_up_at?: string | null
          created_at?: string | null
          current_mastery?: number | null
          first_event_at?: string | null
          id?: string | null
          last_event_at?: string | null
          mastery_history?: Json | null
          micro_skill?: string | null
          param_version?: number | null
          skill_category?: string | null
          skill_name?: string | null
          student_id?: string | null
          teacher_id?: string | null
          total_events?: number | null
          trend?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      student_test_questions: {
        Row: {
          ai_feedback: string | null
          answered_at: string | null
          correct_answer: NonNullable<Json>
          created_at: string | null
          difficulty_level: number | null
          element_type: string | null
          explanation: string | null
          id: string
          is_correct: boolean | null
          question_data: Json | null
          question_index: number
          question_text: string
          question_type: string
          skill_tags: string[] | null
          student_answer: Json | null
          test_id: string
          time_spent_seconds: number | null
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: string | null
          answered_at?: string | null
          correct_answer: NonNullable<Json>
          created_at?: string | null
          difficulty_level?: number | null
          element_type?: string | null
          explanation?: string | null
          id?: string
          is_correct?: boolean | null
          question_data?: Json | null
          question_index: number
          question_text: string
          question_type: string
          skill_tags?: string[] | null
          student_answer?: Json | null
          test_id: string
          time_spent_seconds?: number | null
        }
        Update: {
          ai_feedback?: string | null
          answered_at?: string | null
          correct_answer?: NonNullable<Json>
          created_at?: string | null
          difficulty_level?: number | null
          element_type?: string | null
          explanation?: string | null
          id?: string
          is_correct?: boolean | null
          question_data?: Json | null
          question_index?: number
          question_text?: string
          question_type?: string
          skill_tags?: string[] | null
          student_answer?: Json | null
          test_id?: string
          time_spent_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_test_questions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "student_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      student_tests: {
        Row: {
          ai_generated: boolean | null
          answered_count: number | null
          assigned_at: string | null
          attempt_number: number
          completed_at: string | null
          completion_email_sent_at: string | null
          correct_answers: number | null
          created_at: string | null
          deleted_at: string | null
          description: string | null
          generation_params: Json | null
          id: string
          linked_element_ids: string[] | null
          linked_goal_id: string | null
          previous_attempt_id: string | null
          reviewed_at: string | null
          score_percentage: number | null
          share_expires_at: string | null
          share_token: string | null
          started_at: string | null
          status: string
          student_id: string
          teacher_id: string
          test_type: string
          time_spent_seconds: number | null
          title: string
          total_questions: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean | null
          answered_count?: number | null
          assigned_at?: string | null
          attempt_number?: number
          completed_at?: string | null
          completion_email_sent_at?: string | null
          correct_answers?: number | null
          created_at?: string | null
          deleted_at?: string | null
          description?: string | null
          generation_params?: Json | null
          id?: string
          linked_element_ids?: string[] | null
          linked_goal_id?: string | null
          previous_attempt_id?: string | null
          reviewed_at?: string | null
          score_percentage?: number | null
          share_expires_at?: string | null
          share_token?: string | null
          started_at?: string | null
          status?: string
          student_id: string
          teacher_id: string
          test_type: string
          time_spent_seconds?: number | null
          title: string
          total_questions?: number | null
          updated_at?: string | null
        }
        Update: {
          ai_generated?: boolean | null
          answered_count?: number | null
          assigned_at?: string | null
          attempt_number?: number
          completed_at?: string | null
          completion_email_sent_at?: string | null
          correct_answers?: number | null
          created_at?: string | null
          deleted_at?: string | null
          description?: string | null
          generation_params?: Json | null
          id?: string
          linked_element_ids?: string[] | null
          linked_goal_id?: string | null
          previous_attempt_id?: string | null
          reviewed_at?: string | null
          score_percentage?: number | null
          share_expires_at?: string | null
          share_token?: string | null
          started_at?: string | null
          status?: string
          student_id?: string
          teacher_id?: string
          test_type?: string
          time_spent_seconds?: number | null
          title?: string
          total_questions?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_tests_linked_goal_id_fkey"
            columns: ["linked_goal_id"]
            isOneToOne: false
            referencedRelation: "student_progress_goals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_tests_previous_attempt_id_fkey"
            columns: ["previous_attempt_id"]
            isOneToOne: false
            referencedRelation: "student_tests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_tests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_tests_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          created_at: string
          deleted_at: string | null
          dslm_pacing_mode: number
          dslm_use_roadmap: boolean
          english_level: string | null
          hub_password_hash: string | null
          id: string
          is_demo_student: boolean
          last_pacing_reasoning: Json | null
          last_pacing_recalc_at: string | null
          last_pacing_set_manually: boolean | null
          learning_track: string
          main_goal: string | null
          main_goal_deadline: string | null
          main_goal_target_date: string | null
          name: string
          native_language: string | null
          placement_pending_at: string | null
          send_overdue_emails: boolean | null
          student_email: string | null
          teacher_email: string | null
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          dslm_pacing_mode?: number
          dslm_use_roadmap?: boolean
          english_level?: string | null
          hub_password_hash?: string | null
          id?: string
          is_demo_student?: boolean
          last_pacing_reasoning?: Json | null
          last_pacing_recalc_at?: string | null
          last_pacing_set_manually?: boolean | null
          learning_track?: string
          main_goal?: string | null
          main_goal_deadline?: string | null
          main_goal_target_date?: string | null
          name: string
          native_language?: string | null
          placement_pending_at?: string | null
          send_overdue_emails?: boolean | null
          student_email?: string | null
          teacher_email?: string | null
          teacher_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          dslm_pacing_mode?: number
          dslm_use_roadmap?: boolean
          english_level?: string | null
          hub_password_hash?: string | null
          id?: string
          is_demo_student?: boolean
          last_pacing_reasoning?: Json | null
          last_pacing_recalc_at?: string | null
          last_pacing_set_manually?: boolean | null
          learning_track?: string
          main_goal?: string | null
          main_goal_deadline?: string | null
          main_goal_target_date?: string | null
          name?: string
          native_language?: string | null
          placement_pending_at?: string | null
          send_overdue_emails?: boolean | null
          student_email?: string | null
          teacher_email?: string | null
          teacher_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscription_events: {
        Row: {
          created_at: string
          email: string | null
          event_data: Json | null
          event_type: string
          id: string
          new_plan_type: string | null
          old_plan_type: string | null
          stripe_event_id: string | null
          teacher_id: string
          tokens_added: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          new_plan_type?: string | null
          old_plan_type?: string | null
          stripe_event_id?: string | null
          teacher_id: string
          tokens_added?: number | null
        }
        Update: {
          created_at?: string
          email?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          new_plan_type?: string | null
          old_plan_type?: string | null
          stripe_event_id?: string | null
          teacher_id?: string
          tokens_added?: number | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string
          current_period_start: string
          email: string | null
          id: string
          monthly_limit: number
          stripe_customer_id: string
          stripe_subscription_id: string
          subscription_status: string
          subscription_type: string
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end: string
          current_period_start: string
          email?: string | null
          id?: string
          monthly_limit: number
          stripe_customer_id: string
          stripe_subscription_id: string
          subscription_status: string
          subscription_type: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          email?: string | null
          id?: string
          monthly_limit?: number
          stripe_customer_id?: string
          stripe_subscription_id?: string
          subscription_status?: string
          subscription_type?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      system_health_metrics: {
        Row: {
          alerts_emitted: number
          created_at: string
          error_message: string | null
          id: string
          loop_id: string
          metadata: Json | null
          rows_processed: number | null
          run_finished_at: string | null
          run_started_at: string
          signals_emitted: number
          status: string
        }
        ComputedFields: never
        Insert: {
          alerts_emitted?: number
          created_at?: string
          error_message?: string | null
          id?: string
          loop_id: string
          metadata?: Json | null
          rows_processed?: number | null
          run_finished_at?: string | null
          run_started_at?: string
          signals_emitted?: number
          status?: string
        }
        Update: {
          alerts_emitted?: number
          created_at?: string
          error_message?: string | null
          id?: string
          loop_id?: string
          metadata?: Json | null
          rows_processed?: number | null
          run_finished_at?: string | null
          run_started_at?: string
          signals_emitted?: number
          status?: string
        }
        Relationships: []
      }
      teacher_ai_eval_feedback: {
        Row: {
          created_at: string | null
          exercise_index: number
          exercise_type: string
          feedback_text: string | null
          id: string
          quality_score: number | null
          question_index: number
          teacher_id: string
          thumbs_up: boolean
          worksheet_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          exercise_index: number
          exercise_type: string
          feedback_text?: string | null
          id?: string
          quality_score?: number | null
          question_index: number
          teacher_id: string
          thumbs_up: boolean
          worksheet_id: string
        }
        Update: {
          created_at?: string | null
          exercise_index?: number
          exercise_type?: string
          feedback_text?: string | null
          id?: string
          quality_score?: number | null
          question_index?: number
          teacher_id?: string
          thumbs_up?: boolean
          worksheet_id?: string
        }
        Relationships: []
      }
      teacher_alerts: {
        Row: {
          alert_type: string
          created_at: string
          cta_label: string | null
          cta_url: string | null
          expires_at: string | null
          id: string
          idempotency_key: string | null
          is_dismissed: boolean
          is_read: boolean
          message: string
          payload: NonNullable<Json>
          severity: string
          source_loop_id: string | null
          teacher_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          expires_at?: string | null
          id?: string
          idempotency_key?: string | null
          is_dismissed?: boolean
          is_read?: boolean
          message: string
          payload?: NonNullable<Json>
          severity?: string
          source_loop_id?: string | null
          teacher_id: string
          title: string
          updated_at?: string
        }
        Update: {
          alert_type?: string
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          expires_at?: string | null
          id?: string
          idempotency_key?: string | null
          is_dismissed?: boolean
          is_read?: boolean
          message?: string
          payload?: NonNullable<Json>
          severity?: string
          source_loop_id?: string | null
          teacher_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      test_cleanup_backup_20261028: {
        Row: {
          backed_up_at: string
          id: number
          row_data: NonNullable<Json>
          row_id: string
          tbl: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          id?: number
          row_data: NonNullable<Json>
          row_id: string
          tbl: string
        }
        Update: {
          backed_up_at?: string
          id?: number
          row_data?: NonNullable<Json>
          row_id?: string
          tbl?: string
        }
        Relationships: []
      }
      test_skill_results: {
        Row: {
          applied_at: string | null
          applied_to_element_id: string | null
          correct_answers: number
          created_at: string | null
          element_type: string
          id: string
          score_percentage: number | null
          skill_tags: string[] | null
          student_id: string
          suggested_rating: number | null
          test_id: string
          total_questions: number
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          applied_to_element_id?: string | null
          correct_answers?: number
          created_at?: string | null
          element_type: string
          id?: string
          score_percentage?: number | null
          skill_tags?: string[] | null
          student_id: string
          suggested_rating?: number | null
          test_id: string
          total_questions?: number
        }
        Update: {
          applied_at?: string | null
          applied_to_element_id?: string | null
          correct_answers?: number
          created_at?: string | null
          element_type?: string
          id?: string
          score_percentage?: number | null
          skill_tags?: string[] | null
          student_id?: string
          suggested_rating?: number | null
          test_id?: string
          total_questions?: number
        }
        Relationships: [
          {
            foreignKeyName: "test_skill_results_applied_to_element_id_fkey"
            columns: ["applied_to_element_id"]
            isOneToOne: false
            referencedRelation: "student_learning_elements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_skill_results_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_skill_results_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "student_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      token_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          reference_id: string | null
          teacher_email: string | null
          teacher_id: string
          transaction_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          teacher_email?: string | null
          teacher_id: string
          transaction_type: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          teacher_email?: string | null
          teacher_id?: string
          transaction_type?: string
        }
        Relationships: []
      }
      user_events: {
        Row: {
          created_at: string | null
          event_data: Json | null
          event_type: string
          id: string
          ip_address: string | null
          session_id: string | null
          user_agent: string | null
          user_identifier: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_identifier: string
        }
        Update: {
          created_at?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_identifier?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      worksheet_drawings: {
        Row: {
          created_at: string
          drawing_data: NonNullable<Json>
          id: string
          teacher_id: string
          updated_at: string
          worksheet_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drawing_data?: NonNullable<Json>
          id?: string
          teacher_id: string
          updated_at?: string
          worksheet_id: string
        }
        Update: {
          created_at?: string
          drawing_data?: NonNullable<Json>
          id?: string
          teacher_id?: string
          updated_at?: string
          worksheet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worksheet_drawings_worksheet_id_fkey"
            columns: ["worksheet_id"]
            isOneToOne: true
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      worksheet_student_answers: {
        Row: {
          ai_evaluation: Json | null
          answers: NonNullable<Json>
          audio_answers: Json | null
          completed_at: string | null
          eval_trigger: string | null
          exercise_index: number
          exercise_type: string
          id: string
          is_completed: boolean
          item_evaluations: Json | null
          last_ai_eval_at: string | null
          last_saved_at: string
          mastery: number | null
          started_at: string
          student_email: string
          time_spent_ms: number | null
          worksheet_id: string
        }
        ComputedFields: never
        Insert: {
          ai_evaluation?: Json | null
          answers?: NonNullable<Json>
          audio_answers?: Json | null
          completed_at?: string | null
          eval_trigger?: string | null
          exercise_index: number
          exercise_type: string
          id?: string
          is_completed?: boolean
          item_evaluations?: Json | null
          last_ai_eval_at?: string | null
          last_saved_at?: string
          mastery?: number | null
          started_at?: string
          student_email: string
          time_spent_ms?: number | null
          worksheet_id: string
        }
        Update: {
          ai_evaluation?: Json | null
          answers?: NonNullable<Json>
          audio_answers?: Json | null
          completed_at?: string | null
          eval_trigger?: string | null
          exercise_index?: number
          exercise_type?: string
          id?: string
          is_completed?: boolean
          item_evaluations?: Json | null
          last_ai_eval_at?: string | null
          last_saved_at?: string
          mastery?: number | null
          started_at?: string
          student_email?: string
          time_spent_ms?: number | null
          worksheet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worksheet_student_answers_worksheet_id_fkey"
            columns: ["worksheet_id"]
            isOneToOne: false
            referencedRelation: "worksheets"
            referencedColumns: ["id"]
          },
        ]
      }
      worksheets: {
        Row: {
          ai_response: string
          ai_response_raw: string | null
          audio_duration: number | null
          audio_transcript: string | null
          audio_url: string | null
          audio_voice: string | null
          city: string | null
          country: string | null
          created_at: string
          deleted_at: string | null
          download_count: number
          form_data: NonNullable<Json>
          generation_time_seconds: number | null
          html_content: string
          id: string
          ip_address: string | null
          is_public: boolean
          last_modified_at: string
          last_shared_at: string | null
          media_metadata: Json | null
          prompt: string
          public_exercise_types: string[] | null
          public_level: string | null
          public_slug: string | null
          public_topic: string | null
          public_view_count: number
          published_at: string | null
          referrer_url: string | null
          selected_audio: Json | null
          selected_image: Json | null
          sequence_number: number
          session_id: string | null
          share_expires_at: string | null
          share_recipient_email: string | null
          share_token: string | null
          status: string
          student_id: string | null
          teacher_email: string | null
          teacher_id: string | null
          title: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_response: string
          ai_response_raw?: string | null
          audio_duration?: number | null
          audio_transcript?: string | null
          audio_url?: string | null
          audio_voice?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          deleted_at?: string | null
          download_count?: number
          form_data: NonNullable<Json>
          generation_time_seconds?: number | null
          html_content: string
          id?: string
          ip_address?: string | null
          is_public?: boolean
          last_modified_at?: string
          last_shared_at?: string | null
          media_metadata?: Json | null
          prompt: string
          public_exercise_types?: string[] | null
          public_level?: string | null
          public_slug?: string | null
          public_topic?: string | null
          public_view_count?: number
          published_at?: string | null
          referrer_url?: string | null
          selected_audio?: Json | null
          selected_image?: Json | null
          sequence_number?: number
          session_id?: string | null
          share_expires_at?: string | null
          share_recipient_email?: string | null
          share_token?: string | null
          status?: string
          student_id?: string | null
          teacher_email?: string | null
          teacher_id?: string | null
          title?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          ai_response?: string
          ai_response_raw?: string | null
          audio_duration?: number | null
          audio_transcript?: string | null
          audio_url?: string | null
          audio_voice?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          deleted_at?: string | null
          download_count?: number
          form_data?: NonNullable<Json>
          generation_time_seconds?: number | null
          html_content?: string
          id?: string
          ip_address?: string | null
          is_public?: boolean
          last_modified_at?: string
          last_shared_at?: string | null
          media_metadata?: Json | null
          prompt?: string
          public_exercise_types?: string[] | null
          public_level?: string | null
          public_slug?: string | null
          public_topic?: string | null
          public_view_count?: number
          published_at?: string | null
          referrer_url?: string | null
          selected_audio?: Json | null
          selected_image?: Json | null
          sequence_number?: number
          session_id?: string | null
          share_expires_at?: string | null
          share_recipient_email?: string | null
          share_token?: string | null
          status?: string
          student_id?: string | null
          teacher_email?: string | null
          teacher_id?: string | null
          title?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      worksheets_ai_response_backup_20261027: {
        Row: {
          ai_response: string | null
          backed_up_at: string
          html_content: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          ai_response?: string | null
          backed_up_at?: string
          html_content?: string | null
          id: string
        }
        Update: {
          ai_response?: string | null
          backed_up_at?: string
          html_content?: string | null
          id?: string
        }
        Relationships: []
      }
      wt_signal_feedback: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          interpretation_version: number | null
          signal_key: string
          signal_value: string | null
          student_id: string
          teacher_id: string
          test_id: string | null
          updated_at: string
          verdict: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          interpretation_version?: number | null
          signal_key: string
          signal_value?: string | null
          student_id: string
          teacher_id?: string
          test_id?: string | null
          updated_at?: string
          verdict: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          interpretation_version?: number | null
          signal_key?: string
          signal_value?: string | null
          student_id?: string
          teacher_id?: string
          test_id?: string | null
          updated_at?: string
          verdict?: string
        }
        Relationships: [
          {
            foreignKeyName: "wt_signal_feedback_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wt_signal_feedback_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "student_tests"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      billing_daily_charge_coverage: {
        Row: {
          chargeable: number | null
          charged: number | null
          created_owned: number | null
          day: string | null
          excluded: number | null
          ratio: number | null
          refused: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      conversion_funnel: {
        Row: {
          date: string | null
          download_attempts_locked: number | null
          download_attempts_unlocked: number | null
          form_abandons_page_leave: number | null
          form_abandons_tab_switch: number | null
          form_starts: number | null
          form_submits: number | null
          payment_button_clicks: number | null
          stripe_payments_success: number | null
          worksheet_generation_completes: number | null
          worksheet_generation_starts: number | null
          worksheet_view_ends_page_leave: number | null
          worksheet_view_ends_tab_switch: number | null
          worksheet_views: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      popular_form_params: {
        Row: {
          avg_generation_time: number | null
          english_level: string | null
          lesson_goal: string | null
          lesson_time: string | null
          lesson_topic: string | null
          usage_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      student_category_metrics: {
        Row: {
          avg_mastery: number | null
          category: string | null
          last_activity: string | null
          skill_count: number | null
          student_id: string | null
          teacher_id: string | null
          total_events: number | null
          trend: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "student_skill_metrics_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_micro_skill_metrics: {
        Row: {
          avg_mastery: number | null
          last_activity: string | null
          micro_skill: string | null
          nano_skill_count: number | null
          skill_category: string | null
          student_id: string | null
          teacher_id: string | null
          total_events: number | null
          trend: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "student_skill_metrics_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      add_student_event: {
        Args: {
          p_element_type?: string
          p_event_payload?: Json
          p_event_source: string
          p_event_type: string
          p_session_id?: string
          p_skill_ids?: string[]
          p_source_id?: string
          p_student_id: string
          p_teacher_id: string
        }
        Returns: string
      }
      add_student_event_internal: {
        Args: {
          p_element_type?: string
          p_event_payload?: Json
          p_event_source: string
          p_event_type: string
          p_session_id?: string
          p_skill_ids?: string[]
          p_source_id?: string
          p_student_id: string
          p_teacher_id: string
        }
        Returns: string
      }
      add_tokens: {
        Args: {
          p_amount: number
          p_description: string
          p_reference_id?: string
          p_teacher_id: string
        }
        Returns: undefined
      }
      apply_intake_extraction: {
        Args: {
          p_includes: Json
          p_model: string
          p_payload: Json
          p_raw_text: string
          p_student_id: string
        }
        Returns: Json
      }
      backfill_profile_v2: {
        Args: { p_dry_run?: boolean; p_items: Json; p_run_id: string }
        Returns: Json
      }
      backfill_skill_metrics: {
        Args: { p_student_id?: string }
        Returns: number
      }
      billing_days_below_charge_threshold: {
        Args: { p_days?: number; p_threshold?: number }
        Returns: {
          chargeable: number
          charged: number
          day: string
          ratio: number
          refused: number
        }[]
      }
      book_public_slot: {
        Args: {
          p_slot_id: string
          p_student_email: string
          p_student_name: string
        }
        Returns: Json
      }
      calculate_test_results: { Args: { p_test_id: string }; Returns: Json }
      claim_homework_answer_ai_attempt: {
        Args: { p_id: string }
        Returns: boolean
      }
      claim_pending_ai_evaluations: {
        Args: {
          p_limit?: number
          p_student_email?: string
          p_worksheet_id?: string
        }
        Returns: {
          answers: NonNullable<Json>
          attempts: number
          context: Json | null
          created_at: string
          english_level: string | null
          error_message: string | null
          exercise_index: number
          exercise_type: string
          id: string
          locked_at: string | null
          processed_at: string | null
          status: string
          student_email: string
          worksheet_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "pending_worksheet_ai_evaluations"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_unclaimed_placement_student: {
        Args: {
          p_new_teacher_id: string
          p_student_id: string
          p_teacher_email?: string
        }
        Returns: boolean
      }
      clean_old_geolocation_cache: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_engine_rate_limits: {
        Args: { p_older_than_seconds?: number }
        Returns: number
      }
      cleanup_worksheet_base64: {
        Args: Record<PropertyKey, never>
        Returns: {
          table_size_after: string
          table_size_before: string
          worksheets_cleaned: number
        }[]
      }
      compute_skill_metric: {
        Args: {
          p_skill_category: string
          p_skill_name: string
          p_student_id: string
          p_teacher_id: string
        }
        Returns: undefined
      }
      consume_engine_rate_limit: {
        Args: {
          p_bucket: string
          p_key: string
          p_limit: number
          p_window_seconds: number
        }
        Returns: Json
      }
      consume_exercise_credit: {
        Args: {
          p_action: string
          p_action_ref: string
          p_count?: number
          p_worksheet_id: string
        }
        Returns: Json
      }
      consume_newsletter_rate_limit: {
        Args: {
          p_action: string
          p_key_hash: string
          p_limit: number
          p_window_seconds: number
        }
        Returns: boolean
      }
      consume_token: {
        Args: { p_teacher_id: string; p_worksheet_id: string }
        Returns: boolean
      }
      consume_token_internal: {
        Args: { p_teacher_id: string; p_worksheet_id: string }
        Returns: boolean
      }
      create_mcp_token: {
        Args: { _expires_at?: string; _name: string }
        Returns: {
          id: string
          token: string
          token_prefix: string
        }[]
      }
      delete_mark_done_evaluation: {
        Args: {
          p_exercise_index: number
          p_student_id: string
          p_worksheet_id: string
        }
        Returns: number
      }
      dslm_effective_mastery: {
        Args: { p_last_event_at: string; p_mastery: number; p_now: string }
        Returns: number
      }
      dslm_event_weight: {
        Args: { p_event_source: string; p_payload: Json }
        Returns: number
      }
      dslm_validation_report: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      engine_pre_check: { Args: { p_user_id: string }; Returns: Json }
      extract_micro_skill: { Args: { skill_name: string }; Returns: string }
      extract_skill_category: { Args: { skill_name: string }; Returns: string }
      find_student_by_email: {
        Args: { p_email: string; p_teacher_id: string }
        Returns: {
          id: string
          name: string
        }[]
      }
      finish_placement_learning_path: {
        Args: {
          p_context?: Json
          p_error?: string
          p_lease: string
          p_phases: Json
          p_terminal?: boolean
          p_token: string
        }
        Returns: Json
      }
      finish_placement_next_steps: {
        Args: {
          p_context?: Json
          p_error?: string
          p_lease: string
          p_suggestions: Json
          p_terminal?: boolean
          p_token: string
        }
        Returns: Json
      }
      generate_flashcard_share_token: {
        Args: {
          p_expires_hours?: number
          p_set_id: string
          p_teacher_id: string
        }
        Returns: string
      }
      generate_homework_share_token: {
        Args: { p_homework_id: string; p_teacher_id: string }
        Returns: string
      }
      generate_public_slug: {
        Args: { p_id: string; p_title: string }
        Returns: string
      }
      generate_test_share_token: {
        Args: {
          p_expires_hours?: number
          p_teacher_id: string
          p_test_id: string
        }
        Returns: string
      }
      generate_worksheet_share_token: {
        Args: {
          p_expires_hours?: number
          p_teacher_id: string
          p_worksheet_id: string
        }
        Returns: string
      }
      get_active_model_issues: {
        Args: Record<PropertyKey, never>
        Returns: {
          count: number
          last_seen: string
          model: string
          provider: string
        }[]
      }
      get_download_session_by_token: {
        Args: { p_session_token: string }
        Returns: {
          created_at: string
          downloads_count: number
          expires_at: string
          id: string
          payment_id: string
          session_token: string
          worksheet_id: string
        }[]
      }
      get_flashcard_cards_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          back_text: string
          card_position: number
          cefr_level: string
          created_at: string
          created_by_student: boolean
          front_example: string
          front_text: string
          id: string
          set_id: string
          source_type: string
        }[]
      }
      get_flashcard_cards_for_learning: {
        Args: { p_learner_identifier: string; p_set_id: string }
        Returns: {
          back_text: string
          card_id: string
          card_position: number
          correct_count: number
          direction: number
          easiness_factor: number
          front_example: string
          front_text: string
          incorrect_count: number
          interval_days: number
          next_review_date: string
          repetition: number
          total_reviews: number
        }[]
      }
      get_flashcard_set_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          cards_count: number
          created_at: string
          description: string
          id: string
          is_bidirectional: boolean
          student_name: string
          student_native_language: string
          teacher_email: string
          teacher_first_name: string
          teacher_last_name: string
          title: string
        }[]
      }
      get_flashcard_set_is_bidirectional: {
        Args: { p_set_id: string }
        Returns: boolean
      }
      get_homework_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          audio_url: string
          created_at: string
          deadline: string
          id: string
          selected_audio: Json
          selected_exercises: Json
          selected_image: Json
          source_worksheet_title: string
          student_english_level: string
          student_name: string
          teacher_email: string
          teacher_first_name: string
          teacher_last_name: string
          title: string
        }[]
      }
      get_homework_comments: {
        Args: { p_homework_id: string; p_student_email: string }
        Returns: {
          comment_text: string
          created_at: string
          exercise_index: number
          id: string
          updated_at: string
        }[]
      }
      get_homework_exercises_by_share_token: {
        Args: { p_share_token: string; p_student_email: string }
        Returns: {
          audio_url: string
          selected_audio: Json
          selected_exercises: Json
          selected_image: Json
        }[]
      }
      get_homework_owner_ids: {
        Args: { p_homework_id: string }
        Returns: {
          student_id: string
          teacher_id: string
        }[]
      }
      get_homework_review_by_share_token: {
        Args: { p_share_token: string; p_student_email: string }
        Returns: Json
      }
      get_homework_state_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          completed_at: string
          completed_by_teacher: boolean
          id: string
          reviewed_at: string
          source_worksheet_id: string
        }[]
      }
      get_homework_status_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          completed_at: string
          id: string
          reviewed_at: string
          source_worksheet_id: string
        }[]
      }
      get_learner_mastered_counts: {
        Args: { p_learner_identifier: string }
        Returns: {
          mastered_count: number
          set_id: string
        }[]
      }
      get_public_calendar_settings: {
        Args: { p_token: string }
        Returns: {
          allow_student_reschedule: boolean
          auto_create_meet_link: boolean | null
          auto_create_student_meeting_link: boolean
          buffer_minutes: number
          created_at: string
          currency: string | null
          default_booking_mode: string
          default_lesson_duration_minutes: number
          default_lesson_price: number | null
          default_meeting_link: string | null
          display_end_hour: number
          display_start_hour: number
          enforce_slot_limit: boolean
          gcal_color_available: string | null
          gcal_color_booked: string | null
          gcal_color_completed: string | null
          gcal_color_no_show: string | null
          gcal_color_pending: string | null
          gcal_default_color: string | null
          gcal_default_reminder_minutes: number | null
          gcal_integration_enabled: boolean
          gcal_on_cancel_action: string | null
          gcal_sync_available_new: boolean | null
          gcal_sync_available_on_cancel: boolean | null
          gcal_sync_booked: boolean | null
          gcal_sync_mode: string | null
          gcal_sync_pending: boolean | null
          hub_token: string | null
          id: string
          max_slots_per_student_per_week: number | null
          min_cancellation_hours: number | null
          notify_email_on_booking: boolean
          notify_email_on_cancellation: boolean
          notify_email_on_confirmation: boolean
          notify_email_on_lesson_created: boolean
          notify_email_on_rejection: boolean
          notify_email_on_reschedule: boolean
          notify_on_booking: boolean
          notify_on_cancellation: boolean
          notify_payment_reminder: boolean
          notify_student_reminder_hours: number | null
          payment_tracking_enabled: boolean
          public_calendar_enabled: boolean
          public_calendar_slug: string | null
          public_calendar_token: string | null
          teacher_id: string
          timezone: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "calendar_settings"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_public_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          component: string
          error_count_24h: number
          last_incident_at: string
          status: string
        }[]
      }
      get_public_teacher_contact: {
        Args: { p_teacher_id: string }
        Returns: {
          email: string
          first_name: string
          last_name: string
        }[]
      }
      get_public_worksheet_by_slug: {
        Args: { p_slug: string }
        Returns: {
          ai_response: string
          html_content: string
          id: string
          is_public: boolean
          public_level: string
          public_slug: string
          public_topic: string
          published_at: string
          title: string
        }[]
      }
      get_student_dslm_state_vector: {
        Args: { p_student_id: string; p_teacher_id: string }
        Returns: Json
      }
      get_student_homework_answers: {
        Args: { p_homework_id: string; p_student_email: string }
        Returns: {
          ai_evaluation: Json
          answers: Json
          audio_answers: Json
          exercise_index: number
          exercise_type: string
          id: string
          is_submitted: boolean
          item_evaluations: Json
          last_saved_at: string
          mastery: number
          started_at: string
          submitted_at: string
        }[]
      }
      get_student_homework_answers_by_share_token: {
        Args: {
          p_homework_id: string
          p_share_token: string
          p_student_email: string
        }
        Returns: {
          ai_evaluation: Json
          answers: Json
          audio_answers: Json
          exercise_index: number
          exercise_type: string
          id: string
          is_submitted: boolean
          item_evaluations: Json
          last_saved_at: string
          mastery: number
          started_at: string
          submitted_at: string
        }[]
      }
      get_student_meeting_link: {
        Args: { p_student_id: string; p_teacher_id: string }
        Returns: string
      }
      get_student_tags: {
        Args: { p_student_id: string; p_teacher_id: string }
        Returns: string[]
      }
      get_test_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          created_at: string
          description: string
          id: string
          status: string
          student_name: string
          teacher_email: string
          teacher_first_name: string
          teacher_last_name: string
          test_type: string
          title: string
          total_questions: number
        }[]
      }
      get_test_context_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          generation_params: Json
          id: string
          student_id: string
          student_native_language: string
          teacher_id: string
        }[]
      }
      get_test_questions_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          ai_feedback: string | null
          answered_at: string | null
          correct_answer: NonNullable<Json>
          created_at: string | null
          difficulty_level: number | null
          element_type: string | null
          explanation: string | null
          id: string
          is_correct: boolean | null
          question_data: Json | null
          question_index: number
          question_text: string
          question_type: string
          skill_tags: string[] | null
          student_answer: Json | null
          test_id: string
          time_spent_seconds: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "student_test_questions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_test_status_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          is_expired: boolean
          teacher_email: string
          test_exists: boolean
        }[]
      }
      get_token_balance: { Args: { p_teacher_id: string }; Returns: number }
      get_worksheet_by_share_token: {
        Args: { p_share_token: string }
        Returns: {
          ai_response: string
          audio_url: string
          created_at: string
          html_content: string
          id: string
          selected_audio: Json
          selected_image: Json
          teacher_email: string
          title: string
        }[]
      }
      get_worksheet_live_answers: {
        Args: { p_worksheet_id: string }
        Returns: {
          ai_evaluation: Json
          answers: Json
          audio_answers: Json
          exercise_index: number
          exercise_type: string
          id: string
          item_evaluations: Json
          last_saved_at: string
          mastery: number
          student_email: string
        }[]
      }
      get_worksheet_student_answers: {
        Args: { p_student_email: string; p_worksheet_id: string }
        Returns: {
          ai_evaluation: Json
          answers: Json
          audio_answers: Json
          completed_at: string
          exercise_index: number
          exercise_type: string
          id: string
          is_completed: boolean
          item_evaluations: Json
          last_saved_at: string
          mastery: number
          started_at: string
        }[]
      }
      get_worksheet_student_answers_by_share_token: {
        Args: {
          p_share_token: string
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: {
          ai_evaluation: Json
          answers: Json
          audio_answers: Json
          completed_at: string
          exercise_index: number
          exercise_type: string
          id: string
          is_completed: boolean
          item_evaluations: Json
          last_saved_at: string
          mastery: number
          started_at: string
        }[]
      }
      has_homework_student_access: {
        Args: {
          p_homework_id: string
          p_share_token: string
          p_student_email: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_worksheet_student_access: {
        Args: {
          p_share_token: string
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: boolean
      }
      homework_answer_value_present: {
        Args: { p_value: Json }
        Returns: boolean
      }
      homework_question_has_answer: {
        Args: { p_answers: Json; p_audio: Json; p_q: number }
        Returns: boolean
      }
      increment_download_session_by_token: {
        Args: { p_session_token: string }
        Returns: {
          downloads_count: number
          expires_at: string
        }[]
      }
      increment_worksheet_download_count: {
        Args: { p_worksheet_id: string }
        Returns: number
      }
      insert_homework_submission_notification: {
        Args: { p_homework_id: string; p_message?: string }
        Returns: undefined
      }
      insert_homework_submission_notification_by_share_token: {
        Args: {
          p_homework_id: string
          p_share_token: string
          p_student_email: string
        }
        Returns: undefined
      }
      insert_public_booking_notification: {
        Args: {
          p_message: string
          p_metadata?: Json
          p_notification_type: string
          p_slot_id?: string
          p_student_name?: string
          p_teacher_id: string
        }
        Returns: string
      }
      insert_worksheet_bypass_limit:
        | {
            Args: {
              p_ai_response: string
              p_city?: string
              p_country?: string
              p_form_data: Json
              p_generation_time_seconds: number
              p_html_content: string
              p_ip_address: string
              p_prompt: string
              p_status: string
              p_title: string
              p_user_id: string
            }
            Returns: {
              created_at: string
              id: string
              title: string
            }[]
          }
        | {
            Args: {
              p_ai_response: string
              p_city?: string
              p_country?: string
              p_form_data: Json
              p_generation_time_seconds: number
              p_html_content: string
              p_ip_address: string
              p_prompt: string
              p_status: string
              p_teacher_email?: string
              p_title: string
              p_user_id: string
            }
            Returns: {
              created_at: string
              id: string
              title: string
            }[]
          }
      is_free_generation_window: { Args: { p_at?: string }; Returns: boolean }
      is_user_anonymous: { Args: { user_id: string }; Returns: boolean }
      keep_ai_alternative_ratings: {
        Args: { p_new: Json; p_old: Json }
        Returns: Json
      }
      knowledge_entry_dslm_ratings: { Args: { p_entry: Json }; Returns: Json }
      list_homework_answers_needing_ai_evaluation: {
        Args: { p_limit?: number }
        Returns: {
          answers: Json
          audio_answers: Json
          exercise_index: number
          exercise_type: string
          homework_id: string
          id: string
          item_evaluations: Json
          last_saved_at: string
          student_email: string
        }[]
      }
      list_public_worksheets: {
        Args: {
          p_level?: string
          p_limit?: number
          p_offset?: number
          p_topic?: string
        }
        Returns: {
          id: string
          public_exercise_types: string[]
          public_level: string
          public_slug: string
          public_topic: string
          public_view_count: number
          published_at: string
          title: string
        }[]
      }
      list_worksheet_answers_needing_ai_evaluation: {
        Args: { p_limit?: number }
        Returns: {
          exercise_index: number
          exercise_type: string
          student_email: string
          worksheet_id: string
        }[]
      }
      load_homework_mistake_source: {
        Args: { p_homework_id: string }
        Returns: Json
      }
      log_dslm_decision: {
        Args: {
          p_decision_type: string
          p_payload?: Json
          p_source_id?: string
          p_student_id: string
        }
        Returns: string
      }
      log_homework_submitted_event: {
        Args: {
          p_event_payload: Json
          p_homework_id: string
          p_student_email: string
        }
        Returns: string
      }
      log_welcome_test_event_by_share_token: {
        Args: {
          p_answer_id: string
          p_element_type?: string
          p_event_payload: Json
          p_event_type: string
          p_legacy_answer_id: string
          p_share_token: string
          p_skill_ids?: string[]
        }
        Returns: string
      }
      mark_ai_evaluation_done: {
        Args: {
          p_exercise_index: number
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: undefined
      }
      mark_attention_seen: {
        Args: {
          p_actor_key: string
          p_actor_type: string
          p_student_id: string
          p_subject_id?: string
          p_surface: string
        }
        Returns: undefined
      }
      mark_homework_answer_ai_not_evaluable: {
        Args: { p_id: string; p_note?: string }
        Returns: undefined
      }
      mark_homework_completed: {
        Args: {
          p_homework_id: string
          p_is_teacher?: boolean
          p_user_id: string
        }
        Returns: Json
      }
      mark_homework_completed_internal: {
        Args: {
          p_homework_id: string
          p_is_teacher?: boolean
          p_user_id: string
        }
        Returns: Json
      }
      mark_knowledge_current: {
        Args: { p_entry_id: string; p_teacher_id: string }
        Returns: boolean
      }
      mark_knowledge_outdated: {
        Args: { p_entry_id: string; p_reason?: string; p_teacher_id: string }
        Returns: boolean
      }
      mark_worksheet_answer_not_evaluable: {
        Args: {
          p_exercise_index: number
          p_exercise_type: string
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: undefined
      }
      merge_homework_answers: {
        Args: { p_new: Json; p_stored: Json }
        Returns: Json
      }
      merge_homework_audio_answers: {
        Args: { p_new: Json; p_stored: Json }
        Returns: Json
      }
      merge_homework_item_evaluations: {
        Args: { p_answers: Json; p_audio: Json; p_new: Json; p_stored: Json }
        Returns: Json
      }
      needs_ai_evaluation: {
        Args: {
          p_exercise_index: number
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: boolean
      }
      needs_ai_evaluation_by_share_token: {
        Args: {
          p_exercise_index: number
          p_share_token: string
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: boolean
      }
      normalize_dslm_ratings: { Args: { p_ratings: Json }; Returns: Json }
      normalize_tag: { Args: { tag: string }; Returns: string }
      queue_worksheet_ai_evaluation: {
        Args: {
          p_answers: Json
          p_context?: Json
          p_english_level?: string
          p_exercise_index: number
          p_exercise_type: string
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: string
      }
      queue_worksheet_ai_evaluation_by_share_token: {
        Args: {
          p_answers: Json
          p_context?: Json
          p_english_level?: string
          p_exercise_index: number
          p_exercise_type: string
          p_share_token: string
          p_student_email: string
          p_worksheet_id: string
        }
        Returns: string
      }
      reactivate_user_account: {
        Args: { user_email: string }
        Returns: boolean
      }
      reconcile_welcome_test_events: {
        Args: { p_events: Json; p_test_id: string }
        Returns: Json
      }
      reopen_homework: { Args: { p_homework_id: string }; Returns: Json }
      request_homework_redo: { Args: { p_homework_id: string }; Returns: Json }
      reserve_placement_learning_path: {
        Args: { p_token: string }
        Returns: Json
      }
      reserve_placement_next_steps: { Args: { p_token: string }; Returns: Json }
      revoke_mcp_token: { Args: { _id: string }; Returns: undefined }
      rollback_intake_extraction: {
        Args: { p_extraction_id: string }
        Returns: undefined
      }
      sanitize_homework_item_evaluations: {
        Args: { p_exercise: Json; p_items: Json }
        Returns: Json
      }
      save_flashcard_progress: {
        Args: {
          p_card_id: string
          p_correct_count: number
          p_direction: number
          p_easiness_factor: number
          p_incorrect_count: number
          p_interval_days: number
          p_last_quality_rating: number
          p_last_response_time_ms: number
          p_learner_identifier: string
          p_next_review_date: string
          p_repetition: number
          p_set_id: string
          p_total_reviews: number
        }
        Returns: undefined
      }
      save_homework_answer:
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_homework_id: string
              p_student_email: string
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_homework_id: string
              p_student_email: string
              p_time_spent_ms?: number
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_homework_id: string
              p_mastery?: number
              p_student_email: string
              p_time_spent_ms?: number
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_homework_id: string
              p_item_evaluations?: Json
              p_mastery?: number
              p_student_email: string
              p_time_spent_ms?: number
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_audio_answers?: Json
              p_exercise_index: number
              p_exercise_type: string
              p_homework_id: string
              p_item_evaluations?: Json
              p_mastery?: number
              p_student_email: string
              p_time_spent_ms?: number
            }
            Returns: string
          }
      save_homework_answer_by_share_token: {
        Args: {
          p_answers: Json
          p_audio_answers?: Json
          p_exercise_index: number
          p_exercise_type: string
          p_homework_id: string
          p_item_evaluations?: Json
          p_mastery?: number
          p_share_token: string
          p_student_email: string
          p_time_spent_ms?: number
        }
        Returns: string
      }
      save_homework_mistake_flashcards: {
        Args: {
          p_cards: Json
          p_homework_id: string
          p_share_token: string
          p_snapshot: Json
          p_student_email: string
          p_teacher_id: string
        }
        Returns: Json
      }
      save_mark_done_evaluation: {
        Args: {
          p_element_type: string
          p_exercise_index: number
          p_exercise_title: string
          p_prior_verdict?: Json
          p_ratings: Json
          p_student_id: string
          p_worksheet_id: string
        }
        Returns: string
      }
      save_teacher_comment: {
        Args: {
          p_comment_text: string
          p_exercise_index: number
          p_homework_id: string
          p_student_email: string
          p_teacher_id: string
        }
        Returns: string
      }
      save_test_answer_by_share_token: {
        Args: {
          p_answer: Json
          p_is_correct?: boolean
          p_question_index: number
          p_share_token: string
          p_time_spent_seconds?: number
        }
        Returns: boolean
      }
      save_worksheet_answer:
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_student_email: string
              p_worksheet_id: string
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_student_email: string
              p_time_spent_ms?: number
              p_worksheet_id: string
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_mastery?: number
              p_student_email: string
              p_time_spent_ms?: number
              p_worksheet_id: string
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_exercise_index: number
              p_exercise_type: string
              p_item_evaluations?: Json
              p_mastery?: number
              p_student_email: string
              p_time_spent_ms?: number
              p_worksheet_id: string
            }
            Returns: string
          }
        | {
            Args: {
              p_answers: Json
              p_audio_answers?: Json
              p_exercise_index: number
              p_exercise_type: string
              p_item_evaluations?: Json
              p_mastery?: number
              p_student_email: string
              p_time_spent_ms?: number
              p_worksheet_id: string
            }
            Returns: string
          }
      save_worksheet_answer_by_share_token: {
        Args: {
          p_answers: Json
          p_audio_answers?: Json
          p_exercise_index: number
          p_exercise_type: string
          p_item_evaluations?: Json
          p_mastery?: number
          p_share_token: string
          p_student_email: string
          p_time_spent_ms?: number
          p_worksheet_id: string
        }
        Returns: string
      }
      set_homework_item_score: {
        Args: {
          p_exercise_index: number
          p_homework_id: string
          p_mastery: number
          p_question_index: number
        }
        Returns: Json
      }
      set_homework_item_verdict: {
        Args: {
          p_correct: boolean
          p_exercise_index: number
          p_homework_id: string
          p_question_index: number
        }
        Returns: Json
      }
      set_test_answered_count_by_share_token: {
        Args: { p_answered_count: number; p_share_token: string }
        Returns: boolean
      }
      settle_exercise_credit_token: {
        Args: { p_reference_id: string; p_teacher_id: string }
        Returns: string
      }
      should_show_onboarding: { Args: { user_id: string }; Returns: boolean }
      soft_delete_flashcard_set: {
        Args: { p_set_id: string; p_teacher_id: string }
        Returns: boolean
      }
      soft_delete_knowledge_entry: {
        Args: { p_entry_id: string; p_teacher_id: string }
        Returns: boolean
      }
      soft_delete_student: {
        Args: { p_student_id: string; p_teacher_id: string }
        Returns: boolean
      }
      soft_delete_user_account: { Args: { user_id: string }; Returns: boolean }
      soft_delete_worksheet: {
        Args: { p_teacher_id: string; p_worksheet_id: string }
        Returns: boolean
      }
      start_test_by_share_token: {
        Args: { p_share_token: string }
        Returns: boolean
      }
      student_add_flashcard: {
        Args: {
          p_back: string
          p_front: string
          p_native?: string
          p_set_id: string
          p_student_email: string
        }
        Returns: string
      }
      student_add_flashcard_v2: {
        Args: {
          p_back: string
          p_cefr_level?: string
          p_front: string
          p_front_example?: string
          p_set_id: string
          p_student_email: string
        }
        Returns: string
      }
      submit_homework_answers: {
        Args: { p_homework_id: string; p_student_email: string }
        Returns: boolean
      }
      submit_homework_answers_by_share_token: {
        Args: {
          p_homework_id: string
          p_share_token: string
          p_student_email: string
        }
        Returns: boolean
      }
      supersede_homework_events: {
        Args: { p_homework_id: string }
        Returns: number
      }
      supersede_previous_welcome_test_events: {
        Args: { p_test_id: string }
        Returns: number
      }
      track_user_event: {
        Args: {
          p_event_data?: Json
          p_event_type: string
          p_ip_address?: string
          p_session_id?: string
          p_user_agent?: string
          p_user_identifier: string
        }
        Returns: string
      }
      try_parse_jsonb: { Args: { input: string }; Returns: Json }
      update_anonymous_feedback_comment: {
        Args: { p_comment: string; p_id: string }
        Returns: boolean
      }
      update_homework_answer_by_share_token: {
        Args: {
          p_ai_evaluation?: Json
          p_answers?: Json
          p_eval_trigger?: string
          p_exercise_index: number
          p_homework_id: string
          p_item_evaluations?: Json
          p_mastery?: number
          p_share_token: string
          p_student_email: string
        }
        Returns: boolean
      }
      verify_homework_student_email: {
        Args: { p_email: string; p_homework_id: string }
        Returns: boolean
      }
      verify_welcome_test_email: {
        Args: { p_email: string; p_share_token: string }
        Returns: {
          has_email: boolean
          matches: boolean
        }[]
      }
      verify_worksheet_student_email: {
        Args: { p_email: string; p_worksheet_id: string }
        Returns: boolean
      }
      welcome_test_canonical_id: { Args: { p_legacy: string }; Returns: string }
      worksheet_answers_differ: {
        Args: { p_new: Json; p_old: Json }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "teacher"
      english_level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2"
      main_goal:
        | "grammar"
        | "vocabulary"
        | "speaking"
        | "listening"
        | "reading"
        | "writing"
        | "pronunciation"
        | "fluency"
        | "confidence"
        | "exam_preparation"
        | "business_english"
        | "academic_english"
        | "travel_english"
        | "conversation"
        | "mixed"
      subscription_status:
        | "active"
        | "active_cancelled"
        | "cancelled"
        | "expired"
        | "paused"
        | "pending"
      user_role_enum: "user" | "admin"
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
      app_role: ["admin", "teacher"],
      english_level: ["A1", "A2", "B1", "B2", "C1", "C2"],
      main_goal: [
        "grammar",
        "vocabulary",
        "speaking",
        "listening",
        "reading",
        "writing",
        "pronunciation",
        "fluency",
        "confidence",
        "exam_preparation",
        "business_english",
        "academic_english",
        "travel_english",
        "conversation",
        "mixed",
      ],
      subscription_status: [
        "active",
        "active_cancelled",
        "cancelled",
        "expired",
        "paused",
        "pending",
      ],
      user_role_enum: ["user", "admin"],
    },
  },
} as const
