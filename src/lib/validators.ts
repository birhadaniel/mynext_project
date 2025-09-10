// Simple validation utilities for the social media app

export interface ValidationResult<T> {
  success: boolean
  data?: T
  errors?: string[]
}

export interface RegistrationData {
  name: string
  username: string
  email: string
  password: string
}

export interface LoginData {
  email: string
  password: string
}

export function validateRegistration(data: any): ValidationResult<RegistrationData> {
  const errors: string[] = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long')
  }

  if (!data.username || data.username.trim().length < 3) {
    errors.push('Username must be at least 3 characters long')
  } else if (!/^[a-zA-Z0-9_]+$/.test(data.username)) {
    errors.push('Username can only contain letters, numbers, and underscores')
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.push('Please enter a valid email address')
  }

  if (!data.password || data.password.length < 6) {
    errors.push('Password must be at least 6 characters long')
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return {
    success: true,
    data: {
      name: data.name.trim(),
      username: data.username.trim().toLowerCase(),
      email: data.email.trim().toLowerCase(),
      password: data.password
    }
  }
}

export function validateLogin(data: any): ValidationResult<LoginData> {
  const errors: string[] = []

  if (!data.email || !isValidEmail(data.email)) {
    errors.push('Please enter a valid email address')
  }

  if (!data.password || data.password.length === 0) {
    errors.push('Password is required')
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return {
    success: true,
    data: {
      email: data.email.trim().toLowerCase(),
      password: data.password
    }
  }
}

export function validatePost(data: any): ValidationResult<{ content: string; image?: string }> {
  const errors: string[] = []

  if (!data.content || data.content.trim().length === 0) {
    errors.push('Post content is required')
  } else if (data.content.trim().length > 500) {
    errors.push('Post content must be less than 500 characters')
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return {
    success: true,
    data: {
      content: data.content.trim(),
      image: data.image
    }
  }
}

export function validateComment(data: any): ValidationResult<{ content: string }> {
  const errors: string[] = []

  if (!data.content || data.content.trim().length === 0) {
    errors.push('Comment content is required')
  } else if (data.content.trim().length > 500) {
    errors.push('Comment content must be less than 500 characters')
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return {
    success: true,
    data: {
      content: data.content.trim()
    }
  }
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function sanitizeInput(input: string): string {
  // Basic input sanitization
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 1000) // Limit length
} 