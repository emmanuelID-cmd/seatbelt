import { NextResponse, type NextRequest } from 'next/server'
import { requireUser, routeError } from '@/lib/platformServer'
import { createServiceRoleClient } from '@/lib/supabaseServer'
import { verificationBadges } from '@/lib/verification'

// The signed-in account's own badges, computed from server data only.
export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request)
    const badges = await verificationBadges(createServiceRoleClient(), [user.id], error => { if (error) throw error })
    return NextResponse.json(badges.get(user.id) || { idVerified: false, driverVerified: false }, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch (error) { return routeError(error) }
}
