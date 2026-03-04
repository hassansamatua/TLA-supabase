import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { verifyJWT } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    const decoded = verifyJWT(token || '')

    if (!decoded) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user's membership profile
    const { data: profile, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', decoded.id)
      .single()

    if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
      return NextResponse.json(
        { message: 'Error fetching membership data', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      membership: profile || {
        membership_status: 'none',
        membership_type: null,
        membership_expiry: null
      }
    })
  } catch (error) {
    console.error('Membership GET error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    const decoded = verifyJWT(token || '')

    if (!decoded) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { membership_type } = await request.json()

    if (!membership_type) {
      return NextResponse.json(
        { message: 'Membership type is required' },
        { status: 400 }
      )
    }

    // Generate membership number
    const currentYear = new Date().getFullYear().toString().slice(-2)
    const membership_number = `TLA${currentYear}${Math.floor(Math.random() * 9000) + 1000}`

    // Calculate expiry date (1 year from now)
    const expiry_date = new Date()
    expiry_date.setFullYear(expiry_date.getFullYear() + 1)

    // Update or create user profile with membership info
    const { data: profile, error } = await supabase
      .from('user_profiles')
      .upsert({
        user_id: decoded.id,
        membership_number,
        membership_type,
        membership_status: 'active',
        membership_expiry: expiry_date.toISOString().split('T')[0],
        join_date: new Date().toISOString().split('T')[0]
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error creating membership', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Membership created successfully',
      membership: profile
    })
  } catch (error) {
    console.error('Membership POST error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
