import { createServerClient } from './server';
import { createClient } from './client';

// Server-side queries
export async function getFeaturedBoards() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('featured_items')
    .select(`
      *,
      boards:item_id (
        id,
        name,
        description,
        slug,
        thread_count,
        icon_url
      )
    `)
    .eq('feature_type', 'board')
    .eq('is_active', true)
    .order('sort_order');

  if (error) throw error;
  return data?.map((item: any) => item.boards).filter(Boolean) || [];
}

export async function getTrendingThreads() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('featured_items')
    .select(`
      *,
      threads:item_id (
        id,
        title,
        slug,
        reply_count,
        view_count,
        last_activity_at,
        board:board_id (
          name,
          slug
        )
      )
    `)
    .eq('feature_type', 'thread')
    .eq('is_active', true)
    .order('sort_order')
    .limit(10);

  if (error) throw error;
  return data?.map((item: any) => item.threads).filter(Boolean) || [];
}

export async function getAllBoards() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('boards')
    .select(`
      *,
      category:category_id (
        id,
        name,
        slug
      )
    `)
    .order('sort_order');

  if (error) throw error;
  return data || [];
}

export async function getBoardBySlug(slug: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('boards')
    .select(`
      *,
      category:category_id (
        id,
        name,
        slug
      )
    `)
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

export async function getThreadsByBoard(boardId: string, limit = 20) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('threads')
    .select(`
      *,
      author:author_id (
        display_name,
        is_verified_teacher
      )
    `)
    .eq('board_id', boardId)
    .order('last_activity_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}

export async function getThreadBySlug(slug: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('threads')
    .select(`
      *,
      author:author_id (
        id,
        display_name,
        is_verified_teacher,
        avatar_url
      ),
      board:board_id (
        id,
        name,
        slug
      )
    `)
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

export async function getPostsByThread(threadId: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      author:author_id (
        id,
        display_name,
        is_verified_teacher,
        avatar_url,
        role
      )
    `)
    .eq('thread_id', threadId)
    .order('created_at');

  if (error) throw error;
  return data || [];
}

export async function getFeaturedNews() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('news_items')
    .select('*')
    .eq('is_featured', true)
    .order('published_at', { ascending: false })
    .limit(10);

  if (error) throw error;
  return data || [];
}

export async function getAllNews(limit = 20) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('news_items')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}

export async function getNewsBySlug(slug: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('news_items')
    .select(`
      *,
      author:author_id (
        display_name,
        is_verified_teacher
      )
    `)
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

export async function getFeaturedArticles() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('is_featured', true)
    .order('published_at', { ascending: false })
    .limit(6);

  if (error) throw error;
  return data || [];
}

export async function getAllArticles(limit = 20) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}

export async function getArticleBySlug(slug: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      author:author_id (
        display_name,
        is_verified_teacher,
        bio
      )
    `)
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

export async function getAllFiles(limit = 50) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('files')
    .select(`
      *,
      uploader:uploader_id (
        display_name
      ),
      board:board_id (
        name,
        slug
      )
    `)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}
