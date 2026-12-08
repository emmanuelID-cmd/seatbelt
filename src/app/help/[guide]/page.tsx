import { notFound } from 'next/navigation'
import PolicyDocument from '@/components/PolicyDocument'
import { listGuides } from '@/lib/guides'

export function generateStaticParams() {
  return listGuides().map(guide => ({ guide: guide.slug }))
}

export default async function GuidePage({ params }: { params: Promise<{ guide: string }> }) {
  const { guide } = await params
  const match = listGuides().find(item => item.slug === guide)
  if (!match) notFound()
  return <PolicyDocument fileName={`guidance/${match.file}`} />
}
