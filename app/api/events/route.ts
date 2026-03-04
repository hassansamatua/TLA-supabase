import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const upcoming = searchParams.get('upcoming') === 'true'
    const limit = parseInt(searchParams.get('limit') || '10')

    let query = supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true })

    if (upcoming) {
      query = query.gte('date', new Date().toISOString().split('T')[0])
    }

    const { data: events, error } = await query.limit(limit)

    if (error) {
      return NextResponse.json(
        { message: 'Error fetching events', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ events: events || [] })
  } catch (error) {
    console.error('Events GET error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, date, location, max_attendees } = await request.json()

    if (!title || !description || !date) {
      return NextResponse.json(
        { message: 'Title, description, and date are required' },
        { status: 400 }
      )
    }

    const { data: event, error } = await supabase
      .from('events')
      .insert({
        title,
        description,
        date,
        location,
        max_attendees,
        created_at: new Date().toISOString()
      })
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
    console.error('Events POST error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
