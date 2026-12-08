import Link from 'next/link'

export default function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <p style={{ margin: 0 }}>
        © {year} Seatbelt by Kinoshi. All rights reserved.
      </p>

      <p style={{ margin: '0.5rem 0 0' }}>
        <a href="/terms-of-service">Terms of Service</a>
        {' · '}
        <a href="/privacy-policy">Privacy Policy</a>
        {' · '}
        <Link href="/help">Help</Link>
        {' · '}
        <Link href="/contact">Contact</Link>
      </p>
      <p style={{ margin: '0.5rem 0 0' }}>
        <Link href="/about">About</Link>
        {' · '}
        <Link href="/careers">Careers</Link>
        {' · '}
        <Link href="/partners">Partners</Link>
        {' · '}
        <Link href="/affiliates">Affiliates</Link>
      </p>
    </footer>
  )
}
