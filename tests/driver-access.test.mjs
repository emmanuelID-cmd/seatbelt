import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
function load(path, imports) {
  const code = ts.transpileModule(fs.readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
  const exports = {}
  vm.runInNewContext(code, { exports, require: name => imports[name], console, Response, Date })
  return exports
}
const helper = load('src/lib/driverAccess.ts', {})
function fixture() {
  return {
    profiles: { is_driver: true }, account_preferences: { account_state: 'active' },
    account_details: { legal_name: 'Synthetic Driver', address_line1: 'Test street', city: 'Test', postal_code: '10001', date_of_birth: '1990-01-01' },
    identity_verifications: { status: 'verified' },
    driver_license_verifications: { status: 'verified', license_expires_on: '2099-01-01' },
    driver_eligibility: { overall_status: 'approved', registration_status: 'approved', insurance_status: 'approved', registration_expires_on: '2099-01-01', insurance_expires_on: '2099-01-01' },
  }
}
function route(rows, user = { id: 'synthetic-driver' }) {
  const writes = []
  const db = { from(table) {
    let update
    const query = {
      select() { return query }, eq() { return query },
      update(value) { update = value; return query },
      maybeSingle() { return query }, single() { return query },
      then(resolve) {
        if (update) writes.push({ table, value: update })
        return Promise.resolve({ data: rows[table], error: null }).then(resolve)
      },
    }
    return query
  } }
  const handler = load('src/app/api/driver-eligibility/route.ts', {
    'next/server': { NextResponse: { json: (data, init) => Response.json(data, init) } },
    '@/lib/supabaseServer': { createServiceRoleClient: () => db, getAuthenticatedUser: async () => user },
    '@/lib/platformServer': { ensureAccount: async () => db },
    '@/lib/stripeIdentity': { identityResultsConfigured: () => false, getVerifiedDriverLicenseExpiry: async () => null },
    '@/lib/driverAccess': helper,
  })
  return { handler, writes }
}
const request = { json: async () => ({ action: 'activate_driver_mode' }) }
test('eligible Driver activates and saves Driver mode', async () => {
  const { handler, writes } = route(fixture())
  const response = await handler.POST(request), data = await response.json()
  assert.equal(response.status, 200); assert.equal(data.activated, true)
  assert.equal(data.requirements.length, 0); assert.equal(writes[0].value.last_session_mode, 'driver')
})
for (const [name, modify, reason] of [
  ['missing private details', r => { r.account_details.legal_name = '' }, 'Private Account details'],
  ['unverified identity', r => { r.identity_verifications = null }, 'Identity'],
  ['unknown license expiration', r => { r.driver_license_verifications.license_expires_on = null }, 'Driver License'],
  ['expired license', r => { r.driver_license_verifications.license_expires_on = '2000-01-01' }, 'Driver License'],
  ['pending registration', r => { r.driver_eligibility.registration_status = 'pending' }, 'Vehicle registration'],
  ['expired insurance', r => { r.driver_eligibility.insurance_expires_on = '2000-01-01' }, 'Vehicle insurance'],
  ['unapproved overall review', r => { r.driver_eligibility.overall_status = 'pending' }, 'Driver eligibility review'],
]) test(name + ' yields actionable limited access without activation', async () => {
  const rows = fixture(); modify(rows)
  const { handler, writes } = route(rows)
  const response = await handler.POST(request), data = await response.json()
  assert.equal(response.status, 200); assert.equal(data.activated, false)
  assert.ok(data.requirements.some(item => item.name === reason && item.href && item.action))
  assert.equal(writes[0].value.last_session_mode, 'rider')
})
for (const [name, user, modify, expected] of [
  ['signed out', null, () => {}, 401],
  ['anonymous account', { id: 'anon', is_anonymous: true }, () => {}, 401],
  ['Rider-only account', { id: 'rider' }, r => { r.profiles.is_driver = false }, 403],
  ['frozen account', { id: 'driver' }, r => { r.account_preferences.account_state = 'frozen' }, 403],
]) test(name + ' cannot activate or write a mode', async () => {
  const rows = fixture(); modify(rows)
  const { handler, writes } = route(rows, user)
  assert.equal((await handler.POST(request)).status, expected); assert.equal(writes.length, 0)
})
test('expiration valid through today; previous day is blocked', () => {
  const input = { detailsComplete: true, identityStatus: 'verified', license: { status: 'verified', expiresOn: '2026-11-26' }, registration: { status: 'approved', expiresOn: '2026-11-26' }, insurance: { status: 'approved', expiresOn: '2026-11-26' }, overallStatus: 'approved' }
  assert.equal(helper.driverRequirements(input, '2026-11-26').length, 0)
  assert.equal(helper.driverRequirements(input, '2026-11-27').length, 3)
})
