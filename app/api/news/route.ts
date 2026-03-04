import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const page = parseInt(searchParams.get('page') || '1')
    const unread = searchParams.get('unread')

    let query = supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false })

    if (unread === 'true') {
      // For unread count, we'd need to track read status
      // For now, return total count
      const { count, error } = await query
      return NextResponse.json({ 
        unreadCount: count || 0,
        news: []
      })
    }

    const { data: news, error } = await query
      .range((page - 1) * limit, page * limit - 1)

    if (error) {
      return NextResponse.json(
        { message: 'Error fetching news', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ 
      news: news || [],
      unreadCount: 0 // Placeholder
    })
  } catch (error) {
    console.error('News GET error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, summary } = await request.json()

    if (!title || !content) {
      return NextResponse.json(
        { message: 'Title and content are required' },
        { status: 400 }
      )
    }

    const { data: news, error } = await supabase
      .from('news')
      .insert({
        title,
        content,
        summary,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error creating news', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'News created successfully',
      news
    })
  } catch (error) {
    console.error('News POST error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
