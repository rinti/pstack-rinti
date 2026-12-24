Users get these changes from pstack-claude:

- On Pi, a message to an agent in an Orca or Rex tab no longer reaches it twice when the app answers late. `send_message` waits 10 seconds for the `orca` or `rex` command. Before, a message that the app had typed but not confirmed by then was sent again once the run had ended, so "push the tag" could be carried out twice. Now `send_message` returns an error that says the message may be in the agent's tab, and does not send it again. It does the same when Rex pastes a message and then fails to press Enter.
- On Pi, when you stop an agent while a message is on its way, the error says that the agent may not have read the message. Before, it said that the message was not delivered, even if the agent had already acted on it.
- On Pi, an agent whose working directory was deleted fails with an error that names the directory. Before, the `ENOENT` error named `node` or `git`.
- When `watch-pr` reports a workflow that failed to start and GitHub does not list its run, it says that a later run may have replaced it.
- For contributors: the CI secret scan refuses a file that starts with a UTF-16 byte order mark, because gitleaks finds nothing in UTF-16 text. A test checks that the scan step fails when gitleaks finds a leak. CI also runs the Pi startup, `/loop`, and slash command tests against the Pi release in `plugins/bun.lock`. `tests/mapping-coverage.test.mjs` requires each runtime's mapping to name its own Autopilot store.

This release merges pstack-claude through `8c88441`, his release 1.0.2. The rest of 1.0.2 shipped here in 0.1.70 to 0.1.74.

- `1cfcdd5` Fix findings from the review of changes since 1.0.1 (#793), taken whole except for its edits to changelog fragments that this fork had already released.
- `8c88441` Release 1.0.2 (#794). It holds only version numbers and his `CHANGES.md` entry, and this fork keeps its own, so nothing from it was taken.

The merge conflicted in the 13 files that hold a version number and in `CHANGES.md`. Each kept this fork's side. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin moves from `200f831` to `b4dd223`, still v0.15.51. The range has 4 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `40d0229` adds the freee plugin and `bd06da1` the SAP Concur plugin under `third_party/`, both listed in upstream's marketplace manifest and root `README.md`, and `ac52f05` and `b4dd223` merge them. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack b4dd223`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `b4dd223`.
