import { User } from './user'

export interface Post {
  id: string
  content: string
  image: string | null
  published: boolean
  createdAt: string
  updatedAt: string
  authorId: string
  author: User
  _count?: {
    comments: number
    likes: number
  }
}

export interface Comment {
  id: string
  content: string
  createdAt: string
  updatedAt: string
  postId: string
  authorId: string
  author: User
}

export interface Like {
  id: string
  createdAt: string
  postId: string
  userId: string
  user: User
}

export interface PostWithComments extends Post {
  comments: Comment[]
  _count: {
    comments: number
    likes: number
  }
}

export interface CreatePostData {
  content: string
  image?: string
}

export interface CreateCommentData {
  content: string
  postId: string
} 