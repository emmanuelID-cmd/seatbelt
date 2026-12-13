// Server-verified badges shown beside a person's name. Each badge carries a visible text label and a check mark, never colour alone.
export function VerificationBadges({ idVerified, driverVerified }: { idVerified?: boolean; driverVerified?: boolean }) {
  if (!idVerified && !driverVerified) return null
  return <span className="verify-badges" role="list" aria-label="Verification">
    {idVerified && <span className="verify-badge" role="listitem" title="Identity verified by Seatbelt"><span aria-hidden="true">✓</span>ID verified</span>}
    {driverVerified && <span className="verify-badge driver" role="listitem" title="Driver License, registration and insurance verified and current"><span aria-hidden="true">✓</span>Driver verified</span>}
  </span>
}
