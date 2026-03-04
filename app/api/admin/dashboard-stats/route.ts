import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    // Get total users count
    const { count: totalUsers } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })

    // Get pending approvals count
    const { count: pendingApprovals } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('is_approved', false)

    // Get total events count
    const { count: totalEvents } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })

    // Get total payments count
    const { count: totalPayments } = await supabase
      .from('payments')
      .select('*', { count: 'exact', head: true })

    // Get active members count (approved users with active membership)
    const { count: activeMembers } = await supabase
      .from('user_profiles')
      .select('*', { count: 'exact', head: true })
      .eq('membership_status', 'active')

    // Get expired members count
    const { count: expiredMembers } = await supabase
      .from('user_profiles')
      .select('*', { count: 'exact', head: true })
      .eq('membership_status', 'expired')

    const stats = {
      totalUsers: totalUsers || 0,
      pendingApprovals: pendingApprovals || 0,
      totalEvents: totalEvents || 0,
      totalPayments: totalPayments || 0,
      activeMembers: activeMembers || 0,
      expiredMembers: expiredMembers || 0
    }

    return NextResponse.json(stats)
  } catch (error: any) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json(
      { message: 'Internal server error', error: error.message },
      { status: 500 }
    )
  }
}
