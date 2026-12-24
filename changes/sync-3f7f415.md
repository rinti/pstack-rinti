Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.75.

For contributors: the CI secret scan now reads UTF-16 and UTF-32 text that has no byte order mark. gitleaks finds nothing in such text, and before, a key in it passed the check. gitleaks now also scans decoded copies of each added or changed file that holds a NUL byte. That second scan reads whole files, so an edit to such a file also reports a secret that was already in it.

This release merges pstack-claude through `6c45794`, one commit after his release 1.0.2. He has not released it yet.

- `6c45794` Scan UTF-16 files without a byte order mark for secrets (#795), taken whole. It changes `.github/workflows/gitleaks.yml` and `tests/ci-secret-scan-step.test.mjs`.

The merge had no conflicts, and nothing was dropped. His pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin moves from `b4dd223` to `3f7f415`, still v0.15.51. The range has 2 commits, and neither touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `f33398d` adds 38 hosted MCP plugins under `third_party/`, listed in upstream's marketplace manifest and root `README.md`, and `3f7f415` merges it. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 3f7f415`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `3f7f415`.
