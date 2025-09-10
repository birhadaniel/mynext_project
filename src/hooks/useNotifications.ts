'use client'

import { useState, useEffect, useCallback } from 'react'

interface Notification {
  id: string
  type: 'like' | 'comment' | 'follow' | 'mention'
  message: string
  read: boolean
  createdAt: string
  data?: any
}

interface UseNotificationsReturn {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
  error: string | null
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  refresh: () => void
}

export function useNotifications(): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNotifications = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      // In a real app, you'd have an API endpoint for notifications
      // For now, we'll use mock data
      const mockNotifications: Notification[] = [
        {
          id: '1',
          type: 'like',
          message: 'John Doe liked your post',
          read: false,
          createdAt: new Date().toISOString(),
          data: { postId: '123', userId: '456' }
        },
        {
          id: '2',
          type: 'comment',
          message: 'Jane Smith commented on your post',
          read: false,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          data: { postId: '123', commentId: '789' }
        },
        {
          id: '3',
          type: 'follow',
          message: 'Bob Johnson started following you',
          read: true,
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          data: { userId: '101' }
        }
      ]
      
      setNotifications(mockNotifications)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch notifications')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchNotifications()
    
    // In a real app, you'd set up WebSocket or polling for real-time notifications
    const interval = setInterval(() => {
      // Poll for new notifications
      fetchNotifications()
    }, 30000) // Poll every 30 seconds
    
    return () => clearInterval(interval)
  }, [fetchNotifications])

  const markAsRead = useCallback(async (id: string) => {
    try {
      // In a real app, you'd call an API endpoint
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === id 
            ? { ...notification, read: true }
            : notification
        )
      )
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }, [])

  const markAllAsRead = useCallback(async () => {
    try {
      // In a real app, you'd call an API endpoint
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, read: true }))
      )
    } catch (error) {
      console.error('Error marking all notifications as read:', error)
    }
  }, [])

  const refresh = useCallback(() => {
    fetchNotifications()
  }, [fetchNotifications])

  const unreadCount = notifications.filter(n => !n.read).length

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refresh
  }
} 