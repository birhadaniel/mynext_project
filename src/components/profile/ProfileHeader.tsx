'use client'

import { useState, useEffect } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { FollowButton } from './FollowButton'
import { User } from '@/types/user'

interface ProfileHeaderProps {
  username: string
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ username }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchUser()
  }, [username])

  const fetchUser = async () => {
    try {
      setLoading(true)
      // In a real app, you'd have an API endpoint for fetching user by username
      // For now, we'll use a placeholder
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        username: username,
        email: 'john@example.com',
        bio: 'This is a sample bio for demonstration purposes.',
        avatar: '/default-avatar.png',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        _count: {
          followers: 42,
          following: 38,
          posts: 15
        }
      }
      setUser(mockUser)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'User not found'}</p>
          <Button onClick={fetchUser} variant="outline">
            Try again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <div className="flex items-start space-x-6">
          <Avatar
            src={user.avatar}
            alt={user.name || user.username}
            size="xl"
          />
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {user.name || user.username}
                </h1>
                <p className="text-gray-600">@{user.username}</p>
              </div>
              
              <div className="flex space-x-3">
                <FollowButton userId={user.id} />
                <Button variant="outline" size="sm">
                  Message
                </Button>
              </div>
            </div>
            
            {user.bio && (
              <p className="text-gray-700 mb-4">{user.bio}</p>
            )}
            
            <div className="flex space-x-6 text-sm">
              <div>
                <span className="font-semibold text-gray-900">
                  {user._count?.posts || 0}
                </span>
                <span className="text-gray-600 ml-1">posts</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">
                  {user._count?.followers || 0}
                </span>
                <span className="text-gray-600 ml-1">followers</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">
                  {user._count?.following || 0}
                </span>
                <span className="text-gray-600 ml-1">following</span>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-500">
              Joined {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 