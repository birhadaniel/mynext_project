import { PostCard } from '@/components/posts/PostCard'
import { CommentList } from '@/components/posts/CommentList'
import { CommentForm } from '@/components/posts/CommentForm'

interface PostPageProps {
  params: {
    id: string
  }
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <PostCard postId={params.id} showFullContent />
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Comments</h2>
          <CommentForm postId={params.id} />
          <CommentList postId={params.id} />
        </div>
      </div>
    </div>
  )
} 