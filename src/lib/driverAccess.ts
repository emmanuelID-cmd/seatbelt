export type DriverRequirement = { name: string; status: string; href: string; action: string }
type Document = { status: string; expiresOn: string | null }
export function driverRequirements(input: {
  detailsComplete: boolean; identityStatus: string; license: Document;
  registration: Document; insurance: Document; overallStatus: string
}, today = new Date().toISOString().slice(0, 10)): DriverRequirement[] {
  const requirements: DriverRequirement[] = []
  if (!input.detailsComplete) requirements.push({ name: 'Private Account details', status: 'Incomplete', href: '/profile/settings/account', action: 'Complete Account details' })
  if (input.identityStatus !== 'verified') requirements.push({ name: 'Identity', status: input.identityStatus, href: '/verify-identity', action: 'Review identity verification' })
  const documents = [
    { name: 'Driver License', document: input.license, expected: 'verified', href: '/verify-identity?purpose=driver_license', action: 'Review Driver License' },
    { name: 'Vehicle registration', document: input.registration, expected: 'approved', href: '#registration-expiry', action: 'Review registration' },
    { name: 'Vehicle insurance', document: input.insurance, expected: 'approved', href: '#insurance-expiry', action: 'Review insurance' },
  ]
  for (const {name, document, expected, href, action} of documents) {
    if (document.status !== expected || !document.expiresOn || document.expiresOn < today) {
      const status = document.status !== expected ? document.status : !document.expiresOn ? 'Expiration not confirmed' : 'Expired'
      requirements.push({ name, status, href, action })
    }
  }
  if (input.overallStatus !== 'approved' && !requirements.some(item => item.name === 'Vehicle registration' || item.name === 'Vehicle insurance')) {
    requirements.push({ name: 'Driver eligibility review', status: input.overallStatus, href: '/profile/settings/support', action: 'Contact support about review' })
  }
  return requirements
}
