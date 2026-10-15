export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          email: string | null
          created_at: string
          updated_at: string | null
          completed_plan_days: number[] | null
          daily_streak: number | null
          daily_time_logs: Json | null
        }
        Insert: {
          id: string
          email?: string | null
          created_at?: string
          updated_at?: string | null
          completed_plan_days?: number[] | null
          daily_streak?: number | null
          daily_time_logs?: Json | null
        }
        Update: {
          id?: string
          email?: string | null
          created_at?: string
          updated_at?: string | null
          completed_plan_days?: number[] | null
          daily_streak?: number | null
          daily_time_logs?: Json | null
        }
      }
      daily_devotions: {
        Row: {
          id: string
          devotion_date: string
          title: string
          scripture_reference: string
          scripture_text: string
          translation: string
          commentary: string
          reflection_question: string
          prayer_prompt: string
          action_step: string
          book_code: string | null
          chapter: number | null
          verse: number | null
          created_at: string
        }
        Insert: {
          id?: string
          devotion_date: string
          title: string
          scripture_reference: string
          scripture_text: string
          translation?: string
          commentary: string
          reflection_question: string
          prayer_prompt: string
          action_step: string
          book_code?: string | null
          chapter?: number | null
          verse?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          devotion_date?: string
          title?: string
          scripture_reference?: string
          scripture_text?: string
          translation?: string
          commentary?: string
          reflection_question?: string
          prayer_prompt?: string
          action_step?: string
          book_code?: string | null
          chapter?: number | null
          verse?: number | null
          created_at?: string
        }
      }
      community_prayers: {
        Row: {
          id: string
          user_id: string | null
          author_name: string
          content: string
          prayer_count: number
          standing_count: number
          created_at: string
          is_anonymous: boolean
        }
        Insert: {
          id?: string
          user_id?: string | null
          author_name?: string
          content: string
          prayer_count?: number
          standing_count?: number
          created_at?: string
          is_anonymous?: boolean
        }
        Update: {
          id?: string
          user_id?: string | null
          author_name?: string
          content?: string
          prayer_count?: number
          standing_count?: number
          created_at?: string
          is_anonymous?: boolean
        }
      }
    }
  }
}
