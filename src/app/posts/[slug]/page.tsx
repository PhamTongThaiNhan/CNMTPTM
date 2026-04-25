import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CommentForm } from '@/components/posts/comment-form'
import { CommentList } from '@/components/posts/comment-list'
import { LikeButton } from '@/components/posts/like-button'

// In Next.js 16, params is a Promise
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()

  const { data: post } = await supabase
    .from('posts')
    .select('title, excerpt')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  return {
    title: post?.title || 'Bài viết',
    description: post?.excerpt || '',
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  // Lấy bài viết
  const { data: post, error } = await supabase
    .from('posts')
    .select(`
      *,
      profiles!posts_author_id_fkey (
        display_name,
        avatar_url
      )
    `)
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (error || !post) {
    notFound()
  }

  // Lấy comments
  const { data: comments } = await supabase
    .from('comments')
    .select(`
      *,
      profiles!comments_author_id_fkey (
        display_name,
        avatar_url
      )
    `)
    .eq('post_id', post.id)
    .order('created_at', { ascending: true })

  // Kiểm tra user đã đăng nhập chưa
  const { data: { user } } = await supabase.auth.getUser()

  // Lấy số lượng likes
  const { count: likeCount } = await supabase
    .from('likes')
    .select('*', { count: 'exact', head: true })
    .eq('post_id', post.id)

  // Kiểm tra user hiện tại đã like chưa
  let isLiked = false
  if (user) {
    const { data: existingLike } = await supabase
      .from('likes')
      .select('post_id')
      .eq('post_id', post.id)
      .eq('user_id', user.id)
      .single()
    isLiked = !!existingLike
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <article>
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-gray-500">
            <span>Bởi {post.profiles?.display_name || 'Ẩn danh'}</span>
            <span>•</span>
            <time>
              {post.published_at
                ? new Date(post.published_at).toLocaleDateString('vi-VN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : ''}
            </time>
          </div>

          <div className="mt-4">
            <LikeButton
              postId={post.id}
              initialLikeCount={likeCount || 0}
              initialIsLiked={isLiked}
              isAuthenticated={!!user}
            />
          </div>
        </header>

        <div className="prose prose-lg max-w-none mb-12">
          {post.content?.split('\n').map((line, index) => {
            // Detect markdown image: ![alt](url)
            const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
            if (imgMatch) {
              return (
                <img
                  key={index}
                  src={imgMatch[2]}
                  alt={imgMatch[1]}
                  className="max-w-full rounded-lg my-4"
                />
              )
            }
            if (line.trim() === '') return <br key={index} />
            return <p key={index}>{line}</p>
          })}
        </div>
      </article>

      {/* Comments Section */}
      <section className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-6">
          Bình luận ({comments?.length || 0})
        </h2>

        {user ? (
          <div className="mb-8">
            <CommentForm postId={post.id} />
          </div>
        ) : (
          <p className="text-gray-500 mb-8">
            <a href="/login" className="text-blue-600 hover:text-blue-500">
              Đăng nhập
            </a>
            {' '}để bình luận.
          </p>
        )}

        <CommentList comments={comments || []} />
      </section>
    </main>
  )
}
