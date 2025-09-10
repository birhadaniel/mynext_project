'use client'

import { useState, useEffect, useCallback } from 'react'
import { Post } from '@/types/post'

interface UseFeedOptions {
  page?: number
  limit?: number
  userId?: string // For user-specific feeds
}

interface UseFeedReturn {
  posts: Post[]
  loading: boolean
  error: string | null
  hasMore: boolean
  loadMore: () => void
  refresh: () => void
}

export function useFeed(options: UseFeedOptions = {}): UseFeedReturn {
  const { page = 1, limit = 10, userId } = options
  
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)
  const [currentPage, setCurrentPage] = useState(page)

  const fetchPosts = useCallback(async (pageNum: number, append = false) => {
    try {
      setLoading(true)
      setError(null)
      
      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: limit.toString(),
        ...(userId && { userId })
      })
      
      const response = await fetch(`/api/posts?${params}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }
      
      const data = await response.json()
      
      if (append) {
        setPosts(prev => [...prev, ...data.posts])
      } else {
        setPosts(data.posts)
      }
      
      setHasMore(data.pagination.page < data.pagination.pages)
      setCurrentPage(data.pagination.page)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }, [limit, userId])

  useEffect(() => {
    fetchPosts(1, false)
  }, [fetchPosts])

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchPosts(currentPage + 1, true)
    }
  }, [loading, hasMore, currentPage, fetchPosts])

  const refresh = useCallback(() => {
    setPosts([])
    setCurrentPage(1)
    setHasMore(true)
    fetchPosts(1, false)
  }, [fetchPosts])

  return {
    posts,
    loading,
    error,
    hasMore,
    loadMore,
    refresh
  }
} 