'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Post } from '@/types/post'

interface PostCardProps {
  postId: string
  showFullContent?: boolean
}

export const PostCard: React.FC<PostCardProps> = ({ postId, showFullContent = false }) => {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [isLiking, setIsLiking] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [postId])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/posts/${postId}`)
      if (!response.ok) {
        throw new Error('Failed to fetch post')
      }
      const data = await response.json()
      setPost(data)
      setLikeCount(data._count?.likes || 0)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load post')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    if (isLiking || !post) return

    try {
      setIsLiking(true)
      const response = await fetch('/api/posts/like', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ postId: post.id }),
      })

      if (response.ok) {
        const data = await response.json()
        setLiked(data.liked)
        setLikeCount(prev => data.liked ? prev + 1 : prev - 1)
      }
    } catch (error) {
      console.error('Error liking post:', error)
    } finally {
      setIsLiking(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
    return date.toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="flex space-x-3">
            <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
              <div className="h-3 bg-gray-300 rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Post not found'}</p>
          <Button onClick={fetchPost} variant="outline">
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <article className="bg-white rounded-lg shadow">
      <div className="p-6">
        <div className="flex space-x-3">
          <Link href={`/${post.author.username}`}>
            <Avatar
              src={post.author.avatar}
              alt={post.author.name || post.author.username}
              size="md"
            />
          </Link>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <Link href={`/${post.author.username}`}>
                <span className="font-semibold text-gray-900 hover:text-blue-600">
                  {post.author.name || post.author.username}
                </span>
              </Link>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500 text-sm">
                {formatDate(post.createdAt)}
              </span>
            </div>
            
            <div className="mt-2">
              {showFullContent ? (
                <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
              ) : (
                <Link href={`/post/${post.id}`}>
                  <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
                </Link>
              )}
              
              {post.image && (
                <div className="mt-3">
                  <img
                    src={post.image}
                    alt="Post image"
                    className="rounded-lg max-w-full h-auto"
                  />
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-4 mt-4">
              <button
                onClick={handleLike}
                disabled={isLiking}
                className={`flex items-center space-x-1 text-sm transition-colors ${
                  liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                }`}
              >
                <svg className="w-4 h-4" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{likeCount}</span>
              </button>
              
              {!showFullContent && (
                <Link href={`/post/${post.id}`}>
                  <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>{post._count?.comments || 0}</span>
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
} 