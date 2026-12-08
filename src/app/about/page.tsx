import Link from 'next/link'
import AccountPage, { SettingsGroup, SettingsLink } from '@/components/AccountPage'

// About is the story only: a hub with four pages. Careers, Partners and Affiliates live in the
// website footer and in the app's Settings > Seatbelt group; Contact is under Help.
export default function AboutPage() {
  return <AccountPage title="About Seatbelt" back="/landing">
    <SettingsGroup>
      <SettingsLink href="/about/mission" title="Mission, founder and vision" description="Why Seatbelt exists and who started it." />
      <SettingsLink href="/about/how-it-works" title="How it works" description="From finding a route to paying in the app." />
      <SettingsLink href="/about/who-its-for" title="Who it’s for" description="Everyday trips for Riders and Drivers." />
      <SettingsLink href="/about/metrics" title="Metrics" description="Pricing, fees and ownership figures." />
    </SettingsGroup>
    <SettingsGroup title="Policies">
      <SettingsLink href="/terms-of-service" title="Terms of Service" />
      <SettingsLink href="/privacy-policy" title="Privacy Policy" />
    </SettingsGroup>
    <section className="panel about-cta"><h2>Ready to ride smarter?</h2><p>Join the community. Save money. Make money.</p><Link href="/login?mode=signup" className="primary-button">Join Seatbelt</Link></section>
  </AccountPage>
}
