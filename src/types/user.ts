export interface User {
  id: string
  name: string | null
  username: string
  email: string
  bio: string | null
  avatar: string | null
  createdAt: string
  updatedAt: string
  _count?: {
    followers: number
    following: number
    posts: number
  }
}

export interface UserProfile extends User {
  _count: {
    followers: number
    following: number
    posts: number
  }
}

export interface UserSession {
  userId: string
  email: string
  username: string
}

export interface Follow {
  id: string
  followerId: string
  followingId: string
  createdAt: string
  follower: User
  following: User
} 