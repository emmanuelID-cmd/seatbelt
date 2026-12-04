<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project skills

When adding or changing routes or session-mode navigation, read the project-local
[Universal Navigation skill](.agents/skills/universal-navigation/SKILL.md).

## Pre-push documentation review

Before every authorized push, review the outgoing changes against the project
`AGENTS.md`, `README.md`, the current approved PRD version, the designated project
handoff (`PROJECT-HANDOFF.md`), `check-list.md`, every file under
`docs/guidance/` and `docs/roles/`, and any other project documents affected by
the changes. Update each document that needs a correction or addition, and add
any missing documentation required by the approved scope. Review unaffected
files for accuracy.

`PROJECT-HANDOFF.md` is this solo project's designated handoff. The existing
`TEAM-REFERENCE.md` is frozen history from the earlier collaboration build; do
not append to it or use it as the handoff.

Before pushing, inspect the final outgoing diff and confirm the required
documentation updates are included. If a required file or update was missed,
complete the documentation and repeat the review before pushing. Follow the
existing authorization rules for staging, committing, and pushing.
