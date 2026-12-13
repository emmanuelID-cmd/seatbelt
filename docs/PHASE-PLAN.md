# Seatbelt Phase Plan

This document describes the whole Phase Plan in order. Each phase has its own
folder under [`docs/phase-plan/`](phase-plan/), with a phase file that
summarizes it and, where a phase has sub-phases, one file per sub-phase with
its own checklist. Phase numbers continue in sequence; sub-phases use letters
(for example 8A, 8B).

> **Superseded in part (2026-12-07):** the UI/UX build on `feature/ui-ux-build` changed Settings paths, merged Travel History into Ride history, replaced role-aware notification preferences with per-channel switches, moved sign-in to Landing with a Rider-first sign-up, and made Nearby precise for sharing Drivers. See `PROJECT-HANDOFF.md` (2026-12-07) and the decision log for the current state.

## Sequence

| Phase | Name | Status |
| --- | --- | --- |
| [Phase 1](phase-plan/Phase-1-Admin-Security-Baseline/Phase-1-Admin-Security-Baseline.md) | Admin Security Baseline and Authority | Complete |
| [Phase 2](phase-plan/Phase-2-Driver-Eligibility-Review-Portal/Phase-2-Driver-Eligibility-Review-Portal.md) | Private Driver-Eligibility Review Portal | In Progress: manual acceptance pending |
| [Phase 3](phase-plan/Phase-3-Retention-and-Notifications/Phase-3-Retention-and-Notifications.md) | Retention and Generic Notifications | In Progress: provider integration and acceptance pending |
| [Phase 4](phase-plan/Phase-4-Administrator-Analytics/Phase-4-Administrator-Analytics.md) | Administrator Analytics (sub-phase 4A) | In Progress: acceptance and data coverage pending |
| [Phase 5](phase-plan/Phase-5-Full-Product-Build/Phase-5-Full-Product-Build.md) | Full Product Build (sub-phases 5A–5D) | Implemented locally; unverified |
| [Phase 6](phase-plan/Phase-6-Verification-and-Release-Handoff/Phase-6-Verification-and-Release-Handoff.md) | Combined Verification and Release Handoff | In Progress |
| — | UI/UX build (`feature/ui-ux-build`, 2026-12-07 onward; not a numbered phase) | Pushed; see `PROJECT-HANDOFF.md` |
| [Phase 7](phase-plan/Phase-7-Admin-Accounts/Phase-7-Admin-Accounts.md) | Admin Accounts and Linked Access (sub-phases 7A–7D) | In Progress: built; deploy and live steps pending |
| [Phase 8](phase-plan/Phase-8-Full-App-Acceptance/Phase-8-Full-App-Acceptance.md) | Test Accounts and Full Application Acceptance (sub-phases 8A–8F) | Planned |

Phases 1–6 were moved into their files on 2026-12-13 with their wording
unchanged.

## Phase Commit Rule

No phase or sub-phase is committed until its planned steps and acceptance criteria are complete, reviewed, and explicitly approved. A Phase Commit supplements the repository commit convention with the required `Phase` section; it does not replace the required `What changed`, `Why`, `Boundaries`, and `Validation` sections. A phase is ready to commit when its steps are built and its acceptance criteria pass locally; checks that need the deployed site are post-deploy checks, recorded as pending and verified after the push.
