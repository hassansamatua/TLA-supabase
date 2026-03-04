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

export async function DELETE(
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

    // First delete user profile if it exists
    await supabase
      .from('user_profiles')
      .delete()
      .eq('user_id', userId)

    // Then delete the user
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId)

    if (error) {
      return NextResponse.json(
        { message: 'Error deleting user', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'User deleted successfully'
    })
  } catch (error) {
    console.error('Admin delete user error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
