'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

interface FollowButtonProps {
  userId: string
}

export const FollowButton: React.FC<FollowButtonProps> = ({ userId }) => {
  const [isFollowing, setIsFollowing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleFollow = async () => {
    if (isLoading) return

    try {
      setIsLoading(true)
      const endpoint = isFollowing ? '/api/follow/unfollow' : '/api/follow/follow'
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      })

      if (response.ok) {
        setIsFollowing(!isFollowing)
      } else {
        const error = await response.json()
        console.error('Follow error:', error)
      }
    } catch (error) {
      console.error('Follow error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={handleFollow}
      disabled={isLoading}
      variant={isFollowing ? 'outline' : 'primary'}
      size="sm"
    >
      {isLoading ? 'Loading...' : isFollowing ? 'Unfollow' : 'Follow'}
    </Button>
  )
} 