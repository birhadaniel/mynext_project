// Global type declarations for the social media app

export * from './user'
export * from './post'

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// Search types
export interface SearchResult {
  users: User[]
  posts: Post[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// Form types
export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  name: string
  username: string
  email: string
  password: string
  confirmPassword: string
}

// Component props types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

// Error types
export interface AppError {
  message: string
  code?: string
  details?: any
} 