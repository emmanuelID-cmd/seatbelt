import { redirect } from 'next/navigation'

// Forgot password is a tab of the single account page.
export default function ForgotPasswordPage() {
  redirect('/login?mode=forgot')
}
