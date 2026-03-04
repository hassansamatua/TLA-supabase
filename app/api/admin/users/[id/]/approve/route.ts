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

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!(await isAdmin(token))) {
      return NextResponse.json(
        { message: 'Admin access required' },
        { status: 403 }
      )
    }

    const userId = parseInt(params.id)
    const { is_approved } = await request.json()

    const { data: user, error } = await supabase
      .from('users')
      .update({ is_approved })
      .eq('id', userId)
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error approving user', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'User approved successfully',
      user
    })
  } catch (error) {
    console.error('Admin approve user error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
