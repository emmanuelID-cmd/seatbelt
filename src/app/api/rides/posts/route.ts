import { NextResponse, type NextRequest } from 'next/server'
import { action, body, check, context, fail, postInput, session, tripColumns } from '../_server'
import { verificationBadges, type Badges } from '@/lib/verification'
export async function GET(request: NextRequest) {
  try {
    const ctx = await context(request), current = await session(ctx)
    let query = ctx.db.from('trips').select(tripColumns).eq('is_active', true)
    if (request.nextUrl.searchParams.get('mine') === 'true') query = query.or(`driver_id.eq.${ctx.user.id},rider_id.eq.${ctx.user.id}`)
    else query = query.eq('post_type', current.mode === 'rider' ? 'driver' : 'rider')
    const result = await query.order('created_at', { ascending: false }).limit(100)
    check(result.error)
    let trips = result.data || []
    if (request.nextUrl.searchParams.get('mine') !== 'true' && trips.length) {
      const ids = [...new Set(trips.map(trip => trip.post_type === 'driver' ? trip.driver_id : trip.rider_id).filter((id): id is string => Boolean(id)))]
      const active = await ctx.db.from('account_preferences').select('user_id').in('user_id', ids).eq('account_state', 'active')
      check(active.error)
      const allowed = new Set((active.data || []).map(row => row.user_id))
      if (current.mode === 'rider') {
        const eligible = await Promise.all([...allowed].map(async id => {
          const result = await ctx.db.rpc('seatbelt_driver_eligible', { p_user: id })
          check(result.error)
          return { id, allowed: result.data === true }
        }))
        eligible.forEach(item => { if (!item.allowed) allowed.delete(item.id) })
      }
      trips = trips.filter(trip => allowed.has(trip.post_type === 'driver' ? trip.driver_id : trip.rider_id))
    }
    // Browse: show each poster as first name and last initial, with server-verified badges. My posts: count pending offers per post.
    let enriched: (typeof trips[number] & { poster_name?: string; offer_count?: number; poster_badges?: Badges })[] = trips
    if (request.nextUrl.searchParams.get('mine') === 'true') {
      if (trips.length) {
        const offers = await ctx.db.from('ride_offers').select('trip_id').in('trip_id', trips.map(trip => trip.id)).eq('status', 'pending')
        check(offers.error)
        const counts = new Map<string, number>()
        for (const offer of offers.data || []) counts.set(offer.trip_id, (counts.get(offer.trip_id) || 0) + 1)
        enriched = trips.map(trip => ({ ...trip, offer_count: counts.get(trip.id) || 0 }))
      }
    } else if (trips.length) {
      const posterIds = [...new Set(trips.map(trip => trip.post_type === 'driver' ? trip.driver_id : trip.rider_id).filter((id): id is string => Boolean(id)))]
      const [profiles, badges] = await Promise.all([ctx.db.from('profiles').select('id,full_name').in('id', posterIds), verificationBadges(ctx.db, posterIds, check)])
      check(profiles.error)
      const names = new Map((profiles.data || []).map(row => [row.id as string, shortName(row.full_name as string | null)]))
      enriched = trips.map(trip => {
        const poster = (trip.post_type === 'driver' ? trip.driver_id : trip.rider_id) || ''
        return { ...trip, poster_name: names.get(poster) || (trip.post_type === 'driver' ? 'Driver' : 'Rider'), poster_badges: badges.get(poster) || { idVerified: false, driverVerified: false } }
      })
    }
    return NextResponse.json({ trips: enriched, session: current })
  } catch (error) { return fail(error) }
}
/** "Marko Rivera" -> "Marko R."; never exposes a full legal name in the shared Feed. */
function shortName(name: string | null) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return ''
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.` : parts[0]
}
export async function POST(request: NextRequest) {
  try {
    const ctx = await context(request), current = await session(ctx)
    return NextResponse.json({ trip: await action(ctx, 'create_post', { ...postInput(await body(request), current.mode) }) }, { status: 201 })
  } catch (error) { return fail(error) }
}
