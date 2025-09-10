import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const type = searchParams.get('type') || 'all' // 'users', 'posts', 'all'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      )
    }

    const searchQuery = query.trim()

    let results: any = {
      users: [],
      posts: [],
      pagination: {
        page,
        limit,
        total: 0,
        pages: 0
      }
    }

    // Search users
    if (type === 'users' || type === 'all') {
      const users = await prisma.user.findMany({
        where: {
          OR: [
            { name: { contains: searchQuery, mode: 'insensitive' } },
            { username: { contains: searchQuery, mode: 'insensitive' } },
            { bio: { contains: searchQuery, mode: 'insensitive' } }
          ]
        },
        select: {
          id: true,
          name: true,
          username: true,
          bio: true,
          avatar: true,
          _count: {
            select: {
              followers: true,
              following: true,
              posts: true
            }
          }
        },
        skip: type === 'users' ? skip : 0,
        take: type === 'users' ? limit : 5,
        orderBy: { name: 'asc' }
      })

      results.users = users
    }

    // Search posts
    if (type === 'posts' || type === 'all') {
      const posts = await prisma.post.findMany({
        where: {
          AND: [
            { published: true },
            {
              OR: [
                { content: { contains: searchQuery, mode: 'insensitive' } },
                {
                  author: {
                    OR: [
                      { name: { contains: searchQuery, mode: 'insensitive' } },
                      { username: { contains: searchQuery, mode: 'insensitive' } }
                    ]
                  }
                }
              ]
            }
          ]
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              avatar: true
            }
          },
          _count: {
            select: {
              comments: true,
              likes: true
            }
          }
        },
        skip: type === 'posts' ? skip : 0,
        take: type === 'posts' ? limit : 5,
        orderBy: { createdAt: 'desc' }
      })

      results.posts = posts
    }

    // Get total counts for pagination
    if (type === 'users') {
      const total = await prisma.user.count({
        where: {
          OR: [
            { name: { contains: searchQuery, mode: 'insensitive' } },
            { username: { contains: searchQuery, mode: 'insensitive' } },
            { bio: { contains: searchQuery, mode: 'insensitive' } }
          ]
        }
      })
      results.pagination.total = total
      results.pagination.pages = Math.ceil(total / limit)
    } else if (type === 'posts') {
      const total = await prisma.post.count({
        where: {
          AND: [
            { published: true },
            {
              OR: [
                { content: { contains: searchQuery, mode: 'insensitive' } },
                {
                  author: {
                    OR: [
                      { name: { contains: searchQuery, mode: 'insensitive' } },
                      { username: { contains: searchQuery, mode: 'insensitive' } }
                    ]
                  }
                }
              ]
            }
          ]
        }
      })
      results.pagination.total = total
      results.pagination.pages = Math.ceil(total / limit)
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
} 