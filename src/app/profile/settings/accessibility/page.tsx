'use client'

import AccountPage, { SettingsGroup, SettingsToggle } from '@/components/AccountPage'

// Voice features are not built yet, so the switches show an honest unavailable state.
// When they ship, they live here and never as buttons on other screens.
const voice = [
  { id: 'voice-control', title: 'Voice control', description: 'Say the name of any button to press it' },
  { id: 'dictation', title: 'Dictation', description: 'Speak messages and Seatbelt types them' },
  { id: 'audio-messages', title: 'Audio messages', description: 'Record and send short voice messages' },
  { id: 'read-aloud', title: 'Read new requests aloud', description: 'Drivers hear new ride requests' },
]

export default function AccessibilityPage() {
  return <AccountPage title="Accessibility">
    <SettingsGroup title="Voice">
      {voice.map(item => <SettingsToggle key={item.id} id={item.id} title={item.title} description={`${item.description} · Not available yet`} checked={false} disabled onChange={() => undefined} />)}
    </SettingsGroup>
    <p className="status-note"><strong>Drivers during a ride:</strong> when voice features launch, voice control, dictation and audio messages will always be on and typing off during an in-progress ride, whatever is set here (Terms of Service, Section 8).</p>
  </AccountPage>
}
