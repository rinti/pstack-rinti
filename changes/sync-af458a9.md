Users get these changes from pstack-claude. All but the last are for sessions that run in Grok Build or OpenCode 2:

- On Grok Build, `automate-me`, `recall`, `reflect`, and `show-me-your-work` read Grok's own session history instead of Claude Code's transcript folder. The [Grok mapping](../plugins/pstack/skills/poteto-mode/references/grok.md#session-history) says where the history is and how to find the active session through `GROK_SESSION_ID`. If that ID is unset, the agent does not guess which session is current.
- On Grok Build, `automate-me` and `reflect` write skills to `.grok/skills/` for a project or `${GROK_HOME:-~/.grok}/skills/` for personal use. `reflect` shows the destination for approval before it writes there.
- On Grok Build, `automate-me`, `recall`, `reflect`, `show-me-your-work`, and `why` point to the mapping when you invoke them directly.
- On OpenCode 2, `automate-me` mines OpenCode's own history and writes to OpenCode's skill folders. `show-me-your-work` audits an export of the active session only. The [OpenCode mapping](../plugins/pstack/skills/poteto-mode/references/opencode-tools.md#opencode-history) has the steps.
- On both, `show-me-your-work` stops the audit and says so when it cannot read the active session. The independent review still runs, from the log alone.
- `poteto-mode` calls the Claude desktop app's plan tool the `ccd_turn` server's `update_plan` tool, not `mcp__ccd_turn__update_plan`. What it tells the agent to do is unchanged.

For contributors: `tests/mapping-coverage.test.mjs` no longer has exceptions for `mcp__`, so it fails if a skill names an `mcp__` tool and a runtime's mapping has no row for it. The Pi copy that the tests install uses `minimatch` 11.0.25, which fixes GHSA-p9q2-3w37-w9wr. No shipped file uses that copy. The statechart tests no longer fail when they read the fake Java's process ID before it is written.

This release merges pstack-claude through `eeeed4a`, his release 1.0.4:

- `90e3ed6` Override minimatch to 11.0.25 in the Pi test copy for GHSA-p9q2-3w37-w9wr (#805), taken whole.
- `5358d7e` ci: bump hashgraph-online/ai-plugin-scanner-action from 1.2.827 to 1.2.829 (#804), taken whole.
- `e47971e` Name the desktop app's plan tool without the MCP prefix (#801), by @nicolas-webdev, taken whole.
- `31b079c` Point Grok and OpenCode transcript skills at their own history (#799), by @nicolas-webdev, taken whole.
- `8e0a820` Write the fake Java's process ID atomically in the statechart tests (#806), taken whole.
- `eeeed4a` Release 1.0.4 (#807), taken in part. Its changes to the Grok `recall` note and the test for it are in. This fork keeps its own version numbers and changelog, so his are not.

The merge conflicted in the 13 files that hold a version number and in `CHANGES.md`. Each kept this fork's side. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin moves from `572c116` to `af458a9`, still v0.15.51. The range has 6 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `65b8e2b` adds 6 hosted MCP plugins under `third_party/`, updates 8 listings, and removes the trip-com plugin. `40b981e`, `82ddb4c`, and `b677a52` change the Gopuff plugin, and `21a2ea8` and `af458a9` are the merges. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack af458a9`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `af458a9`.
