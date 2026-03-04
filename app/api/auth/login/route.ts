import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { verifyPassword, generateJWT } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    console.log('Login request received')
    const { email, password } = await request.json()
    console.log('Login attempt for email:', email)

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Missing email or password' },
        { status: 400 }
      )
    }

    console.log('Looking up user in database...')
    // Get user from database
    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, password, is_admin, is_approved')
      .eq('email', email)
      .single()

    console.log('User lookup result:', { user: user ? 'found' : 'not found', error })

    if (error || !user) {
      console.log('User not found or database error:', error)
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    console.log('Verifying password...')
    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)
    console.log('Password verification result:', isValidPassword ? 'valid' : 'invalid')
    
    if (!isValidPassword) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      )
    }

    console.log('Checking approval status. is_approved:', user.is_approved)
    // Check if user is approved
    if (!user.is_approved) {
      return NextResponse.json(
        { message: 'Account pending approval' },
        { status: 403 }
      )
    }

    console.log('Generating JWT token...')
    // Generate JWT token
    const token = generateJWT({
      id: user.id,
      email: user.email,
      is_admin: user.is_admin
    })

    // Set HTTP-only cookie
    const response = NextResponse.json(
      {
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          isAdmin: user.is_admin,
          isApproved: user.is_approved
        }
      },
      { status: 200 }
    )

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 86400 // 24 hours
    })

    console.log('Login successful, returning response')
    return response
  } catch (error: any) {
    console.error('Login error:', error)
    console.error('Error stack:', error.stack)
    return NextResponse.json(
      { message: 'Internal server error', error: error?.message || 'Unknown error' },
      { status: 500 }
    )
  }
}
