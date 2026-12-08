import { redirect } from 'next/navigation'

// Travel history is part of the combined Ride history.
export default function TravelHistoryPage() {
  redirect('/profile/settings/ride-history')
}
