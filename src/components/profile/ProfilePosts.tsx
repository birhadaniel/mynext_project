'use client'

import { useState, useEffect } from 'react'
import { PostCard } from '@/components/posts/PostCard'
import { Post } from '@/types/post'

interface ProfilePostsProps {
  username: string
}

export const ProfilePosts: React.FC<ProfilePostsProps> = ({ username }) => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchUserPosts()
  }, [username])

  const fetchUserPosts = async () => {
    try {
      setLoading(true)
      // In a real app, you'd have an API endpoint for fetching user posts
      // For now, we'll use a placeholder
      const mockPosts: Post[] = [
        {
          id: '1',
          content: 'This is my first post!',
          image: null,
          published: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          authorId: '1',
          author: {
            id: '1',
            name: 'John Doe',
            username: username,
            avatar: '/default-avatar.png'
          },
          _count: {
            comments: 5,
            likes: 12
          }
        },
        {
          id: '2',
          content: 'Another great day!',
          image: null,
          published: true,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date(Date.now() - 86400000).toISOString(),
          authorId: '1',
          author: {
            id: '1',
            name: 'John Doe',
            username: username,
            avatar: '/default-avatar.png'
          },
          _count: {
            comments: 3,
            likes: 8
          }
        }
      ]
      setPosts(mockPosts)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load posts')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border-b border-gray-200 pb-4">
                <div className="flex space-x-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchUserPosts}
            className="text-blue-600 hover:text-blue-800"
          >
            Try again
          </button>
        </div>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">
          <p className="text-gray-600">No posts yet.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Posts</h2>
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              postId={post.id}
              showFullContent={false}
            />
          ))}
        </div>
      </div>
    </div>
  )
} 