'use client'

import AccountPage, { SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { DocumentNotices, ResourceState, useAccount } from '../../_components'

const statusText = (value: string | null | undefined, empty = 'Not started') => value ? value.replaceAll('_', ' ') : empty

export default function IdentificationPage() {
  const account = useAccount()
  const data = account.data
  return <AccountPage title="Identification" back="/profile/settings/account">
    <ResourceState loading={account.loading} error={account.error} retry={account.refresh}>
      {data && <>
        <DocumentNotices account={data} />
        <SettingsGroup title="Identity verification">
          <SettingsLink href="/verify-identity" title="Identity check" description={data.identity?.verified_at ? `Verified ${new Date(data.identity.verified_at).toLocaleDateString()}` : 'Verify or review your identity'} value={statusText(data.identity?.status)} />
        </SettingsGroup>
        <p className="settings-hint" style={{ marginTop: -12 }}>Riders and Drivers use Stripe-hosted verification with a Driver License, state ID card or passport. Seatbelt stores the status, not the document image or ID number.</p>
        {data.profile.is_driver && <>
          <SettingsGroup title="Driver License and vehicle">
            <SettingsLink href="/verify-identity?purpose=driver_license" title="Driver License" description={`Expires ${data.driverLicense?.license_expires_on || 'unavailable until Stripe results are configured'}`} value={statusText(data.driverLicense?.status)} />
            <SettingsLink href="/driver-eligibility" title="Vehicle registration" description={`Expires ${data.eligibility?.registration_expires_on || 'not recorded'}`} value={statusText(data.eligibility?.registration_status, 'Not submitted')} />
            <SettingsLink href="/driver-eligibility" title="Vehicle insurance" description={`Expires ${data.eligibility?.insurance_expires_on || 'not recorded'}`} value={statusText(data.eligibility?.insurance_status, 'Not submitted')} />
            <SettingsLink href="/verify-identity?context=driver-eligibility" title="Additional U.S. ID-number check" value={statusText(data.driverIdentityCheck?.status)} />
            <SettingsInfo title="Overall eligibility" value={statusText(data.eligibility?.overall_status)} />
            <SettingsLink href="/driver-eligibility" title="Manage Driver eligibility" description="Upload or renew vehicle documents" />
            <SettingsLink href="https://www.usa.gov/state-motor-vehicle-services" title="State motor vehicle services" description="Official renewal information" external />
          </SettingsGroup>
          <p className="settings-hint" style={{ marginTop: -12 }}>Vehicle documents are managed in Driver eligibility; this page reuses that record. Any SSN is entered only in Stripe&apos;s secure flow.</p>
        </>}
        <SettingsGroup title="Additional checks">
          <SettingsInfo title="Camera registration" value="Not configured" description="An authenticated camera integration is planned." />
          <SettingsInfo title="Background check" value="Not configured" description="Requires a provider integration." />
        </SettingsGroup>
        <SettingsGroup>
          <SettingsLink href="/profile/settings/support" title="Get help with verification" />
        </SettingsGroup>
      </>}
    </ResourceState>
  </AccountPage>
}
