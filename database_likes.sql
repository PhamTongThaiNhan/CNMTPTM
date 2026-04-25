-- 1. Tạo bảng likes
create table public.likes (
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null references public.profiles on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,

  primary key (post_id, user_id)
);

comment on table public.likes is 'Post likes - mỗi user chỉ like 1 lần mỗi bài';

create index likes_post_id_idx on public.likes (post_id);
create index likes_user_id_idx on public.likes (user_id);

-- 2. Bật RLS
alter table public.likes enable row level security;

-- 3. RLS Policies
-- Ai cũng có thể xem likes (để đếm số lượng)
create policy "Likes are viewable by everyone"
on public.likes for select
to anon, authenticated
using (true);

-- Authenticated users có thể like (chỉ với user_id của chính mình)
create policy "Authenticated users can like posts"
on public.likes for insert
to authenticated
with check ((select auth.uid()) = user_id);

-- Users có thể unlike (xóa like của chính mình)
create policy "Users can unlike posts"
on public.likes for delete
to authenticated
using ((select auth.uid()) = user_id);
