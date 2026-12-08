import { redirect } from 'next/navigation'

// Analytics is now the Admin home.
export default function AnalyticsPage() {
  redirect('/admin')
}
