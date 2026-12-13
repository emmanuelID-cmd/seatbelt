# Phase 3 — Retention and Generic Notifications

Status: In Progress — provider integration and acceptance testing pending

Checklist:

Complete: Add configurable post-review document deletion deadlines, a legal-hold override, and a 30-day backfill for legacy reviewed documents.
Complete: Keep incomplete upload drafts within the existing 72-hour deletion window.
Complete: Queue generic review notifications that omit document type, reason, expiry, attachments, and privileged links.
Complete: Add a server-only Resend delivery route with bounded retries that cannot block a review decision.
In-Progress: Add Resend credentials and verified sender domain to local and Vercel environments, then perform end-to-end delivery tests.
Complete: Apply the Phase 3 migration, verify its retention columns and notification table RLS, and run linked Supabase security advisors.
Planned: Obtain attorney/privacy review of the final document-retention period and provider disclosure before public release.
