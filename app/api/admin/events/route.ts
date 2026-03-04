import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { verifyJWT } from '@/lib/auth'

// Middleware to check if user is admin
const isAdmin = async (token: string | undefined): Promise<boolean> => {
  if (!token) return false
  
  const decoded = verifyJWT(token)
  if (!decoded) return false

  const { data: user } = await supabase
    .from('users')
    .select('is_admin')
    .eq('id', decoded.id)
    .single()

  return user?.is_admin || false
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!(await isAdmin(token))) {
      return NextResponse.json(
        { message: 'Admin access required' },
        { status: 403 }
      )
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')

    let query = supabase
      .from('events')
      .select('*', { count: 'exact' })
      .range((page - 1) * limit, page * limit - 1)
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data: events, error, count } = await query

    if (error) {
      return NextResponse.json(
        { message: 'Error fetching events', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      events,
      pagination: {
        page,
        limit,
        total: count || 0
      }
    })
  } catch (error) {
    console.error('Admin events GET error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!(await isAdmin(token))) {
      return NextResponse.json(
        { message: 'Admin access required' },
        { status: 403 }
      )
    }

    const eventData = await request.json()

    const { data: event, error } = await supabase
      .from('events')
      .insert(eventData)
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error creating event', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Event created successfully',
      event
    })
  } catch (error) {
    console.error('Admin events POST error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!(await isAdmin(token))) {
      return NextResponse.json(
        { message: 'Admin access required' },
        { status: 403 }
      )
    }

    const { id, ...eventData } = await request.json()

    const { data: event, error } = await supabase
      .from('events')
      .update(eventData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error updating event', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Event updated successfully',
      event
    })
  } catch (error) {
    console.error('Admin events PUT error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!(await isAdmin(token))) {
      return NextResponse.json(
        { message: 'Admin access required' },
        { status: 403 }
      )
    }

    const { searchParams } = new URL(request.url)
    const id = parseInt(searchParams.get('id') || '')

    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id)

    if (error) {
      return NextResponse.json(
        { message: 'Error deleting event', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Event deleted successfully'
    })
  } catch (error) {
    console.error('Admin events DELETE error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
