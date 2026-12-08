import Link from 'next/link'
import AccountPage from '@/components/AccountPage'

export default function ContactPage() {
  return <AccountPage title="Contact" back="/help">
    <p className="status-note"><strong>In an emergency, call 911 first.</strong> Seatbelt support is not an emergency service.</p>
    <section className="settings-group"><h2 className="settings-group-title">Reach us</h2><div className="settings-list">
      <a className="settings-link" href="mailto:support@useseatbelt.com"><span className="settings-row-text"><strong>Email support</strong><small>support@useseatbelt.com</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">›</span></span></a>
      <Link className="settings-link" href="/profile/settings/support"><span className="settings-row-text"><strong>Send a support request</strong><small>Signed-in members: payment disputes, appeals and privacy requests</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">›</span></span></Link>
      <Link className="settings-link" href="/help"><span className="settings-row-text"><strong>Help and legal</strong><small>Guides, official resources, Terms and Privacy</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">›</span></span></Link>
    </div></section>
  </AccountPage>
}
