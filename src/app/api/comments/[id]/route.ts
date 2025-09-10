import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface CommentParams {
  params: {
    id: string
  }
}

export async function PUT(request: NextRequest, { params }: CommentParams) {
  try {
    const body = await request.json()
    const { content } = body

    // In a real app, you'd verify the user owns this comment
    const userId = 'placeholder-user-id'

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const comment = await prisma.comment.findUnique({
      where: { id: params.id }
    })

    if (!comment) {
      return NextResponse.json(
        { error: 'Comment not found' },
        { status: 404 }
      )
    }

    if (comment.authorId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const updatedComment = await prisma.comment.update({
      where: { id: params.id },
      data: { content: content.trim() },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true
          }
        }
      }
    })

    return NextResponse.json(updatedComment)
  } catch (error) {
    console.error('Update comment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: CommentParams) {
  try {
    // In a real app, you'd verify the user owns this comment
    const userId = 'placeholder-user-id'

    const comment = await prisma.comment.findUnique({
      where: { id: params.id }
    })

    if (!comment) {
      return NextResponse.json(
        { error: 'Comment not found' },
        { status: 404 }
      )
    }

    if (comment.authorId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    await prisma.comment.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Comment deleted successfully' })
  } catch (error) {
    console.error('Delete comment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
} 