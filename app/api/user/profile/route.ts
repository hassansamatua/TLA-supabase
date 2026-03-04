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

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', decoded.id)
      .single()

    if (error && error.code !== 'PGRST116') {
      return NextResponse.json(
        { message: 'Error fetching profile', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ profile: profile || null })
  } catch (error) {
    console.error('Profile GET error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    const decoded = verifyJWT(token || '')

    if (!decoded) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const profileData = await request.json()

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .upsert({
        user_id: decoded.id,
        ...profileData,
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error updating profile', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Profile updated successfully',
      profile
    })
  } catch (error) {
    console.error('Profile PUT error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
