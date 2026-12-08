import { redirect } from 'next/navigation'
import { fromLegacy } from '@/lib/supportReasons'

// Older links (/support/new/<category>) open the single New request form, keeping any ride reference.
export default async function LegacyRequestPage({ params, searchParams }: { params: Promise<{ category: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ category }, query] = await Promise.all([params, searchParams])
  const target = fromLegacy(category)
  const next = new URLSearchParams({ type: target.type, ...(target.issue ? { issue: target.issue } : {}) })
  for (const key of ['ride', 'role', 'order']) { const value = query[key]; if (typeof value === 'string') next.set(key, value) }
  redirect(`/profile/settings/support/new?${next.toString()}`)
}
