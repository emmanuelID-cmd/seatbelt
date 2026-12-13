# Phase 6 — Combined verification and release handoff

Status: In Progress — implementation integrated; local checks pass; Reviewer approved; broader runtime and provider acceptance pending.

Complete: Run lint, TypeScript, production build, and local Supabase schema lint.
Complete: Run the required two SECURITY rounds for the identity verification surfaces and fix the Round 1 session-creation rate-limit finding.
Complete: Complete the required read-only REVIEWER line scan, resolve in-scope findings, and produce an exact changed-line report.
Complete: Run lint, TypeScript, production build, local schema lint, synthetic local account API checks, and main-tab back-arrow checks.
Planned: Run broader runtime lifecycle/authorization and responsive user-role checks. Clean migration-chain validation is blocked until the legacy `public.profiles` baseline expected by the first saved migration is recovered; the temporary clean stack stopped before applying that migration.
Planned: Present the local preview and record provider/legal prerequisites. BUDDY remains conditional on a later explicit request; commit/push requires separate approval.
