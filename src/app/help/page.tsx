import Link from 'next/link'
import AccountPage from '@/components/AccountPage'
import { listGuides } from '@/lib/guides'

// One place for guides, official resources and the legal documents. The website footer and
// the app's Settings > Seatbelt group link here.
export default function HelpPage() {
  const guides = listGuides()
  const row = (href: string, title: string, description?: string) => <Link key={href} href={href} className="settings-link"><span className="settings-row-text"><strong>{title}</strong>{description && <small>{description}</small>}</span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">›</span></span></Link>
  return <AccountPage title="Help and legal" back="/landing">
    <p className="status-note">In an emergency, call 911 first. Seatbelt support is not an emergency service.</p>
    <section className="settings-group"><h2 className="settings-group-title">Guides</h2><div className="settings-list">{guides.map(guide => row(`/help/${guide.slug}`, guide.title))}</div></section>
    <section className="settings-group"><h2 className="settings-group-title">Resources</h2><div className="settings-list">
      {row('/help/official-resources', 'Official resources', 'Stripe, New York DMV, NYC TLC and rights')}
      {row('/contact', 'Contact', 'support@useseatbelt.com')}
    </div></section>
    <section className="settings-group"><h2 className="settings-group-title">Legal</h2><div className="settings-list">
      {row('/terms-of-service', 'Terms of Service')}
      {row('/privacy-policy', 'Privacy Policy')}
    </div></section>
  </AccountPage>
}
