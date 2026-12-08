import AccountPage from '@/components/AccountPage'
import SettingsMenu from './_menu'

// Settings is a full page at every width and uses the shared page shell.
export default function ProfileSettingsPage() {
  return <AccountPage title="Settings" back="/profile"><SettingsMenu /></AccountPage>
}
