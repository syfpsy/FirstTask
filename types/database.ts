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
      profiles: {
        Row: {
          id: string
          email: string
          display_name: string
          grade_band: 'Primary' | 'Middle' | 'High' | 'Other' | null
          subjects: string[] | null
          country: string | null
          state: string | null
          bio: string | null
          avatar_url: string | null
          is_verified_teacher: boolean
          verification_requested: boolean
          role: 'user' | 'moderator' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          display_name: string
          grade_band?: 'Primary' | 'Middle' | 'High' | 'Other' | null
          subjects?: string[] | null
          country?: string | null
          state?: string | null
          bio?: string | null
          avatar_url?: string | null
          is_verified_teacher?: boolean
          verification_requested?: boolean
          role?: 'user' | 'moderator' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string
          grade_band?: 'Primary' | 'Middle' | 'High' | 'Other' | null
          subjects?: string[] | null
          country?: string | null
          state?: string | null
          bio?: string | null
          avatar_url?: string | null
          is_verified_teacher?: boolean
          verification_requested?: boolean
          role?: 'user' | 'moderator' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          slug: string
          sort_order: number
          created_at: string
        }
      }
      boards: {
        Row: {
          id: string
          category_id: string | null
          name: string
          description: string | null
          slug: string
          icon_url: string | null
          thread_count: number
          post_count: number
          sort_order: number
          created_at: string
        }
      }
      threads: {
        Row: {
          id: string
          board_id: string
          author_id: string | null
          title: string
          content: string
          slug: string
          is_pinned: boolean
          is_locked: boolean
          view_count: number
          reply_count: number
          last_activity_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          board_id: string
          author_id: string | null
          title: string
          content: string
          slug: string
          is_pinned?: boolean
          is_locked?: boolean
          view_count?: number
          reply_count?: number
          last_activity_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      posts: {
        Row: {
          id: string
          thread_id: string
          parent_post_id: string | null
          author_id: string | null
          content: string
          is_edited: boolean
          edited_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          thread_id: string
          parent_post_id?: string | null
          author_id: string | null
          content: string
          is_edited?: boolean
          edited_at?: string | null
          created_at?: string
        }
      }
      reactions: {
        Row: {
          id: string
          user_id: string
          post_id: string | null
          thread_id: string | null
          reaction_type: 'like' | 'upvote'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          post_id?: string | null
          thread_id?: string | null
          reaction_type?: 'like' | 'upvote'
          created_at?: string
        }
      }
      news_items: {
        Row: {
          id: string
          author_id: string | null
          title: string
          content: string
          slug: string
          excerpt: string | null
          image_url: string | null
          topic: string | null
          view_count: number
          comment_count: number
          is_featured: boolean
          published_at: string
          created_at: string
          updated_at: string
        }
      }
      articles: {
        Row: {
          id: string
          author_id: string | null
          title: string
          content: string
          slug: string
          excerpt: string | null
          image_url: string | null
          view_count: number
          comment_count: number
          is_featured: boolean
          published_at: string
          created_at: string
          updated_at: string
        }
      }
      files: {
        Row: {
          id: string
          uploader_id: string | null
          board_id: string | null
          title: string
          description: string | null
          file_url: string
          file_type: string | null
          file_size: number | null
          download_count: number
          created_at: string
        }
      }
      tags: {
        Row: {
          id: string
          name: string
          slug: string
          created_at: string
        }
      }
      featured_items: {
        Row: {
          id: string
          feature_type: 'board' | 'thread' | 'news' | 'article'
          item_id: string
          sort_order: number
          is_active: boolean
          created_at: string
        }
      }
    }
  }
}
