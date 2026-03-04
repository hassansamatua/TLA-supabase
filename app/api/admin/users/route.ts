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
      .from('users')
      .select('id, name, email, is_admin, is_approved, created_at', { count: 'exact' })
      .range((page - 1) * limit, page * limit - 1)
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('is_approved', status === 'approved')
    }

    const { data: users, error, count } = await query

    if (error) {
      return NextResponse.json(
        { message: 'Error fetching users', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total: count || 0
      }
    })
  } catch (error) {
    console.error('Admin users GET error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!(await isAdmin(token))) {
      return NextResponse.json(
        { message: 'Admin access required' },
        { status: 403 }
      )
    }

    const { userId, is_approved } = await request.json()

    if (!userId || is_approved === undefined) {
      return NextResponse.json(
        { message: 'User ID and approval status are required' },
        { status: 400 }
      )
    }

    const { data: user, error } = await supabase
      .from('users')
      .update({ is_approved })
      .eq('id', userId)
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error updating user', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'User updated successfully',
      user
    })
  } catch (error) {
    console.error('Admin users PATCH error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
