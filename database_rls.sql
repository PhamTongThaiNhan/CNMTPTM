-- 1. Bật RLS cho tất cả bảng
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;

-- 2. RLS Policies cho bảng profiles
-- Policy 1: Ai cũng có thể xem profiles
create policy "Profiles are viewable by everyone"
on public.profiles for select
to anon, authenticated
using (true);

-- Policy 2: Users chỉ có thể update profile của chính mình
create policy "Users can update their own profile"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- 3. RLS Policies cho bảng posts
-- Policy 1: Ai cũng có thể xem bài viết đã publish
create policy "Published posts are viewable by everyone"
on public.posts for select
to anon, authenticated
using (status = 'published');

-- Policy 2: Authors có thể xem tất cả bài của mình (kể cả draft)
create policy "Authors can view all their own posts"
on public.posts for select
to authenticated
using ((select auth.uid()) = author_id);

-- Policy 3: Authenticated users có thể tạo bài viết
create policy "Authenticated users can create posts"
on public.posts for insert
to authenticated
with check ((select auth.uid()) = author_id);

-- Policy 4: Authors có thể update bài của mình
create policy "Authors can update their own posts"
on public.posts for update
to authenticated
using ((select auth.uid()) = author_id)
with check ((select auth.uid()) = author_id);

-- Policy 5: Authors có thể xóa bài của mình
create policy "Authors can delete their own posts"
on public.posts for delete
to authenticated
using ((select auth.uid()) = author_id);

-- 4. RLS Policies cho bảng comments
-- Policy 1: Ai cũng có thể xem comments của bài đã publish
create policy "Comments on published posts are viewable"
on public.comments for select
to anon, authenticated
using (
 exists (
 select 1 from public.posts
 where posts.id = comments.post_id
 and posts.status = 'published'
 )
);

-- Policy 2: Authenticated users có thể tạo comments
create policy "Authenticated users can create comments"
on public.comments for insert
to authenticated
with check ((select auth.uid()) = author_id);

-- Policy 3: Authors có thể xóa comments của mình
create policy "Users can delete their own comments"
on public.comments for delete
to authenticated
using ((select auth.uid()) = author_id);

-- 5. Bài tập 3.1: Policy cho phép author xem tất cả comments trên bài của mình
create policy "Post authors can view all comments on their posts"
on public.comments for select
to authenticated
using (
  exists (
    select 1 from public.posts
    where posts.id = comments.post_id
    and posts.author_id = (select auth.uid())
  )
);
