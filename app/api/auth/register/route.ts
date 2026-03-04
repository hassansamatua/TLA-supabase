import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    console.log('Registration request received')
    const { name, email, password } = await request.json()
    console.log('Request data:', { name, email, password: '***' })

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    console.log('Checking if user exists...')
    // Check if user already exists
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single()

    if (checkError) {
      console.log('Check user error:', checkError)
    }

    if (existingUser) {
      return NextResponse.json(
        { message: 'User already exists' },
        { status: 409 }
      )
    }

    console.log('Hashing password...')
    // Hash password
    const hashedPassword = await hashPassword(password)
    console.log('Password hashed successfully')

    console.log('Creating user...')
    // Create user
    const { data: user, error } = await supabase
      .from('users')
      .insert({
        name,
        email,
        password: hashedPassword,
        is_admin: false,
        is_approved: false // Requires admin approval
      })
      .select()
      .single()

    if (error) {
      console.log('User creation error:', error)
      return NextResponse.json(
        { message: 'Registration failed', error: error.message },
        { status: 500 }
      )
    }

    console.log('User created successfully:', user.id)

    // Create user profile
    await supabase
      .from('user_profiles')
      .insert({
        user_id: user.id,
        membership_status: 'pending'
      })

    return NextResponse.json(
      { 
        message: 'Registration successful. Please wait for admin approval.',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          isAdmin: user.is_admin,
          isApproved: user.is_approved
        }
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    console.error('Error stack:', error.stack)
    return NextResponse.json(
      { message: 'Internal server error', error: error.message },
      { status: 500 }
    )
  }
}
