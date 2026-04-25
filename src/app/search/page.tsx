import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { SearchBar } from '@/components/search/search-bar'
import { HighlightText } from '@/components/search/highlight-text'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams
  const query = q?.trim() || ''

  const supabase = await createClient()

  let results: any[] = []

  if (query) {
    // Gọi RPC function full-text search
    const { data, error } = await supabase
      .rpc('search_posts', { search_query: query })

    if (error) {
      console.error('Search error:', error)
    } else {
      results = data || []
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Tìm kiếm bài viết</h1>

      <div className="mb-8">
        <SearchBar initialQuery={query} />
      </div>

      {query && (
        <p className="text-gray-500 mb-6">
          Tìm thấy <span className="font-semibold text-gray-900">{results.length}</span> kết quả
          cho &ldquo;<span className="font-semibold text-gray-900">{query}</span>&rdquo;
        </p>
      )}

      {results.length > 0 ? (
        <div className="space-y-6">
          {results.map((post) => (
            <article
              key={post.id}
              className="bg-white p-6 rounded-lg shadow border border-gray-200"
            >
              <Link href={`/posts/${post.slug}`}>
                <h2 className="text-2xl font-semibold hover:text-blue-600 transition-colors">
                  <HighlightText text={post.title} query={query} />
                </h2>
              </Link>

              {post.excerpt && (
                <p className="text-gray-600 mt-2">
                  <HighlightText text={post.excerpt} query={query} />
                </p>
              )}

              <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                <span>Bởi {post.display_name || 'Ẩn danh'}</span>
                <span>•</span>
                <span>
                  {post.published_at
                    ? new Date(post.published_at).toLocaleDateString('vi-VN')
                    : ''}
                </span>
              </div>

              <Link
                href={`/posts/${post.slug}`}
                className="inline-block mt-4 text-blue-600 hover:text-blue-500"
              >
                Đọc tiếp →
              </Link>
            </article>
          ))}
        </div>
      ) : query ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">Không tìm thấy kết quả nào.</p>
          <p className="text-gray-400 text-sm mt-2">Thử tìm kiếm với từ khóa khác.</p>
        </div>
      ) : null}
    </main>
  )
}
