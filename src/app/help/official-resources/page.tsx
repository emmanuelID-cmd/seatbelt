import AccountPage from '@/components/AccountPage'

// Verified official links (checked for the website footer). Each opens in a new tab; Seatbelt is not affiliated.
const groups: { title: string; items: [string, string, string][] }[] = [
  { title: 'Verification and payments (Stripe)', items: [
    ['Stripe Identity FAQ', 'https://support.stripe.com/questions/stripe-identity-faq', 'How Stripe verifies an ID document and selfie.'],
    ['Stripe Identity overview', 'https://stripe.com/identity', 'What Stripe Identity is and how it protects verification data.'],
    ['Stripe payout account support', 'https://support.stripe.com/express', 'Help for Driver payout (Express) accounts.'],
    ['Stripe Privacy Policy', 'https://stripe.com/privacy', 'How Stripe handles payment and verification data.']] },
  { title: 'IDs and registration (New York)', items: [
    ['NY driver license', 'https://dmv.ny.gov/driver-license', 'Get, replace or upgrade a New York driver license.'],
    ['NY non-driver ID card', 'https://dmv.ny.gov/non-driver-id-card', 'Photo ID for people who do not drive.'],
    ['REAL ID and Enhanced ID', 'https://dmv.ny.gov/driver-license/enhanced-or-real-id', 'Choose a federally accepted license or ID.'],
    ['IDNYC', 'https://www.nyc.gov/site/idnyc/index.page', 'Free New York City ID card for residents.'],
    ['Renew a NY driver license', 'https://dmv.ny.gov/driver-license/renew-a-driver-license', 'Renew before your license expires.'],
    ['Register a vehicle', 'https://dmv.ny.gov/registrations', 'Register, renew or replace a vehicle registration.'],
    ['NY insurance requirements', 'https://dmv.ny.gov/insurance/insurance-requirements', 'Minimum insurance required for registered vehicles.'],
    ['NY DFS auto insurance', 'https://www.dfs.ny.gov/consumers/auto_insurance', 'Consumer guidance on New York auto insurance.']] },
  { title: 'Driver safety and traffic law', items: [
    ['NY Governor’s Traffic Safety Committee', 'https://trafficsafety.ny.gov/', 'New York traffic safety programs and campaigns.'],
    ['DMV points and penalties', 'https://dmv.ny.gov/driver-license-points-and-penalties', 'How violations add points and affect a license.'],
    ['NYC Vision Zero', 'https://www.nyc.gov/site/visionzero/index.page', 'New York City street safety initiative.']] },
  { title: 'NYC Taxi and Limousine Commission (TLC)', items: [
    ['TLC rules', 'https://www.nyc.gov/site/tlc/about/tlc-rules.page', 'Rules for for-hire drivers, vehicles and bases in NYC.'],
    ['Get a TLC driver license', 'https://www.nyc.gov/site/tlc/drivers/get-a-tlc-drivers-license.page', 'Requirements to drive for hire in New York City.'],
    ['TLC vehicle license', 'https://www.nyc.gov/site/tlc/vehicles/get-a-vehicle-license.page', 'Licensing a vehicle for for-hire service.'],
    ['TLC passenger rights', 'https://www.nyc.gov/site/tlc/passengers/passenger-rights.page', 'Rights of passengers in licensed for-hire vehicles.'],
    ['TLC driver education', 'https://www.nyc.gov/site/tlc/drivers/driver-education.page', 'Required courses for TLC drivers.'],
    ['Contact the TLC', 'https://www.nyc.gov/site/tlc/about/contact-tlc.page', 'Reach the TLC directly.']] },
  { title: 'Rights and accessibility', items: [
    ['REAL ID (TSA)', 'https://www.tsa.gov/realid', 'Federal REAL ID requirements for air travel.'],
    ['ADA.gov', 'https://www.ada.gov/', 'Disability rights under the Americans with Disabilities Act.']] },
]

export default function OfficialResourcesPage() {
  return <AccountPage title="Official resources" back="/help">
    {groups.map(group => <section key={group.title} className="settings-group"><h2 className="settings-group-title">{group.title}</h2><div className="settings-list">
      {group.items.map(([title, href, description]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="settings-link"><span className="settings-row-text"><strong>{title}</strong><small>{description}</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">↗</span></span><span className="sr-only"> (opens a new tab)</span></a>)}
    </div></section>)}
    <p className="settings-hint">These links open official sites in a new tab. Seatbelt is not affiliated with these organizations.</p>
  </AccountPage>
}
