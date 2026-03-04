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

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    let query = supabase
      .from('payments')
      .select('*')
      .eq('user_id', decoded.id)
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data: payments, error } = await query

    if (error) {
      return NextResponse.json(
        { message: 'Error fetching payments', error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ payments })
  } catch (error) {
    console.error('Payments GET error:', error)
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

    const { membership_type, amount } = await request.json()

    if (!membership_type || !amount) {
      return NextResponse.json(
        { message: 'Membership type and amount are required' },
        { status: 400 }
      )
    }

    // Generate unique reference
    const reference = `PAY${Date.now()}${Math.floor(Math.random() * 1000)}`

    // Create payment record
    const { data: payment, error } = await supabase
      .from('payments')
      .insert({
        reference,
        user_id: decoded.id,
        membership_type,
        amount,
        currency: 'TZS',
        status: 'pending'
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { message: 'Error creating payment', error: error.message },
        { status: 500 }
      )
    }

    // Here you would integrate with AzamPay or other payment provider
    // For now, we'll return a mock checkout URL
    const checkout_url = `https://checkout.azampay.co.tz/${reference}`

    // Update payment with checkout URL
    await supabase
      .from('payments')
      .update({ checkout_url })
      .eq('id', payment.id)

    return NextResponse.json({
      message: 'Payment initiated successfully',
      payment: {
        ...payment,
        checkout_url
      }
    })
  } catch (error) {
    console.error('Payments POST error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
