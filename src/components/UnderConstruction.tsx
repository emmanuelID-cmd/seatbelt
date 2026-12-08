import Link from 'next/link'
import AccountPage from '@/components/AccountPage'
import BrandLogo from '@/components/BrandLogo'

// A page that exists by name but has no content yet: its own route, a large centred notice and ways out.
export default function UnderConstruction({ name }: { name: string }) {
  return <AccountPage title={name} back="/landing">
    <div className="under-construction">
      <BrandLogo size={96} />
      <p className="uc-brand">SEATBELT</p>
      <h2 className="uc-heading">Under construction</h2>
      <p className="uc-text">{name} is not available yet. Please check back soon.</p>
      <p><Link className="primary-button" href="/landing">Home</Link><Link className="secondary-button" href="/contact">Contact</Link></p>
    </div>
  </AccountPage>
}
