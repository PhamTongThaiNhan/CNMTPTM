-- 1. Tạo bucket "post-images" cho ảnh bài viết
insert into storage.buckets (id, name, public)
values ('post-images', 'post-images', true);

-- 2. Policy: Ai cũng có thể xem ảnh (bucket public)
create policy "Public can view post images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'post-images');

-- 3. Policy: Authenticated users có thể upload ảnh
create policy "Authenticated users can upload post images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'post-images');

-- 4. Policy: Users có thể xóa ảnh do mình upload
-- (folder structure: user_id/filename)
create policy "Users can delete their own post images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'post-images'
  and (select auth.uid())::text = (storage.foldername(name))[1]
);
