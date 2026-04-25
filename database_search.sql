-- 1. Thêm cột tsvector cho full-text search
alter table public.posts add column if not exists fts tsvector
  generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(excerpt, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(content, '')), 'C')
  ) stored;

-- 2. Tạo index GIN cho tìm kiếm nhanh
create index if not exists posts_fts_idx on public.posts using gin (fts);

-- 3. Function tìm kiếm bài viết
create or replace function public.search_posts(search_query text)
returns table (
  id uuid,
  author_id uuid,
  title text,
  slug text,
  content text,
  excerpt text,
  status post_status,
  created_at timestamptz,
  updated_at timestamptz,
  published_at timestamptz,
  display_name text,
  avatar_url text,
  rank real
)
language plpgsql
as $$
begin
  return query
  select
    p.id,
    p.author_id,
    p.title,
    p.slug,
    p.content,
    p.excerpt,
    p.status,
    p.created_at,
    p.updated_at,
    p.published_at,
    pr.display_name,
    pr.avatar_url,
    ts_rank(p.fts, websearch_to_tsquery('english', search_query)) as rank
  from public.posts p
  left join public.profiles pr on pr.id = p.author_id
  where
    p.status = 'published'
    and p.fts @@ websearch_to_tsquery('english', search_query)
  order by rank desc;
end;
$$;
