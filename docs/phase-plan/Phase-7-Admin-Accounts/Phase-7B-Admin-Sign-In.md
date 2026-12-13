# Phase 7B — Admin Sign-In and Admin Side

Status: In Progress — built 2026-12-13; deployed checks pending

Give admins their own way in and keep admin tools off the regular account.

## Checklist

- [x] New `/admin/sign-in` page: email and password, then the authenticator
      code. An account that is not an admin is signed out straight away with
      "This account does not have administrator access". Success opens
      `/admin`.
- [x] Every `/admin*` page sends a visitor without an AAL2 admin session to
      `/admin/sign-in`, not to the regular sign-in.
- [x] Remove the Administrator group (Administrator security, Driver
      Eligibility review, Analytics, Support review) from regular
      **Settings**. Those tools live only on the Admin side.
- [x] The Admin side has its own home (Analytics), header and sign-out, and
      no Rider/Driver tabs.
- [x] SECURITY review of the sign-in, redirect and session handling.

## Built 2026-12-13

- `src/app/admin/sign-in/page.tsx`: password, then authenticator code. An
  Admin account with no authenticator goes to Administrator security to
  enroll.
- `src/app/admin/layout.tsx` guards every Admin page except sign-in;
  Administrator security stays reachable before the code step so a new
  Admin account can enroll. Every admin API still enforces AAL2 on the server.
- `src/components/AppChrome.tsx`: on Admin pages the banner reads SEATBELT
  ADMIN, links home to `/admin`, shows Sign out, and skips member alerts.
- `src/components/SignInForm.tsx`: a linked Admin login used on the regular
  sign-in keeps its session and continues on Admin sign-in at the
  authenticator-code step, with no second password (owner request,
  2026-12-13).
- Fix after the owner's local test (2026-12-13): the shared back arrow sent
  Admin pages to `/feed` when there was no Admin history, so an Admin login
  could open the member app. Admin back now stays on the Admin side
  (`/admin`), the Admin home has no back arrow, and an Admin login on any
  member page is sent to `/admin`.
- SECURITY: no blocking findings. The regular-app block for an Admin login is
  enforced in the sign-in flow, not on every member API; admin APIs are
  unaffected.

## Acceptance criteria

- A non-admin account at `/admin/sign-in` is signed out with the
  no-access message.
- The Admin account at `/admin/sign-in` must enter an authenticator code
  before seeing anything, then lands on the Admin home.
- Opening `/admin/driver-eligibility` without an AAL2 admin session opens
  `/admin/sign-in`.
- Regular **Settings** shows no Administrator group for any account,
  including the owner's.

## Boundaries

- Regular sign-in, sign-up and Forgot password are unchanged.
- No new admin tools; existing tools only move behind the Admin sign-in.
