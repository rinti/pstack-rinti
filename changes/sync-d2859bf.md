Users get these changes from pstack-claude:

- On Pi, two messages sent at once to an agent in an Orca tab or a herdr-core terminal arrive in the order they were sent. Before, the agent could read "do Y instead" before "do X". A message that fails does not hold up the next one, and it resumes the agent once the run has ended. When `hc` holds a message behind someone's unsent draft, the later messages wait too. A message to a herdr-core agent that you stop before it reads the message is reported as not delivered.
- On Pi, a program path or working directory that runs through a file is handled like a missing one. With such an `ORCA_CLI_COMMAND` and no Orca workspace, the agent runs as an RPC child instead of failing with `spawn ENOTDIR`. A herdr-core agent whose `hc` cannot start this way ends as failed instead of staying listed as running. In every other case the agent still fails, and the error names the path.
- On Pi, a `/loop` command typed while Pi is still preparing a prompt, before it reports the session as busy, applies to that prompt's run. Before, the run could re-arm a loop that `/loop stop` had just stopped, and a new loop could run ahead of the prompt. A `/loop <prompt>` typed on an idle session just after a `/loop stop` during `/tree` no longer ends after one iteration.
- `watch-pr` shows a workflow that failed to start, or one that waits for a maintainer's approval, while it waits to see whether a later run replaces a cancelled check. It also reports a workflow that failed to start when GitHub no longer lists its run, instead of ending with `invalid workflow runs for failed check suite`. It waits until that failure is two minutes old, so such a watch can take about three minutes to end.
- `worktree-audit.mjs` runs when `poteto-mode` is installed without the `reflect` skill. Before, it stopped with `ERR_MODULE_NOT_FOUND`. The generator now copies the shared helpers, `script-lib.mjs`, from `reflect` into `poteto-mode`.
- For contributors: Orca and Rex agents on Pi share one `TabChild`, and each harness's facts live in its adapter row. `tools/sync.mjs` states its six stop conditions once, and `tests/sync.test.mjs` is split into four files. Tests remove their temporary directories. The CI secret scan fails when `git log` fails, reads files that `.gitattributes` marks binary and files that a commit only renames, ignores a commit's own gitleaks config, and refuses a file name that ends in a backslash.

This release merges pstack-claude through `0175c68`: five changes he has not released since 1.0.1. All 5 commits were taken whole except where noted:

- `334176a` Keep each harness's facts in its adapter row, and correct two fork entries (#781).
- `86105c4` State each sync stop condition once, and split the sync tests (#782).
- `947fdbb` Share the Pi agent hosts' code, and close gaps in the secret scan (#783).
- `b18b90c` Keep agent messages in order, make /loop stop hold, and share script helpers (#784), taken except its edit to `changes/pi-loop-during-run-start.md`.
- `0175c68` Scan the whole of a renamed file for secrets (#785).

The merge conflicted in five files:

- `changes/pi-loop-during-run-start.md` stays deleted, because 0.1.70 already released it. His edit only removed a sentence about a gap that his new `/loop` fragment closes.
- `.github/workflows/ci.yml` takes his `download-tlc.sh` in place of the inline TLC download. This fork's `test -n "$sum"` line goes with it, because `sha256sum --check` already fails on an empty checksum.
- `poteto-mode/scripts/watch-pr/cloud-reader.test.ts` takes his side. This fork gave the watcher longer deadlines in 0.1.61, because the 2-second one expired on a loaded machine. He now sets no deadline and ends the failing scenarios after one query error, which fixes the same failure.
- `tests/installer.test.mjs` takes his test, which packs a copy of the repository, and keeps this fork's check that the notice links name the repository in `installer/package.json`.
- `tests/pi/runtime.test.mjs` takes his new `/loop` tests and keeps this fork's skip on a Pi older than 1.5.1. They pass on this fork's sync machine against Pi 1.8.0.

Nothing else was dropped. The merge takes his rewritten `tools/forks.json` reasons for `policy.ts`, `types.ts`, and `fakes.test-helper.ts`. His commits do not touch `tools/substitutions.json` or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin moves from `0e62c98` to `d2859bf`, still v0.15.51. The range has 4 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `dc978ac` updates the X Money guide and `5d66117` removes the lemlist third-party plugin, and `559923e` and `d2859bf` merge them. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack d2859bf`: 540 files unchanged, 65 forked and untouched, 38 excluded, 186 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `d2859bf`.
