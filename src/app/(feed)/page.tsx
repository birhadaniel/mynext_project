import { FeedList } from '@/components/feed/FeedList'
import { CreatePostForm } from '@/components/feed/CreatePostForm'

export default function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Feed</h1>
          <CreatePostForm />
        </div>
        
        <div className="bg-white rounded-lg shadow">
          <FeedList />
        </div>
      </div>
    </div>
  )
} 