# CHANGES

This file is the release changelog, with one `## <version> - <title>` entry per release, newest first. A pull request adds a `changes/<slug>.md` fragment instead of editing it, and `bun tools/release.mjs fold` writes the fragments into the next entry. The Cursor-to-Claude rewrite rules live in [`tools/substitutions.json`](tools/substitutions.json), and the [sync boundary](CONTRIBUTING.md#the-sync-boundary) in `CONTRIBUTING.md` defines how a change to upstream's skill content is declared.

## 0.1.83 - merge pstack-claude 8f21b64 (1 unreleased change), upstream still at 6806285 (v0.15.51): SkillEvaluator coverage notes

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.82.

For contributors: the `SkillEvaluator (advisory)` job on a pull request now reports more of what its scan did not read. It names new dependency folders that the scan skips, such as `node_modules`, and links that the scanner did not follow to the end. It also reports when more incomplete places are left out of the scanner's report than before. Each message quotes the scanner's path, line, and reason, and says that the path is relative to its skill or the plugin. The job still never fails a pull request. [CONTRIBUTING.md](CONTRIBUTING.md) now says that SkillEvaluator leaves a skill's `evals`, `results`, and `versions` folders out of the security scan without a note, so read any file you add there yourself.

This release merges pstack-claude through `8f21b64`, four commits after his release 1.0.4. He has not released them yet, and 0.1.82 merged the first three.

- `8f21b64` Name more of what the SkillEvaluator scan did not read (#811), taken whole.

The merge had no conflicts. His commit does not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin stays at `6806285` (v0.15.51), the newest upstream commit. Measured with `bun tools/sync.mjs pstack 6806285 --dry-run`: 540 files unchanged, 65 forked and untouched, 38 excluded, 191 port-only, and nothing updated, merged, or conflicted. This run added no substitution rule and changed no `tools/forks.json` entry. This fork's own forks are untouched.

## 0.1.82 - merge pstack-claude e2d6fe8 (3 unreleased changes), upstream still at 6806285 (v0.15.51): pigo support

Users get one change from pstack-claude. pstack now supports [pigo](https://github.com/smallnest/pigo) 0.5.44 or later on macOS and Linux:

- `node installer/bin/open-pstack.mjs --only pigo`, run from a clone of this fork, sets it up. It links the skills into `~/.agents/skills/`, or into `$PIGO_SKILLS_DIR` when that is an absolute path. It also installs a pigo plugin at `$PIGO_HOME/plugins/pstack.mjs` and adds a `UserPromptSubmit` hook to `config.json` in the same folder, `~/.pigo` by default. A second run replaces only pstack's own hook.
- The installer sets pigo up only when you pick it by id or number, or answer `a` for all. Codex and OpenCode also read `~/.agents/skills/` and would load each skill twice. On Windows the installer refuses pigo, because pigo loads neither linked skills nor plugins there.
- The plugin adds the `skill`, `todo_write`, and `ask_user_question` tools. `ask_user_question` opens a dialog in an interactive session. In a headless run it returns an error, and the agent asks in its reply instead.
- The hook puts the poteto-mode instruction in each prompt. `session hook: off` in the model sheet or `PSTACK_SESSION_HOOK=off` turns it off. The hook does not load the sheet's role lines, so the agent reads those itself.
- The [pigo mapping](plugins/pstack/skills/poteto-mode/references/pigo-tools.md) translates Claude Code's tools, subagents, session history, and model settings. It also says what pigo lacks: project skill folders, a wake-up after the turn ends, and a way to ask questions in headless runs.

pstack-claude checked the links, plugin tools, and hook on pigo 0.5.44 for Linux against a loopback provider. Nobody has checked a playbook run on a real model. On other runtimes, ten skills gain one line or phrase that names pigo, and nothing else changes.

For contributors: the Pi copy that the tests install uses `ws` 8.23.4, which fixes GHSA-25qv-j4h4-x525, GHSA-8862-65x6-997w, GHSA-rx28-c24h-x234, and GHSA-w7p6-25gg-jppr. No shipped file uses that copy. A pull request that changes `plugins/pstack/` now gets an advisory scan by NVIDIA SkillEvaluator, which reports only the findings that the change adds and never fails the pull request. [CONTRIBUTING.md](CONTRIBUTING.md) says how to read them.

This release merges pstack-claude through `e2d6fe8`, three commits after his release 1.0.4. He has not released them yet.

- `acaf8f0` Override ws to 8.23.4 in the Pi test copy for four advisories (#809), taken whole.
- `7451384` Add pigo runtime support (#808), by @smallnest, taken whole except for the install command in `README.md`. His section runs `npx open-pstack`, which installs pstack-claude, so this fork's section runs the installer from a clone. `tests/installer.test.mjs` checks this fork's commands.
- `e2d6fe8` Report new SkillEvaluator findings on pull requests as advice (#810), taken whole.

The merge conflicted in two files. `README.md` keeps this fork's text about updating from a clone and adds pigo to its list of harnesses. `installer/package.json` keeps this fork's version number and takes his description, which adds Freehand and pigo. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin stays at `6806285` (v0.15.51), the newest upstream commit. Measured with `bun tools/sync.mjs pstack 6806285 --dry-run`: 540 files unchanged, 65 forked and untouched, 38 excluded, 191 port-only, and nothing updated, merged, or conflicted. This run added no substitution rule and changed no `tools/forks.json` entry. This fork's own forks are untouched.

## 0.1.81 - sync to upstream 6806285 (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.80.

This release merges nothing from pstack-claude. He has no commit after `eeeed4a`, his release 1.0.4, which 0.1.80 merged.

The upstream pin moves from `af458a9` to `6806285`, still v0.15.51. The range has 9 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `d6b119a` adds 20 hosted MCP plugins under `third_party/` and updates 10 listings. `f28f697`, `9a593b0`, `0cf0cdd`, `92fd864`, `bd4ae17`, and `caf73b7` add 10 more plugins. All 30 are listed in upstream's marketplace manifest and root `README.md`. `b1454d6` updates four listings, and `6806285` is the merge. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 6806285`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `6806285`.

## 0.1.80 - merge pstack-claude eeeed4a (1.0.4) and sync to upstream af458a9 (v0.15.51): Grok Build and OpenCode read their own session history

Users get these changes from pstack-claude. All but the last are for sessions that run in Grok Build or OpenCode 2:

- On Grok Build, `automate-me`, `recall`, `reflect`, and `show-me-your-work` read Grok's own session history instead of Claude Code's transcript folder. The [Grok mapping](plugins/pstack/skills/poteto-mode/references/grok.md#session-history) says where the history is and how to find the active session through `GROK_SESSION_ID`. If that ID is unset, the agent does not guess which session is current.
- On Grok Build, `automate-me` and `reflect` write skills to `.grok/skills/` for a project or `${GROK_HOME:-~/.grok}/skills/` for personal use. `reflect` shows the destination for approval before it writes there.
- On Grok Build, `automate-me`, `recall`, `reflect`, `show-me-your-work`, and `why` point to the mapping when you invoke them directly.
- On OpenCode 2, `automate-me` mines OpenCode's own history and writes to OpenCode's skill folders. `show-me-your-work` audits an export of the active session only. The [OpenCode mapping](plugins/pstack/skills/poteto-mode/references/opencode-tools.md#opencode-history) has the steps.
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

## 0.1.79 - sync to upstream 572c116 (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.78.

This release merges nothing from pstack-claude. He has no commit after `7a08148`, his release 1.0.3, which 0.1.77 merged.

The upstream pin moves from `515153c` to `572c116`, still v0.15.51. The range has 2 commits, and neither touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `11950a5` adds 23 hosted MCP plugins under `third_party/`, listed in upstream's marketplace manifest and root `README.md`, and `572c116` merges it. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 572c116`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `572c116`.

## 0.1.78 - sync to upstream 515153c (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.77.

This release merges nothing from pstack-claude. He has no commit after `7a08148`, his release 1.0.3, which 0.1.77 merged.

The upstream pin moves from `3f7f415` to `515153c`, still v0.15.51. The range has 5 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `21f6d6e` adds 79 hosted MCP plugins under `third_party/` and `c849c7f` adds 4 more, all 83 listed in upstream's marketplace manifest and root `README.md`. `c849c7f` and `4d97835` also update the Engine plugin's logo, and `5c659cc` and `515153c` are the merges. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 515153c`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `515153c`.

## 0.1.77 - merge pstack-claude 7a08148 (1.0.3), upstream still at 3f7f415 (v0.15.51): specific models for Antigravity subagents

Users get these changes from pstack-claude. They are for sessions that run in Antigravity (`agy`):

- `~/.gemini/config/pstack-models.md` can name a specific model for a role, such as `bug-fix: Gemini Neon (High)`. Before, the session hook accepted only `inherit`, `flash_lite`, `flash`, `pro`, and the pstack aliases `inherit-parent` and `auto`, and ignored any other line. It now also accepts display names that start with `Gemini`, `Claude`, or `GPT-`, and `Orchestrator (...)`. A name longer than 64 characters, or with an unknown word in the parentheses, is still ignored, and the hook names that role.
- The agent passes a saved model only when the session's `invoke_subagent` tool lists it. If the tool does not list it, the subagent runs on the parent session's model and the agent tells you.
- `arena` and `interrogate` use the models in a saved panel line. When all of them come from one family, such as Gemini, the agent reports that the panel had no cross-family diversity.
- `/setup-pstack` checks each model name against the list in the session. The hook does not forward names from other families, so `/setup-pstack` tells you to put those in `AGENTS.md` or `GEMINI.md`.

On Claude Code, the `agy:<model>` seats that this fork adds to `arena` and `interrogate` work as before. They run through the Antigravity CLI and do not use this hook.

This release merges pstack-claude through `7a08148`, his release 1.0.3. That release also holds `6c45794`, which shipped here in 0.1.76.

- `d00cc89` Allow specific Antigravity invoke_subagent model names in pstack-models.md (#797), taken whole. @thanthanhan93 reported the need for it in his issue #796.
- `7a08148` Release 1.0.3 (#798). It holds only version numbers and his `CHANGES.md` entry, and this fork keeps its own, so nothing from it was taken.

The merge conflicted in the 13 files that hold a version number and in `CHANGES.md`. Each kept this fork's side. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin stays at `3f7f415` (v0.15.51), the newest upstream commit. Measured with `bun tools/sync.mjs pstack 3f7f415 --dry-run`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. This run added no substitution rule and changed no `tools/forks.json` entry. This fork's own forks are untouched.

## 0.1.76 - merge pstack-claude 6c45794 (1 unreleased change) and sync to upstream 3f7f415 (v0.15.51): CI secret scan reads UTF-16 without a byte order mark

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.75.

For contributors: the CI secret scan now reads UTF-16 and UTF-32 text that has no byte order mark. gitleaks finds nothing in such text, and before, a key in it passed the check. gitleaks now also scans decoded copies of each added or changed file that holds a NUL byte. That second scan reads whole files, so an edit to such a file also reports a secret that was already in it.

This release merges pstack-claude through `6c45794`, one commit after his release 1.0.2. He has not released it yet.

- `6c45794` Scan UTF-16 files without a byte order mark for secrets (#795), taken whole. It changes `.github/workflows/gitleaks.yml` and `tests/ci-secret-scan-step.test.mjs`.

The merge had no conflicts, and nothing was dropped. His pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin moves from `b4dd223` to `3f7f415`, still v0.15.51. The range has 2 commits, and neither touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `f33398d` adds 38 hosted MCP plugins under `third_party/`, listed in upstream's marketplace manifest and root `README.md`, and `3f7f415` merges it. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 3f7f415`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `3f7f415`.

## 0.1.75 - merge pstack-claude 8c88441 (1.0.2) and sync to upstream b4dd223 (v0.15.51): no repeated messages to Pi agents in Orca and Rex tabs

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

## 0.1.74 - merge pstack-claude bc412c4 (4 unreleased changes) and sync to upstream 200f831 (v0.15.51): DeepSeek Harness mapping for 0.3.0-rc.4

Users get these changes from pstack-claude. All but the last are for sessions that run in DeepSeek Harness (DSH):

- The [DSH mapping](plugins/pstack/skills/poteto-mode/references/dsh-tools.md) matches the subagent tools of DSH 0.3.0-rc.4. A child starts in the caller's workspace and the tools take no `cwd`, so each worker gets the absolute path of its worktree in its brief. `subagent` and `subagent_fork` return a child name that `send_message` accepts. `wait_agent` is mapped, and `interrupt_agent` is listed as optional, because some DSH deployments leave it out.
- The mapping lists the skill folders DSH reads, in load order. `reflect` writes an edited copy to the repository's `.agents/skills/` or to `${DSH_HOME:-~/.dsh}/skills/`, and never through the installer's link in `~/.agents/skills/`.
- An SDK session that is not a delegated subagent counts as able to wake itself while a Host runs, when it has the schedule tools and you ask for a schedule. Every other DSH session still counts as unable, so it starts no unattended work.
- The 18 skills with DSH notes point to the mapping when you invoke them directly, and say how to find it from a project-local copy. The mapping was read against the 0.3.0-rc.4 docs and source, and was not run in a live DSH session.
- For contributors: `tests/session-hook-commands.mjs` holds how each of the seven runtimes with a command hook starts it, and the text the hook should inject. The three session hook suites read it instead of each keeping a copy. A new runtime with a command hook needs an entry there.

This release merges pstack-claude through `bc412c4`, four changes he has not released since 1.0.1, all taken whole:

- `956c1b2` Correct the DeepSeek Harness tool mapping and skill guidance (#769), by @maruthiprithivi.
- `ee54422` ci: bump hashgraph-online/ai-plugin-scanner-action from 1.2.823 to 1.2.827 (#790).
- `fdb8fef` ci: bump github/codeql-action/upload-sarif from 4.39.5 to 4.39.7 (#791).
- `bc412c4` Put how each runtime starts its session hook in one test module (#792).

The merge had no conflicts, and nothing was dropped. His unreleased fragment was folded into this entry and condensed into the list above. The DSH pointer sits beside this fork's changes in `arena`, `interrogate`, and `setup-pstack`, which are unchanged. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

This fork gives three more of his port's tests a 30-second limit instead of 5: `tests/generate-checkout.test.mjs` "an autocrlf checkout keeps generator inputs current and binary assets intact", `tests/shipping-git.test.mjs` "explicit pre-rewrite lease refuses concurrent work even after a background fetch", and `tests/sync-cli.test.mjs` "--check-rules fails on a rule that matches nothing at the pin, and passes once it is gone". On this fork's sync machine each takes 1 to 3 seconds alone and passed 5 under load, which would block the push. What the tests check is unchanged.

The upstream pin moves from `48669ee` to `200f831`, still v0.15.51. The range has 2 commits, and neither touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `5724227` adds 46 hosted MCP plugins under `third_party/` and lists them in upstream's marketplace manifest and root `README.md`, and `200f831` merges it. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 200f831`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `200f831`.

## 0.1.73 - merge pstack-claude 3e3a9cb (1 unreleased change) and sync to upstream 48669ee (v0.15.51): Autopilot store outside ~/.claude, read-only Antigravity reviewers

Users get these changes from pstack-claude:

- Outside Claude Code, Codex, and GitHub Copilot, Autopilot-full no longer keeps its program store in `~/.claude/orchestrate/<slug>/`. On Pi, Muse, MiniMax Code, Antigravity, OMP, Kimi Code CLI, Grok Build, DeepSeek Harness, OpenCode 2, Vibe, and Freehand, the store is now `pstack/orchestrate/<slug>/` under the repository's Git common directory, as on Codex, so linked worktrees share it. If a program is running on one of these 11, move its folder there before you update.
- On Antigravity, both `thermos` reviewers and every `readonly: true` subagent always run on the built-in `research`, which has no file-writing tool. Before, a reviewer that needed `gh`, the shell, or an MCP tool ran on `self`, which can write files, and was only asked not to. Antigravity describes `research` as having no network access, so the parent session reads pull request discussion with `gh` after the reviewers report.
- The README, the reference, and the Antigravity mapping no longer say that plugin agents cost 4x the Gemini quota, because [Google reverted that rate on 2026-11-30](https://github.com/google-antigravity/antigravity-cli/issues/1890#issuecomment-7270213103). The install still leaves out `agents/`: those files name no `tools`, and Antigravity gives such an agent no shell and no file-writing tool.
- For contributors: `tests/mapping-coverage.test.mjs` reads each path below `.claude/` or `CLAUDE_CONFIG_DIR` that the skills name. A new path fails until every mapping has a row for it, or an exception gives the reason.

This release merges pstack-claude through `3e3a9cb`, one change he has not released since 1.0.1, taken whole:

- `3e3a9cb` Give every runtime its own Autopilot store and keep Antigravity reviewers read-only (#789).

The merge had no conflicts, and nothing was dropped. His two unreleased fragments were folded into this entry and condensed into the list above. The Antigravity change covers sessions that run in Antigravity. This fork's `agy:<model>` panel seats, which Claude Code starts through `arena`'s `scripts/agy-seat.sh`, are unchanged. His commit does not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin moves from `d2859bf` to `48669ee`, still v0.15.51. The range has 2 commits, and neither touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `92c1917` removes the duplicate Wonder third-party plugin, and `48669ee` merges it. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 48669ee`: 540 files unchanged, 65 forked and untouched, 38 excluded, 187 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `48669ee`.

## 0.1.72 - agy:<model> panel seats run through the Antigravity CLI

On Claude Code, an `agy:<model>` entry in the `arena runners`, `arena cross-judge pool`, or `interrogate reviewers` line runs that seat through the Antigravity CLI, beside the `codex:<model>` entries, as in `arena runners: opus, fable, codex:gpt-6.3-astra, agy:neon`. The [arena](plugins/pstack/skills/arena/SKILL.md#antigravity-seats) skill launches it with its new `scripts/agy-seat.sh`, which finds the model from a short name such as `neon`, denies writes and shell commands to a seat that only reads, and fails when `agy` exits 0 without a reply. A runner's shell commands are not sandboxed. `setup-pstack` offers and checks these entries.

## 0.1.71 - merge pstack-claude 0175c68 (5 unreleased changes) and sync to upstream d2859bf (v0.15.51): ordered messages to Pi agents, /loop stop holds, watch-pr shows failed starts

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

Nothing else was dropped. His five other unreleased fragments were folded into this entry and condensed into the list above. The merge takes his rewritten `tools/forks.json` reasons for `policy.ts`, `types.ts`, and `fakes.test-helper.ts`. His commits do not touch `tools/substitutions.json` or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

This fork gives two of his port's tests a 30-second limit instead of 5: `tests/worktree-audit.test.mjs` "audits every worktree of a fixture repo end to end" and `tests/log.test.mjs` "40 concurrent writers with 400 KB rows leave every row intact". On this fork's sync machine each takes 3 to 4 seconds alone and passed 5 under load, which would block the push. The audit test takes as long on 0.1.70, so the merge did not slow it down. What the tests check is unchanged.

The upstream pin moves from `0e62c98` to `d2859bf`, still v0.15.51. The range has 4 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `dc978ac` updates the X Money guide and `5d66117` removes the lemlist third-party plugin, and `559923e` and `d2859bf` merge them. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack d2859bf`: 540 files unchanged, 65 forked and untouched, 38 excluded, 186 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `d2859bf`.

## 0.1.70 - merge pstack-claude 1fab7c9 (1.0.1 and 2 unreleased changes) and sync to upstream 0e62c98 (v0.15.51): Claude 5.6 on Pi, /loop fixes on Pi, three statechart fixes

Users get these changes from pstack-claude:

- On Pi, the `opus` and `sonnet` family names run Claude Opus 5.6 and Sonnet 5.6 (`anthropic/claude-opus-5-6` and `anthropic/claude-sonnet-5-6`) when the session's model registry lists them, and stay on 5.5 otherwise. This covers sessions on the `anthropic` provider and on any provider that has no table of its own. Pi 1.11.0 is the first release whose built-in catalog has the 5.6 models, and Pi 1.8.0 to 1.10.0 get them from `pi update --models`. To stay on 5.5, add `pi models: opus=anthropic/claude-opus-5-5, sonnet=anthropic/claude-sonnet-5-5` to the override sheet. That line applies whatever the session's provider.
- On Pi, a `/loop` command typed while a run is starting applies to that run. Before, the run could replace a new loop with its own wakeup, or re-arm a loop that `/loop stop` had just stopped. One case changes for the stricter: if another run starts before a compaction or tree navigation has fully ended, that run's wakeups are refused until it settles, and Pi tells you so.
- `statechart` fixes three bugs. A TLA+ run that still cannot find TLC or Java after `mise install` fails with `Cannot find TLC after mise install` and mise's own error, instead of running TLC from a relative `tla2tools.jar`. The Lean lemma chart and report no longer cut a doc string's first sentence at `e.g.`, `i.e.`, `cf.`, `resp.`, `viz.`, `vs.`, or `w.r.t.`. In the Lean proof chart, a box lists a hypothesis that a tactic such as `simp at h` rebinds to a new type inside it.
- `watch-pr` answers malformed GitHub data differently in two cases. When a startup-failed suite and the workflow runs answer are both malformed, the error names the runs. When the whole runs answer is `null` while a suite is still running, it reports a query failure and retries.
- For contributors: `tools/generate.mjs` is split into `markdown.mjs`, `models.mjs`, `hook-schema.mjs`, and `plugin-layout.mjs`. The port's own `watch-pr` rules move out of the forked `policy.ts` and `github.ts` into `cancel-confirm.ts`, `snapshot-guards.ts`, and `check-suites.ts`, with no change in behavior. The secret scan no longer cancels the scan of an earlier push to main, and it scans merge commits against their first parent.

This release merges pstack-claude through `1fab7c9`: his release 1.0.1 and two changes he has not released yet. All 6 commits were taken whole except where noted:

- `ef14a97` Fix three statechart bugs from #767 (#768).
- `da31d40` feat(pi): run opus and sonnet on Claude 5.6 when Pi's catalog lists them (#771).
- `ec1c410` refactor(watch-pr): move the port's rules out of the policy.ts and github.ts forks (#770).
- `fb2adaf` Release 1.0.1 (#772), taken except its version numbers and its `CHANGES.md` heading.
- `ca2100d` Land five reviewed clean-ups to the tools, tests, models, watch-pr and Pi hosts (#778).
- `1fab7c9` Split the generator, fix /loop during a run start, and scan every push for secrets (#780).

The merge conflicted in `VERSION`, the version line of 12 manifests, `CHANGES.md`, and one `tools/forks.json` reason. This fork's side stood for the versions and `CHANGES.md`, so this entry stands in for his `## 1.0.1` heading. The `github.test.ts` reason in `tools/forks.json` keeps this fork's clause about a deleted fork's head repository and takes his new pointer to the `*.port.test.ts` files. The merge also takes his new `tools/forks.json` entry for the statechart `proof-chart.ts` and his rewritten reasons for `github.ts`, `policy.ts`, `policy.test.ts`, `lean/ir.ts`, and `statechart/scripts/run.ts`. This fork's optional timeout on `projectRoot` in `pi/config.ts`, and the test that uses it, stand beside his changes to both files. He deleted the root `lean/` model of `watch-pr` polling, which nothing built or read, and moved five of its cases into a test. Nothing else was dropped. His unreleased `/loop` fragment, `changes/pi-loop-during-run-start.md`, was folded into this entry and condensed into the list above. His commits do not touch `tools/substitutions.json` or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

This fork skips his three new `/loop` tests in `tests/pi/runtime.test.mjs` when the installed Pi is older than 1.5.1, the oldest release the port supports. Two of them fail on this fork's sync machine, whose Pi is 1.0.0, and all three pass there on Pi 1.8.0. `tests/pi/slash.test.mjs` already skips the same way, and CI still runs them on Pi 1.5.1.

The upstream pin moves from `6ddd435` to `0e62c98`, still v0.15.51. The range has 18 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. They add the Tally, Luma, and Walmart third-party plugins and 33 hosted MCP plugins, update the X and X Money guides, and update upstream's marketplace manifest and root `README.md`. No component of this port carries any of those files. Measured with `bun tools/sync.mjs pstack 0e62c98`: 540 files unchanged, 65 forked and untouched, 38 excluded, 180 port-only, and nothing updated, merged, or conflicted. The forked count rises from 64 to 65 with his `proof-chart.ts` fork. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `0e62c98`.

## 0.1.69 - merge pstack-claude e7a3384 (1.0.0) and sync to upstream 6ddd435 (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.68.

This release covers the merge of pstack-claude through `e7a3384` in `0b5ae1c`: his release 1.0.0 and the commit it releases. That merge made no release of its own, because its tree equals 0.1.68's. Both commits were taken in part:

- `df07b8d` Add the changelog fragment for 1.0.0 (#765). It adds `changes/version-1-0-0.md`, which his release commit folds.
- `e7a3384` Release 1.0.0 (#766). It folds that fragment into a `## 1.0.0 - Version 1.0.0` entry, sets `VERSION` to 1.0.0, and stamps the 12 manifests. He changed no skill, agent, or installer behavior since 0.9.188.

The merge kept this fork's `VERSION`, manifest version lines, and `CHANGES.md`, because this fork numbers its own `0.1.x` line, and so dropped his `## 1.0.0` heading. His fragment was already folded and deleted by his release commit, so nothing of his was left to fold. His commits do not touch `tools/substitutions.json`, `tools/upstream.json`, `tools/forks.json`, or any skill file. Nothing else was dropped.

The upstream pin moves from `21fd23b` to `6ddd435`, still v0.15.51. The range has 8 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `d86602d` adds the BigCommerce third-party plugin, `7ccfc83` adds the Y Combinator one, and `8de4b73` adds 21 hosted MCP plugins. `f0d3ff8` renames the `wonder` plugin's slug to `wonder-film`. All four update upstream's marketplace manifest and root `README.md`, and `afb86ec`, `8519d08`, `da0a196`, and `6ddd435` merge them. No component of this port carries upstream's third-party plugins, its marketplace manifest, or its root `README.md`. Measured with `bun tools/sync.mjs pstack 6ddd435`: 541 files unchanged, 64 forked and untouched, 38 excluded, 167 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `6ddd435`.

## 0.1.68 - merge pstack-claude 50e2604 and sync to upstream 21fd23b (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.67.

This release merges pstack-claude through `50e2604`. His two new commits are not yet in a release of his, so no `0.9.x` number is merged. Both were taken whole, and together they change no file:

- `a10006b` Add a code review eval set built from past PRs (#762). It added `.claude/code-review/eval/` with 16 past PRs for `/code-review`.
- `50e2604` Remove the code review eval set from the repo (#764). It deletes the same folder, because only he runs it, so he keeps it as a local, untracked folder.

The merge had no conflict and its tree equals this fork's tree before it. His commits do not touch `tools/substitutions.json`, `tools/upstream.json`, `tools/forks.json`, `CHANGES.md`, `VERSION`, or any skill file, and add no `changes/` fragment. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `517abfc`, so this fork's pin stood through the merge. Nothing was dropped.

The upstream pin moves from `517abfc` to `21fd23b`, still v0.15.51. The range has 4 commits, and none touches `pstack/`, `cursor-team-kit/`, `thermos/`, or `harness/`. `f4593ea` adds the Expedia third-party plugin and `0a36d2b` adds the Opendoor one, and both list their plugin in upstream's marketplace manifest and root `README.md`. `52d0bb0` and `21fd23b` merge them. No component of this port carries upstream's third-party plugins, its marketplace manifest, or its root `README.md`. Measured with `bun tools/sync.mjs pstack 21fd23b`: 541 files unchanged, 64 forked and untouched, 38 excluded, 167 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `21fd23b`.

## 0.1.67 - merge pstack-claude 0a79310 and sync to upstream 517abfc (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.66.

This release merges pstack-claude through `0a79310`. His two new commits are not yet in a release of his, so no `0.9.x` number is merged. Both were taken whole:

- `846069d` Override semver to 7.8.6 in the test copy of Pi (#761). It adds a `semver` override beside the `minimatch` one in `plugins/package.json` and regenerates `plugins/bun.lock`, because OSV reports GHSA-rfgr-cjwv-66j6 against `semver` 7.8.5, which every Pi release through 1.10.0 pins. Only the copy of Pi that the tests load uses this lockfile. Users never install it.
- `0a79310` Bumps `hashgraph-online/ai-plugin-scanner-action` from 1.2.821 to 1.2.823 in `.github/workflows/hol-plugin-scanner.yml` (#760).

The merge had no conflict. His commits do not touch `tools/substitutions.json`, `tools/upstream.json`, `tools/forks.json`, `CHANGES.md`, `VERSION`, or any skill file, and add no `changes/` fragment. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `ff7fef5`, so this fork's pin stood through the merge. Nothing was dropped.

The upstream pin moves from `ff7fef5` to `517abfc`, still v0.15.51. The range has 39 commits, and none touches `pstack/`, `cursor-team-kit/`, or `thermos/`. The 18 that are not merges add or update third-party plugins: they add 19 hosted MCP plugins (`dd928d0`, `7b6a95a`, `4eda664`), the Mailchimp, Microsoft OneNote, LeadConnector, Productboard, Spiking, Everyn, 3GPP Scout, Shiftbrook, Memoring, Moneycoach, and Blotato plugins, update the Scalable Capital metadata, the PaidSync.ai description, and the Tolstoy description and logo, and add a Zendesk Bridge enrollment note. They also list the new plugins in upstream's marketplace manifest and root `README.md`. No component of this port carries upstream's third-party plugins, its marketplace manifest, or its root `README.md`. Measured with `bun tools/sync.mjs pstack 517abfc`: 541 files unchanged, 64 forked and untouched, 38 excluded, 167 port-only, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `517abfc`.

## 0.1.66 - merge pstack-claude 843f044 (0.9.187, 0.9.188) and sync to upstream ff7fef5 (v0.15.51): Orca seats for Claude Code panels, OpenCode routing survives denied skills

Users get these changes from pstack-claude:

- On Claude Code in [Orca](https://github.com/stablyai/orca), an `orca seats:` line in the sheet adds panel members from other harnesses. Each comma-separated seat, such as `codex` or `antigravity`, is an Orca agent ID with an optional model ID and effort. In an Orca terminal or chat panel, the SessionStart hook names the active sheet for every role, says when the session is `claude -p`, and points to the new [Orca seats reference](plugins/pstack/skills/poteto-mode/references/orca-seats.md). Through Orca's own `orchestration` skill, `arena` and `interrogate` start one Orca worker per seat in Phase B, beside their Claude subagents. Every other agent stays a Claude subagent, and outside Orca the line has no effect. `docs/reference.md` gains an "Orca seats on Claude Code" section. Orca seats sit beside this fork's `codex:<model>` seats, which still run through the Codex CLI and need no Orca.
- On OpenCode, routing stays on in root sessions when a policy denies another pstack skill or a user skill replaces one. Routing still requires `pstack-poteto-mode` from the same installation.
- For contributors: the TLA+ PiScheduler CI job runs everystate v0.4.12, checked against its sha256, instead of Java TLC, so it needs no JDK. `tools/check-tla.mjs` runs everystate with the same TLC arguments when `EVERYSTATE` is set, keeps Java TLC as the local fallback, prints which checker ran, and accepts everystate's liveness wording.

This release merges pstack-claude through `843f044`: his releases 0.9.187 and 0.9.188 and the three commits they release. All 5 commits were taken whole except where noted:

- `3d92ac4` Add Orca seats to Claude Code panels (#747).
- `8d24912` Release 0.9.187: Orca seats for Claude Code panels (#757), taken except its version numbers and its `CHANGES.md` heading.
- `2537b09` Run the TLA+ PiScheduler CI job on everystate instead of Java TLC (#758).
- `ddbb2d0` Keep OpenCode routing when another skill is denied (#756), by Oliver Mee.
- `843f044` Release 0.9.188 (#759), taken except its version numbers and its `CHANGES.md` heading.

His two releases folded their fragments before this merge, so `changes/` held only this sync's own fragment, and `bun tools/release.mjs fold` wrote it into this entry.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.187` and `0.9.188` headings. The merge conflicted only in the version line of the twelve manifests and `VERSION`, where this fork's side stood, and in the newest `CHANGES.md` heading, where this fork's side stood and his 0.9.187 and 0.9.188 sections were left out. Nothing was dropped. Of the other files his commits changed, `docs/reference.md` and `.github/workflows/ci.yml` differ from his tree only by lines this fork had before the merge, so no translation came in twice. His commits do not touch `tools/substitutions.json`, `tools/upstream.json`, `tools/forks.json`, any skill file on the fork list, `watch-pr/cloud-reader.test.ts`, or `tests/worktree-audit.test.mjs`, so the timeouts this fork gave those two tests in 0.1.61 and 0.1.60 stand. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `0a7e681`, and upstream changed no `pstack/` file between them, so this fork's pin stood through the merge.

This fork shortens the hung git call in one of his port's tests, `tests/pi/config.test.mjs` "a git call that times out is not cached". The test makes `git rev-parse` hang, and the call waited the full 10-second timeout that `projectRoot` in `pi/config.ts` gives git. With the lid closed on battery, this fork's sync machine stays awake only a few seconds between sleeps of about 16 minutes. So the 10-second wait spanned a sleep, the test ran 951 seconds against its 30-second limit, and the failure blocked the push. `projectRoot` now takes an optional timeout, still 10 seconds by default, and the test passes 1 second for the hung call, then reads the sheet with the default. The test still fails when a timed-out call is cached, because the next read then finds the agent sheet. It also fails when git gets no timeout at all, because the call then hangs past the 30-second limit.

The upstream pin moves from `0a7e681` to `ff7fef5`, still v0.15.51. The range has 4 commits, and none touches `pstack/`. `070aab9` points the Salesforce (Custom) README at the v2 dashboard's Configure variables menu, and `070afb5` adds the Nubank third-party plugin. `d8673a0` and `ff7fef5` merge them. No component of this port carries upstream's third-party plugins, its marketplace manifest, or its root `README.md`. Measured with `bun tools/sync.mjs pstack ff7fef5`: 541 files unchanged, 64 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched, and the forked file count stays at 64. The port-only count moves from 166 to 167 files, from his new `poteto-mode/references/orca-seats.md`. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `ff7fef5`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.65, because the tool's anonymous clone of `cursor/plugins` failed with a connection reset.

## 0.1.65 - merge pstack-claude 98f4ce5 (0.9.186) and sync to upstream 0a7e681 (v0.15.51): OMP refuses a poteto-agent dispatch with no model, Rex and Orca tabs wait for Pi to settle, Lean case tags named after Object.prototype members

Users get these changes from pstack-claude:

- On OMP, a `poteto-agent` task item with no `model` is refused when the model sheet saves concrete role models and omp would accept a per-call model for that agent: `task.perCallModel` is on for the operator and the session, and `task.agentModelOverrides` has no entry for it. Before, such an item ran the child on the parent's model without a warning, so the sheet's per-role models never applied. The refusal repeats the sheet's role lines, so the agent can retry with the right selector. The guard passes when a role line is `inherit-parent` or `auto`, and when it cannot read either omp setting. `omp-tools.md` says how a `poteto-agent` item gets its model when per-call models are on.
- On Pi, a Rex or Orca agent tab now closes only after the child's Pi has settled the run. Before, the parent decided a run had ended from the transcript alone, so a tab could close while an extension still held the run in `agent_before_settle`, and the follow-up that extension queued never reached the parent. Each tab launch now gets a run id, the child's pstack extension records it on `agent_settled`, and the parent waits for that record after the latest turn. When the child cannot write the record, its Pi exits, so the parent reports a failed run. The orca host section of `docs/reference.md` states the new end-of-run rule, and the rex host follows it.
- In `statechart`, the Lean proof chart and report pass a case tag named after a JavaScript `Object.prototype` member, such as a constructor called `toString` or `valueOf`, through unchanged. Before, `humanCaseTag` looked the tag up in a plain object, found the inherited function, and printed its source in edge labels, folded-case lines, and goal headings. A `lean-toolchain` pinned to `leanprover/lean4:valueOf` is now refused as unsupported. Before, it passed the support check and, without `LEAN_SYSROOT` or a Lean on `PATH`, failed with `Cannot read properties of undefined`.
- The plugin icon, the README overview diagram, and a new README header banner use the midnight-navy, electric-blue, cyan, and warm-amber style of `agent-formal-verify`. The banner lists the supported harnesses. A 1280x640 social banner is added for GitHub's social preview. Every PNG carries only `IHDR`, `IDAT`, and `IEND` chunks, and the shipped 512x512 icons stay under the 200 KB directory-scan ceiling.
- The README's OpenCode 2 section now leads with the native Git package (`opencode plugin add 'github:rinti/pstack-rinti#main'`) and moves the clone-and-path recipe to a closing "For local development" paragraph.

This release merges pstack-claude through `98f4ce5`: his release 0.9.186 and the seven commits around it. All 8 commits were taken whole except where noted:

- `9f99464` Wait for Pi to settle before closing Rex and Orca tabs (#750), by baoxiaohanly-cmd.
- `3b19b39` Look up Lean case tags and toolchains with Object.hasOwn (#749), by Hikmetullah Çevik. It adds the `tools/forks.json` entries for `statechart/scripts/lean/ir.ts` and `statechart/scripts/lean/toolchain.ts`.
- `2ae678c` Match README artwork, icon, and social banner to agent-formal-verify (#751).
- `2821317` Add slim README header banner with expanded harness list (#752).
- `6ebb13a` Remove subtitle from slim README header banner (#753).
- `726be70` Refuse a poteto-agent dispatch with no model on OMP when the sheet saves concrete models (#697), by Julián Heredia.
- `0f34ae9` Release 0.9.186: OMP model guard, Pi tab settling, Lean statechart fixes, and new artwork (#754), taken except its version numbers and its `CHANGES.md` heading.
- `98f4ce5` Lead OpenCode 2 install steps with the Git package (#755), by Oliver Mee, taken with this fork's `rinti/pstack-rinti` paths.

His release folded all five of his fragments before this merge, and it deleted `changes/lean-abort-process-group.md`, which this fork had already folded into 0.1.64. So `changes/` held only this sync's own fragment. `bun tools/release.mjs fold` raised `VERSION` to 0.1.65 and wrote that fragment into this entry.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.186` heading. The merge conflicted in the version line of the twelve manifests and `VERSION`, where this fork's side stood, in the newest `CHANGES.md` heading, where this fork's side stood and his 0.9.186 section was left out, and in two places in `README.md`. At the top, his commits put the header banner next to his Buy Me A Coffee and Awesome Claude Code badges. The banner came in. The two badges stay out, as they have since this fork removed the Buy Me A Coffee links in `cac4e04` and left the Awesome Claude Code badge out in `95f9ec5`. In the OpenCode 2 section, his new order came in, and his "For local development" paragraph names `pstack-rinti` in its Windows path instead of `pstack-claude`. Nothing else was dropped. Of the other files his commits changed, `docs/reference.md` and `tools/forks.json` differ from his tree only by lines this fork had before the merge, so no translation came in twice. His commits do not touch `tools/substitutions.json`, `tools/upstream.json`, any file on this fork's own fork list, `watch-pr/cloud-reader.test.ts`, or `tests/worktree-audit.test.mjs`, so the timeouts this fork gave those two tests in 0.1.61 and 0.1.60 stand. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `8b41f68`, and upstream changed no `pstack/` file between them, so this fork's pin stood through the merge.

This release replaces the 0.1.65 that blocked runs built on 2026-12-12 and 2026-12-13 and never pushed. The later of them merged through `6ebb13a` and synced to `67f6abc`, and this run reuses its README banner resolution and entry text.

The upstream pin moves from `8b41f68` to `0a7e681`, still v0.15.51. The range has 12 commits, and none touches `pstack/`. `aa44ebe` adds the Runneth third-party plugin, `f4b5614` the Polymarket plugin, `749f597` the Nansen plugin, `9dd68c7` the Snaplii plugin, `4f8eed3` the AgentLine and AskEdith hosted MCP plugins, and `835cc4c` updates the Connecteam listing. `69cc683`, `04a5bf5`, `c6a1d76`, `bc459ee`, `67f6abc`, and `0a7e681` merge them. No component of this port carries upstream's third-party plugins, its marketplace manifest, or its root `README.md`. Measured with `bun tools/sync.mjs pstack 0a7e681`: 541 files unchanged, 64 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The `pstack` forked total moves from 2,704 lines in 62 files to 2,712 in 64, all from his new `lean/ir.ts` (+4) and `lean/toolchain.ts` (+4) forks. The port-only count moves from 164 to 166 files, from his new `omp/model-guard.mjs` and `statechart/scripts/test/lean-case-tag-port.test.ts`. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `0a7e681`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.64.

## 0.1.64 - merge pstack-claude 57e5f8d and sync to upstream 8b41f68 (v0.15.51): Lean extraction aborts stop the whole process tree

Users get this change from pstack-claude:

- In `statechart`, aborting a Lean fact extraction now stops every process the extractor started. On macOS and Linux, a child started with an `AbortSignal` leads its own process group, and the abort kills that whole group through `killGroup`. Before, the abort killed only the direct child, so a `lake` or `lean` process that held its output pipes kept the run waiting. A child started without a signal, as `worker.ts` starts it, stays in the worker's process group, so `SIGINT` and `SIGTERM` to `statechart.ts` still stop the whole tree. The `extractFacts AbortSignal` test now starts a grandchild that holds the pipes and checks that the child and the grandchild both exit.

This release merges pstack-claude through `57e5f8d`. It is one commit, which Michael has not released yet, and it was taken whole:

- `57e5f8d` fix(statechart): kill process group on AbortSignal in lean/run.ts (#744). It extends the `tools/forks.json` reasons for `statechart/scripts/lean/run.ts` and `statechart/scripts/test/lean-cli.test.ts`.

His fragment `changes/lean-abort-process-group.md` came in with the merge. `bun tools/release.mjs fold` raised `VERSION` to 0.1.64 and wrote it into this entry with this sync's own fragment, and its text is condensed into the list above.

The merge had no conflicts. The three files his commit changed in full, `lean/run.ts`, `lean-cli.test.ts`, and his fragment, are equal to his tree. `tools/forks.json` differs from his tree only by the lines this fork had before the merge, so no translation came in twice. His commit does not touch `tools/substitutions.json`, `tools/upstream.json`, any file on this fork's own fork list, `watch-pr/cloud-reader.test.ts`, or `tests/worktree-audit.test.mjs`, so the timeouts this fork gave those two tests in 0.1.61 and 0.1.60 stand. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `86f7cde`, and upstream changed no `pstack/` file between them, so this fork's pin stood through the merge.

The upstream pin moves from `86f7cde` to `8b41f68`, still v0.15.51. The range has 33 commits, and none touches `pstack/`. `87c42a7`, `647a153`, `a4e7bb8`, `ab27515`, and `8f428a4` add 19 hosted MCP plugins in batches. `23eaa8a` adds the CheckMyAds and Hexby plugins, `dd23534` the Connecteam plugin, `0cca9b1` the Ordalie plugin, `8ea732f` the Rho plugin, `b8d83f0` the SOTA2, ASINRating, GroceryPulse, and Salsmart plugins, and `24ea8af` the Podtyper plugin. The other 22 commits merge them. No component of this port carries upstream's third-party plugins, its marketplace manifest, or its root `README.md`. Measured with `bun tools/sync.mjs pstack 8b41f68`: 543 files unchanged, 62 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. The `pstack` forked total moves from 2,665 to 2,704 lines in 62 files, all from his merged changes to `lean/run.ts` (+14) and `lean-cli.test.ts` (+25). The port-only count stays at 164 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `8b41f68`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.63.

## 0.1.63 - merge pstack-claude 9f54600 (0.9.185) and sync to upstream 86f7cde (v0.15.51): Codex goals for unattended work, MiniMax family names on Pi

Users get these changes from pstack-claude:

- On Codex, the Wake-up verdicts in `codex-tools.md` count an active goal (`create_goal`) in an interactive Codex CLI session as able to keep unattended work going, as long as the sandbox runs each of the step's commands without an approval. The `loop` row tells an agent there to create a goal for the exit condition, wait on CI or a reviewer inside a turn, and mark the goal complete once the condition holds. With no active goal, or for a tick that must schedule its own wake-up, such as the Autopilot full audit tick, the session stays unable to wake itself. `codex exec` and the IDE extension stay unable too. Michael based the row on a run of Codex CLI 0.175.0 against a local stub provider.
- On Pi, family names such as `opus` resolve to MiniMax models when the session runs on the `minimax` or `minimax-cn` provider, instead of falling through to the `anthropic` table and asking for an Anthropic credential. `opus` and `fable` map to `MiniMax-M3`, `sonnet` and `haiku` to `MiniMax-M3.1-Flash`, and `fable` uses `MiniMax-M4` when the session's model registry lists it. A `pi models:` line in the override sheet still remaps any family name.
- For contributors: the statechart `lean-cli.test.ts` signal and abort tests no longer race the kernel's cleanup of the killed extractor. Dependabot no longer opens pre-commit pull requests, which the Gitleaks parity test in `tests/ci-pins.test.mjs` would fail, and `CONTRIBUTING.md` documents the zizmor 1.33.1 pre-push command.

This release merges pstack-claude through `9f54600`: his release 0.9.185 and the four commits it releases. All 5 commits were taken whole except where noted:

- `83e5ca3` ci: drop conflicting pre-commit Dependabot entry and align CONTRIBUTING zizmor docs (#741).
- `c6cbf5e` test(statechart): fix signal and abort cleanup races in lean-cli.test.ts (#743). It adds the `tools/forks.json` entry for `statechart/scripts/test/lean-cli.test.ts`.
- `025b1d6` Route Pi MiniMax aliases and select M4 when available (#742), by octo-patch.
- `a0461b3` Count an active Codex goal in the interactive CLI as a wake-up, from a stub-provider run (#745).
- `9f54600` Release 0.9.185: Codex goals for unattended work, and MiniMax family names on Pi (#746), taken except its version numbers and its `CHANGES.md` heading.

His release folded both of his fragments before this merge, so `changes/` held only this sync's own fragment. `bun tools/release.mjs fold` raised `VERSION` to 0.1.63 and wrote that fragment into this entry.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.185` heading. The merge conflicted only in the version line of the twelve manifests and `VERSION` and in the newest `CHANGES.md` heading, where this fork's side stood. Nothing was dropped. The other files his commits changed merged cleanly. Of those, `docs/reference.md` and `tools/forks.json` differ from his tree only by lines this fork had before the merge, such as the newer upstream pin, the `/why`, `/sharpen`, and `/ketchup-video` rows, and this fork's own `tools/forks.json` entries and reasons. So no translation came in twice. His commits do not touch `tools/substitutions.json`, any file on this fork's own fork list, `watch-pr/cloud-reader.test.ts`, or `tests/worktree-audit.test.mjs`, so the timeouts this fork gave those two tests in 0.1.61 and 0.1.60 stand. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `1d1b72a`, and upstream changed no `pstack/` file between them, so this fork's pin stood through the merge.

The upstream pin moves from `1d1b72a` to `86f7cde`, still v0.15.51. The range has 16 commits, and none touches `pstack/`. `15680fa` adds a check for pull requests that only add a new plugin, `66a9366` auto-merges such pull requests, `412e5b3` sends a pull request that adds skills or rules to a person, and `bb6aed7` escapes the text the auto-merge writes to the job summary. `dada083` and `f9579bd` update the BILL plugin, `984417b` adds the JET plugin, `781e7f0` the TrendWidget plugin, and `9c87f28` the Oracle Fusion Cloud ERP plugin. `b8f658c`, `317409e`, `ea36ce9`, `688d288`, `ec2ee9f`, `14d7f56`, and `86f7cde` merge them. No component of this port carries upstream's third-party plugins or its repository scripts. Measured with `bun tools/sync.mjs pstack 86f7cde`: 543 files unchanged, 62 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. The `pstack` forked total moves from 2,552 lines in 61 files to 2,665 lines in 62, all from his new `lean-cli.test.ts` fork (+113). The port-only count stays at 164 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `86f7cde`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.62.

## 0.1.62 - merge pstack-claude 521f0b5 (0.9.182 to 0.9.184 and 2 unreleased changes) and sync to upstream 1d1b72a (v0.15.51): watch-pr cancel edge cases, opening a PR from a cloud session, Codex unattended-work wake-up rule

Users get these changes from pstack-claude:

- watch-pr handles the remaining ways a workflow's `cancel-in-progress` can leave a cancelled check behind. In a watch loop, a cancelled Actions run that no later run follows stays pending for at least 15 seconds per run attempt before it fails, because GitHub can list the next run late. `--status-only` still reports it at once. When every listed check was replaced before the new run's jobs appear, the watch reads the head's check suites first, so a run that fails at startup with no jobs still fails at once, and otherwise it waits instead of reporting the replaced failures. When `gh pr checks` is unusable, the GraphQL fallback keeps the cancelled state of GitHub Actions check runs, so the same rules apply there, and it keeps third-party checks. A re-run of an older workflow run now sorts by the time it started, so it supersedes or follows a newer cancelled run.
- The Opening a PR playbook covers a Claude Code cloud session, where `gh pr create` fails with a GraphQL refusal. It says to push the branch and open the PR over REST with the command in a new Opening a PR section of `cloud-session-pr-reads.md`. That command reads the title and body from files, so they need no escaping, and opens the PR ready. For a head branch in another repository of the base's organization, the section adds `-f head_repo`. Nobody has tried that case in a cloud session yet.
- On Codex, `codex-tools.md` says right after its opening paragraph that a prompt which asks for unattended work goes through step 2 of Autonomous run, whether or not it still contains `/loop`. An agent that hands out such a prompt says which Codex client can wake it after the turn ends, or that none can. Before, only the `loop` row carried this check, and only for a prompt with a literal `/loop`.
- For contributors: CI no longer cancels or evicts a push-to-main run when a later merge lands. `watch-pr`'s replay recorder sorts run histories with `compareRuns`, the ordering `watch-pr` uses, and that ordering gets its own tests, which sort each case in both input orders. `.claude/settings.json` turns off Claude Code's commit and PR attribution for sessions in this repository. Dependabot keeps the pre-commit hooks current, the gitleaks download follows only HTTPS redirects, zizmor moves to 1.33.1, and `actions/setup-node` moves to 7.2.0.

This release merges pstack-claude through `521f0b5`: his releases 0.9.182, 0.9.183, and 0.9.184, and two changes after 0.9.184 that he has not released yet. All 13 commits were taken whole except where noted:

- `e16b4aa` fix(watch-pr): handle remaining cancel-in-progress cancel edge cases (#726).
- `fe58aa5` Release 0.9.182: OpenCode skill preambles, cloud-session pagination, and watch-pr cancel edge cases (#729), taken except its version numbers and its `CHANGES.md` heading. Its OpenCode preamble and cloud-session pagination paragraphs describe changes that this fork released in 0.1.61, and the two fragments it deletes were already gone here.
- `01e3b2b` Share the workflow run ordering with the replay recorder (#731).
- `0e66189` ci: do not cancel or evict push-to-main CI runs (#730).
- `d91b14c` Say where the recorder's evidence comes from and sort the compareRuns cases both ways (#732).
- `0afa081` Release 0.9.183: push-to-main CI runs survive later merges and watch-pr shares one run ordering (#733), taken except its version numbers and its `CHANGES.md` heading.
- `5613ca3` ci: bump actions/setup-node from 7.1.0 to 7.2.0 (#727).
- `abbab16` Key the Codex wake-up check on unattended work, not on /loop (#734).
- `3b7db7e` Open a PR over REST when gh pr create hits a GraphQL refusal (#728). Its `tools/forks.json` change conflicted, as described below.
- `04ef414` Put the Codex unattended-work wake-up rule at the top of codex-tools.md, and name head_repo for same-org REST PRs (#737).
- `d0e6831` Release 0.9.184: Codex wake-up rule up front, and opening a PR from a cloud session (#739), taken except its version numbers and its `CHANGES.md` heading.
- `b6a9fec` Turn off Claude Code attribution for sessions in this repository (#738).
- `521f0b5` ci: add pre-commit Dependabot, enforce HTTPS redirects in gitleaks, and bump zizmor to 1.33.1 (#740).

His releases folded all of his fragments before this merge, so `changes/` held only this sync's own fragment. `bun tools/release.mjs fold` raised `VERSION` to 0.1.62 and wrote that fragment into this entry.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.182` to `0.9.184` headings. The merge conflicted in the version line of the twelve manifests and `VERSION` and in the newest `CHANGES.md` heading, where this fork's side stood. It also conflicted in the `tools/forks.json` reason for `poteto-mode/playbooks/opening-a-pr.md`. His `3b7db7e` added the REST pointer to that reason, and this fork had added the Revert section to it in 0.1.17. The reason now names both, and the fork's part still names `pstack-rinti`. In the playbook, the two changes are in different paragraphs and merged cleanly. Nothing was dropped. The other files his commits changed merged cleanly. Of those, only `.github/workflows/ci.yml` differs from his tree, by the `test -n "$sum"` line this fork added in 0.1.19, so no translation came in twice. His commits do not touch `watch-pr/cloud-reader.test.ts` or `tests/worktree-audit.test.mjs`, so the timeouts this fork gave them in 0.1.61 and 0.1.60 stand.

His other `tools/forks.json` changes came in as he wrote them: he extended the reasons for `watch-pr/github.ts` and `watch-pr/policy.ts`. He added and removed no entry. His commits do not touch `tools/substitutions.json`. Of the files on this fork's own fork list, they change only `opening-a-pr.md`. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `b5e70a6`, and upstream changed no `pstack/` file between them, so this fork's pin stood through the merge.

The upstream pin moves from `b5e70a6` to `1d1b72a`, still v0.15.51. The range has eight commits, and none touches `pstack/`. `0cc12dd` adds 13 hosted MCP plugins, `e16c8da` adds the Instafill.ai, Perigon, and LeanScaper plugins, `a35ecfd` adds 6 hosted MCP plugins, `7f2df4a` adds the Gloriads plugin, and `f580c2c`, `e8c120c`, `e0fae64`, and `1d1b72a` merge them. No component of this port carries upstream's third-party plugins. Measured with `bun tools/sync.mjs pstack 1d1b72a`: 544 files unchanged, 61 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. The `pstack` forked total moves from 2,395 to 2,552 lines in 61 files, all from his merged changes to `watch-pr/policy.ts` (+143), `watch-pr/github.ts` (+12), and `opening-a-pr.md` (+2). His new `watch-pr/workflow-runs.port.test.ts` raises the port-only count from 163 to 164 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `1d1b72a`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.61.

## 0.1.61 - merge pstack-claude c6d413a (0.9.181 and 7 unreleased changes) and sync to upstream b5e70a6 (v0.15.51): OpenCode Reflect and Recall fixes, decision logs out of git status, watch-pr through cancel-in-progress

Users get these changes from pstack-claude:

- `show-me-your-work`'s `log.sh` keeps a decision log inside a git worktree out of `git status`. On its first write it adds the log to the repository's local `info/exclude` file, unless the log is already tracked or ignored, and it never edits `.gitignore`. If it cannot write that file, it warns and still appends the row. The skill now says that a bare `printf` does not do this and that committing an excluded log takes `git add -f`.
- watch-pr no longer stops with `failing-checks` on checks that a workflow's `cancel-in-progress` cancelled while the cancelled run, or a later run of the same workflow and event on the head, is still going. Such a check now reads as pending. A cancel that nothing follows still fails once its run finishes, and a job cancelled while the rest of its run goes on stops the watch when the run ends instead of at once.
- The worktree audit counts recent OpenCode 2 sessions whose location is a worktree or a directory inside one, including child sessions moved there after launch. When the session metadata is missing or incomplete, it keeps the affected worktrees out of `safe`.
- On OpenCode 2, Recall and the session pickup transcript fallback read OpenCode's own session history and check the worktree before they read a transcript. Reflect invoked directly works with the routing hook off, exports the active session by ID, and puts edited copies where OpenCode discovers them. The OpenCode mapping uses native background delegation, worker cancellation, and worktree moves, says how to check that descendant sessions and jobs have stopped before a worktree changes hands, names the model lookup tools, and gains a Recall row and a Tool actions table. The generator now stamps the OpenCode mapping pointer into `recall`, `reflect`, `setup-pstack`, and `why`, the skills with an OpenCode per-skill note, in place of the two lines the OpenCode plugin hard-coded for Reflect and Recall.
- The cloud-session PR reads reference records that, in a Claude Code cloud session on 2026-12-09, `gh api --paginate --slurp` followed the next-page links of the check-runs, check suites, Actions runs, jobs, reviews, and review comments reads. The commit statuses read has not yet spanned two pages there, so the reference still says to check a read's rows against its `total_count`.
- For contributors: Renovate keeps the Bun lockfiles, Docker digests, and workflow tool pins current, and new tests check its config and the CI pins. CI hardens its workflows and the npm release workflow, lints the PowerShell hooks with a checksum-verified PSScriptAnalyzer, typechecks statechart and the latest Pi, lints extensionless shell and Python scripts, adds macOS jobs, a Node 20 installer floor, and the Lean live corpus, model-checks the Pi scheduler's TLA+ spec through the new `tools/check-tla.mjs`, and splits and caches jobs to cut wall-clock time. `bunfig.toml` holds new package resolutions for 7 days. The Pi Orca and Rex children share a launch-file and transcript-loop helper in `pi/tab-child.ts`. An OpenCode 2 schema probe, a 2.4.6 schema snapshot, and a loopback smoke test join the runtime schema checks. `.github/CODEOWNERS` asks Michael to review changes to `.github/`, `SECURITY.md`, `installer/`, `tools/forks.json`, and `tools/release.mjs`. It blocks no merge, and this fork's syncs push to `main` without a pull request.

This release merges pstack-claude through `c6d413a`: his release 0.9.181 and seven changes after it that he has not released yet. All 23 commits were taken whole except where noted:

- `cc17d7f` ci: add Renovate config for Bun lockfiles, Docker digests, and workflow tool pins (#710).
- `7ce249d` fix(worktree-audit): count OpenCode session activity (#702).
- `d31a39e` show-me-your-work: keep the decision log out of git status (#704).
- `3e870dc` fix(opencode): use scoped session history for Recall and pickup (#701).
- `88b7b2c` fix(opencode): map worker cancellation and stop checks (#703).
- `5266e68` fix(opencode): scope Reflect history and correct worker handoffs (#700).
- `7706947` ci: harden workflows, npm/Docker supply chain, and fork warnings (#705). Its `ci.yml` change to the TLA+ download conflicted, as described below.
- `6e435d9` ci: typecheck statechart and latest Pi, lint extensionless shell and Python scripts (#707).
- `4ec97f8` ci: harden npm release workflow (#706).
- `e226c49` ci: expand macOS, Node 20 installer floor, Lean live corpus, and TLA+ checks (#708).
- `ee21860` ci: lint PowerShell hooks with checksum-verified PSScriptAnalyzer (#709).
- `b79f245` ci: cut PR wall-clock time via injectable Orca timeouts, Pi test split, Windows concurrency, and Lean/render caches (#713).
- `3e14b50` watch-pr: keep a cancelled check pending while its workflow is still running (#717).
- `c710b47` docs: describe skill preambles from RUNTIMES instead of naming three runtimes (#719).
- `afe82b7` test(opencode): add OpenCode 2 schema probe and loopback smoke test (#720).
- `e31ac79` Release 0.9.181: OpenCode recall and Reflect fixes, decision logs out of git status, and watch-pr through cancel-in-progress (#721), taken except its version numbers and its `CHANGES.md` heading. His release folded the #700 to #704 and #717 fragments before this merge, so this entry stands in for them.
- `3e06574` fix(opencode): stamp the generated mapping pointer instead of hard-coded skill prefixes (#714).
- `4ad7ed9` test(opencode): add Tool actions table and OpenCode 2.4.6 schema snapshot (#723).
- `b7444af` refactor(pi): extract shared launch-file and transcript-loop helper for Orca and Rex (#724).
- `83ae757` test(opencode): compare registered skills with the skill directories and check each whole body (#722).
- `d2e5c61` check-tla: name a missing java, keep TLC's Error lines, split constants at the first = (#712).
- `d7250b5` Record the cloud-session pagination of the PR list reads (#716).
- `c6d413a` Credit gh, not the proxy, with following the next-page links in the cloud pagination fragment (#725).

This release ran `bun tools/release.mjs fold`, which raised `VERSION` to 0.1.61, wrote his two pending fragments (#714, and #716 with #725) and this sync's own into this entry, and deleted them. This entry condenses his paragraphs into the list above.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.181` heading. The merge conflicted in the version line of the twelve manifests and `VERSION` and in the newest `CHANGES.md` heading, where this fork's side stood, and in one hunk of `.github/workflows/ci.yml`. There, his `7706947` split the `tla2tools.jar` download over two lines and added `--proto '=https' --tlsv1.2`, and this fork had added `test -n "$sum"` above it in 0.1.19, so the TLA+ job stops before the download when the checksum pin does not parse. Both were kept, and nothing was dropped. The other files his commits changed merged cleanly, and in each of them the result differs from his tree only by this fork's own lines, so no translation came in twice. The 30-second timeout this fork gave the `ignoreSubmodules` test in `tests/worktree-audit.test.mjs` in 0.1.60 survived his new tests in that file.

His `tools/forks.json` changes came in as he wrote them: he rewrote the reasons for `show-me-your-work/SKILL.md`, `show-me-your-work/scripts/log.sh`, `statechart/scripts/run.ts`, and `statechart/scripts/test/cli.test.ts`. He added and removed no entry. His commits do not touch `tools/substitutions.json`. Of the files on this fork's own fork list, they change only `setup-pstack/SKILL.md`, where the generator stamps the OpenCode pointer line, and that entry and its reason are unchanged. His `tools/upstream.json` pin is still `b87eb86`, older than this fork's `faa9c56`, and upstream changed no `pstack/` file between them, so this fork's pin stood through the merge.

This fork changes how long the watcher may run in `poteto-mode/scripts/watch-pr/cloud-reader.test.ts`, one of his port's tests. The test helper started each watcher with a 2-second deadline. A call that ends on its own verdict takes about 0.5 seconds when idle. On this fork's sync machine under load it took over 2 seconds, so the watcher reported its deadline (exit 5) in place of `STATUS` or `READY`. That failure blocked the push. The helper now gives such calls a 15-second deadline. The four scenarios that never complete an observation (`missing-thread`, `full-page`, `short-page`, and `thread-shape`) still run until their deadline, so they get 5 seconds. That is enough for the first observation, whose detail the test reads, even with a 250 ms delay on every fake `gh` call. The file's tests get a 60-second limit. With that delay, the old helper failed both completing tests with exit 5, and the new one passes all 13. The tests still fail when the reader stops reporting a review comment missing from its thread, or when every list read counts as incomplete.

The upstream pin moves from `faa9c56` to `b5e70a6`, still v0.15.51. The range has six commits, and none touches `pstack/`. `7b3d6be` points the LMTY plugin at its production server, `a69f420` has the X and X Ads plugins request the `media` scope in place of `media.write`, `63ce19a` adds the ProSocial plugin, and `848dd7c`, `cdc384e`, and `b5e70a6` merge them. No component of this port carries upstream's third-party plugins. Measured with `bun tools/sync.mjs pstack b5e70a6`: 544 files unchanged, 61 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The `pstack` forked total moves from 2,359 to 2,395 lines in 61 files, all from his merged changes to `show-me-your-work/SKILL.md` (+2), `show-me-your-work/scripts/log.sh` (+18), `statechart/scripts/run.ts` (+2), and `statechart/scripts/test/cli.test.ts` (+14). The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `b5e70a6`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.60.

## 0.1.60 - merge pstack-claude dd13d7a (0.9.180) and sync to upstream faa9c56 (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.59.

This release merges pstack-claude through `dd13d7a`, his release 0.9.180. Neither commit changes this fork's tree:

- `178f017` Note automatic Homebrew formula updates (#698), taken whole. It adds only a `changes/` fragment, which his own release folds and deletes.
- `dd13d7a` Release 0.9.180: Automatic Homebrew formula updates (#699), taken except its version numbers and its `CHANGES.md` heading. His entry describes the updater of his `michael-denyer/homebrew-tap`, whose `open-pstack` formula installs pstack-claude, not this fork, so this entry does not repeat it. The README already says that the `open-pstack` package on npm and Homebrew is his.

The merge conflicted only in the version line of the twelve manifests and `VERSION`, and in the newest `CHANGES.md` heading. This fork's side stood in each, so the merge commit changes no file. Every `tools/forks.json` entry is untouched.

This fork gives the `a diff.ignoreSubmodules=all config does not hide submodule work from the audit` test in `tests/worktree-audit.test.mjs` a 30-second timeout in place of bun's 5-second default. The test clones a submodule into four worktrees and then runs the audit. On this fork's sync machine that takes about 3.6 seconds when idle and over 5 seconds under load, so the test failed on time alone and blocked the push. The audit's own git calls allow 30 seconds. The test still fails on its assertions when the audit's `--ignore-submodules=none` is removed.

The upstream pin moves from `ecaecf2` to `faa9c56`, still v0.15.51. The range has six commits, and none touches `pstack/`. `7c25aea` adds seven hosted MCP third-party plugins, `f6d94a4` adds the Crimson Health plugin, `f1501d1` removes FitMetrics again and `f1d560b` the other six, which scopes the pull request to Crimson Health, and `351489a` and `faa9c56` merge. The net change adds only the Crimson Health plugin. No component of this port carries upstream's third-party plugins. Measured with `bun tools/sync.mjs pstack faa9c56`: 544 files unchanged, 61 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched, and the `pstack` forked total stays 2,359 lines in 61 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `faa9c56`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.59.

## 0.1.59 - merge pstack-claude c2463a4 (0.9.179) and sync to upstream ecaecf2 (v0.15.51): Freehand skills and stricter Lean toolchain checks

Freehand can use pstack's skills. From a clone of this fork, run `node installer/bin/open-pstack.mjs --only freehand` to link the skills into `~/.freehand/skills/`, or `$FREEHAND_HOME/skills/` when that is set, then enter `/poteto-mode` in a fresh session. The new [Freehand mapping](plugins/pstack/skills/poteto-mode/references/freehand-tools.md) covers its shell-based tools, its lack of native delegation, and its session model settings, and the skills that read a runtime mapping first (`setup-pstack`, `reflect`, `recall`, `automate-me`, `show-me-your-work`, and the four verification skills) point Freehand to it. `/statechart` on a Lean 4 proof now also checks that `lake --version` reports the required Lean version, for a toolchain from `LEAN_SYSROOT`, from `PATH`, or from mise, and gives the Lean and Lake processes a named environment in place of the whole one. A replay through `STATECHART_LEAN_REPLAY` now accepts only the requested theorem's full name or a qualified name that ends in it, so a recording of `Clean.main` no longer answers a request for `Other.main`.

This release merges pstack-claude through `c2463a4`, his release 0.9.179. All three commits were taken whole except where noted:

- `71e0798` Sync upstream pstack v0.15.51: Lean proof charts and /no-prose (#694). His pin `b87eb86` is older than this fork's `e47f6af`, but upstream changed no `pstack/` file between them, so where the two translations of v0.15.51 differed, his stands, as in 0.1.25. 0.1.55 had already synced the same v0.15.51 text, so most of his skill files matched this fork's and merged without a change. Four places held both translations after the merge, and each keeps his: the `no-prose` rows in `agy-tools.md`, `copilot-tools.md`, and `codex-tools.md`, which now load `principle-encode-lessons-in-structure` where this fork's rows sent the agent to each principle the skill names; the `/no-prose` row of the slash-command table in `docs/reference.md`; and the `` `.cursor/rules/**` `` rule in `tools/substitutions.json`, which writes the same `` `.claude/rules/**` `` as this fork's rule, so this fork's copy is deleted and the derived text does not change. The `/statechart` row takes his wording. His port fork of `statechart/scripts/lean/run.ts` replaces this fork's copy, which was upstream's file, and brings its `tools/forks.json` entry and the port-only `lean-toolchain-port.test.ts`. This fork kept its own `NOTICE.md` rows for the skills added since v0.15.30, which name the commit each skill arrived at here, in place of his rows for statechart, ketchup-video, reframe, and no-prose.
- `8c69e65` Add skills-only support for Freehand (#693). Taken except its README install recipe, described below.
- `c2463a4` Release 0.9.179 (#695), taken except its version numbers and its `CHANGES.md` heading. His release folded the #693 and #694 fragments before this merge, so this entry stands in for both.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.179` heading. The merge conflicted in the version line of the twelve manifests and `VERSION`, in `CHANGES.md`, `NOTICE.md`, and `README.md`, in two places in `docs/reference.md`, in the `pstack` pin of `tools/upstream.json`, and in `statechart/scripts/lean/run.ts`, which both sides had added. This fork's side stood in the version lines, `CHANGES.md`, `NOTICE.md`, and the pins, and his side stood in `run.ts` and the `/statechart` row. In `README.md`, the shared install paragraph takes his Freehand mention and his "skill links" wording and keeps this fork's clone recipe. His Freehand section starts with `npx open-pstack --only freehand`, which installs pstack-claude from npm, so this fork's section runs the clone of `rinti/pstack-rinti`, `cd pstack-rinti`, and the installer command, as its Antigravity and Vibe sections do since 0.1.57. His `tests/installer.test.mjs` requires the `npx` line, so this fork's copy of that test requires the section's commands to be exactly the clone recipe, and it fails when the section goes back to `npx`. Nothing else of his was dropped. Every `tools/forks.json` entry that names pstack-rinti is untouched, and the `reflect/SKILL.md` reason takes his Freehand sentence.

The upstream pin moves from `e47f6af` to `ecaecf2`, still v0.15.51. The range has fifteen commits, and none touches `pstack/`. `af177d3` adds 20 hosted MCP third-party plugins, `8acb98f` lists them in upstream's marketplace and README, `89ec53d`, `5b59b99`, and `20557db` correct their docs, `9b8a951` and `f7bafdb` add the Parloa plugin, `554af37` adds the Microsoft Dynamics 365 Sales plugin, `15fd3a5` adds the Zendesk plugin, and the other six merge them. No component of this port carries upstream's third-party plugins. Measured with `bun tools/sync.mjs pstack ecaecf2`: 544 files unchanged, 61 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. The `pstack` forked total grows from 2,301 lines in 60 files to 2,359 lines in 61 files, all of it his `lean/run.ts` fork. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `ecaecf2`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.58.

## 0.1.58 - sync to upstream e47f6af (v0.15.51): upstream pin only

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.57.

This release merges nothing from pstack-claude. He has no commit after `5573a13`, which 0.1.57 merged.

The upstream pin moves from `dc596cc` to `e47f6af`, still v0.15.51. The range has seven commits, and none touches `pstack/`. `24a2951` fills in the capabilities of 68 hosted MCP third-party plugins, `1a244ec` adds the Relay plugin, `8cf7f13` adds the Pylon plugin, and the other four merge them. No component of this port carries upstream's third-party plugins. Measured with `bun tools/sync.mjs pstack e47f6af`: 545 files unchanged, 60 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched, and the `pstack` forked total stays 2,301 lines in 60 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `e47f6af`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.57.

## 0.1.57 - merge pstack-claude 5573a13 (0.9.178) and sync to upstream dc596cc (v0.15.51): one-command Antigravity and Vibe installs

Antigravity and Vibe now install with one installer command from a clone: `node installer/bin/open-pstack.mjs --only agy` or `--only vibe`, in place of the hand-run copy commands. On Vibe, rerunning that command to update stages a fresh copy and swaps it in, so `cp -R` no longer nests a second copy inside the old one. Pi, OMP, and OpenCode decode the model sheet with one shared reader, `plugins/pstack/lib/model-sheet.mjs`. The shell and PowerShell hooks now read a lone carriage return at the end of the sheet as part of its last line, so a last line `session hook: off` that ends in a bare CR with no newline no longer reads as `off`. `setup-pstack` now names Vibe among the runtimes where `PSTACK_SESSION_HOOK=off` keeps the hook off. The Codex mapping's `loop` row points to a new Wake-up verdicts table that rates the ChatGPT desktop app, ChatGPT web, and the Codex CLI or IDE extension separately. For contributors, the runtime registry in `tools/runtimes.mjs` moves into one adapter per harness under `tools/harnesses/`, and the generator derives the routing summary, setup guidance, and bug-report runtime choices from them.

This release merges pstack-claude through `5573a13`, his release 0.9.178. All four commits were taken whole except where noted:

- `e6d2941` Override minimatch to 11.0.10 in the Pi test copy for GHSA-3924-r96c-gp9w (#688). It changes only `plugins/package.json` and `plugins/bun.lock`, which no user installs.
- `a49c9c2` Refactor harness framework around stable IDs, shared layouts, sheet decoder, and per-harness adapters (#687). Taken except its README install recipes for Antigravity and Vibe, described below.
- `0a13661` Fix harness framework review findings (#689).
- `5573a13` Release 0.9.178 (#690), taken except its version numbers and its `CHANGES.md` heading. His release folded the #687 and #689 fragments before this merge, so this entry stands in for both.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.178` heading. The merge conflicted in the version line of the twelve manifests and `VERSION`, in `CHANGES.md`, and in the Antigravity and Vibe sections of `README.md`. This fork's side stood in the version lines and `CHANGES.md`. In `README.md`, his recipes start with `npx open-pstack --only agy` and `--only vibe`, which install pstack-claude from npm, and give a clone of `michael-denyer/pstack-claude` as the alternative. This fork keeps its clone of `rinti/pstack-rinti` and takes his installer command and his prose about what the installer stages, so each section has one recipe. The Vibe update sentence drops his `npx` option and keeps `git pull` and the installer from the clone. His `tests/installer.test.mjs` requires both sections to contain his `npx open-pstack` line, so this fork's copy of those two tests requires each section's commands to be exactly the clone of `rinti/pstack-rinti`, `cd pstack-rinti`, and the installer command. Each test fails when its section goes back to `npx` or drops the installer command. Nothing else of his was dropped. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or any skill text that `tools/sync.mjs` derives from upstream. His `tools/upstream.json` pin is still `ca782ed`, so this fork's newer `ab87fbc` stood through the merge.

The upstream pin moves from `ab87fbc` to `dc596cc`, still v0.15.51. The range has three commits, and none touches `pstack/`. They remove the Expo third-party plugin and its entries in upstream's marketplace and README, which no component of this port carries. Measured with `bun tools/sync.mjs pstack dc596cc`: 545 files unchanged, 60 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched, and the `pstack` forked total stays 2,301 lines in 60 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `dc596cc`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.56.

## 0.1.56 - merge pstack-claude 12c3120 (0.9.177) and sync to upstream ab87fbc (v0.15.51): runtime mapping schema check

Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.55. For contributors, `tests/runtime-schemas.test.mjs` checks the Tool actions table of `grok.md`, `codex-tools.md`, and `agy-tools.md` against the tools that Grok Build 1.0.70, Codex 0.173.0-alpha.4.1, and Antigravity 1.5.25 send their model. A probe, `tools/runtime-schema-probe.mjs`, runs each CLI headless against a loopback stub model and records every tool with its parameters, so a mapping row that names a tool or parameter the runtime lacks fails the test. `tools/runtime-schemas/declared.json` gives a reason for each token that is not meant as a tool, such as a shell command, and declares the nine runtimes with no probe yet as unknown. A new watch-pr CLI test checks that a good poll while CI is pending resets the query error count, so two malformed check-run timestamps with a good read between them do not stop the watcher at `--max-query-errors 2`.

This release merges pstack-claude through `12c3120`, his release 0.9.177. All three commits were taken whole except where noted:

- `447775e` Check runtime mappings against the tools each runtime's CLI sends its model (#683). His release folded its `changes/runtime-schema-check.md` fragment before this merge, so this entry stands in for it.
- `0c84e39` Test that a pending watch-pr poll resets timestamp error retries (#685).
- `12c3120` Release 0.9.177 (#686), taken except its version numbers and its `CHANGES.md` heading. His 0.9.177 entry folds 22 fragments. 0.1.55 already carried 21 of them, and the 22nd is the #683 fragment described above.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.177` heading. The merge conflicted only in the version line of the twelve manifests and `VERSION`, and in `CHANGES.md`. This fork's side stood in all of them, and nothing else of his was dropped. His commits change port machinery, `CONTRIBUTING.md`, and the port-only `watch-pr/cli.port.test.ts`. They do not touch `tools/substitutions.json`, `tools/forks.json`, or any skill file. His `tools/upstream.json` pin is still `ca782ed`, so this fork's newer `a19705b` stood through the merge.

The upstream pin moves from `a19705b` to `ab87fbc`, still v0.15.51. The range has three commits, and none touches `pstack/`. They add 62 hosted MCP third-party plugins and list them in upstream's marketplace and README, which no component of this port carries. Measured with `bun tools/sync.mjs pstack ab87fbc`: 545 files unchanged, 60 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched, and the `pstack` forked total stays 2,301 lines in 60 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `ab87fbc`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.55.

## 0.1.55 - merge pstack-claude ba33fc8 (0.9.175, 0.9.176 and 21 unreleased changes) and sync to upstream a19705b (v0.15.51): /no-prose, eval controls, wake-up checks, Pi in Rex tabs

Users get a new skill and a stricter eval playbook from upstream. `/no-prose` audits a repository's agent-facing docs, rules, and skills. It deletes claims that restate code, turns each enforceable rule into a type, lint, or test that fails on a real violation, and keeps the remaining prose only when a blinded ablation eval shows that it helps. `/poteto-help` routes to it and says how it differs from `/correct`, and its recipes gain a `/no-prose` and a `/reframe` prompt. The Eval playbook now scales the design to the change, freezes the variants, checks, and promote threshold before any run, pairs each variant with an unmodified control arm, swaps A/B order across two judging passes, runs at least two trials per cell when noise could flip the verdict, grades with deterministic checks before any judge, and reports intention-to-treat totals.

Users get these changes from pstack-claude:

- Shipping, Autopilot-full, and Autonomous run first check whether the session can wake itself after the turn ends. When it cannot, they say so, start no unattended work, and Shipping stops a PR that would need a merge outlasting the turn at merge-ready. Every runtime mapping now answers that question in its wake-up or `loop` row, and on Codex a prompt with a literal `/loop` goes through the same check.
- With `session hook: off`, the Antigravity, GitHub Copilot, and Muse hooks leave out only the poteto-mode mandate and still inject the saved role lines. The Antigravity hook also keeps a role line whose entries carry a reasoning effort, drops only the effort, and names each role whose line it ignores.
- On Pi, a `pi agent host: rex` sheet line runs each new agent as an interactive `pi` in its own Rex tab. The Pi extension loads on omo and leaves no timer armed after `session_shutdown`.
- On native Windows, the Vibe session hook runs under PowerShell and under cmd.exe in a sandboxed agent-server session. Under Git Bash it finds the model sheet for `~\`, UNC, and root-relative `VIBE_HOME` values.
- watch-pr keeps a head pending while an Actions suite is between jobs, while its first job is still queued or held, and while a later run of a cancelled check has not finished. The worktree audit holds a worktree whose only unsaved work is a skip-worktree or assume-unchanged file (`hidden:N`) or the edit of a stopped `--autostash` rebase or merge (`autostash:N`).
- `benchmark-checklist` also triggers on a perf number that a subagent or anyone else measured, when the session relays it or argues a plan from it. `figure-it-out` and `show-me-your-work` gain lessons from a six-week coordinator run. The Grok Build mapping names `spawn_subagent`'s background flag `background`, as Grok Build 1.0.70 does.
- The `NOTICE.md` and `NOTICE-skills.md` in the `open-pstack` tarball link each file the tarball does not ship at the release tag on GitHub, which for this fork is `rinti/pstack-rinti`, and their first line says that backticked paths are repository paths at that release.
- For contributors: pull requests add `changes/<slug>.md` fragments that `bun tools/release.mjs fold` writes into the next entry. `tools/runtimes.mjs` gains `sessionHookOff` and `wakeUp` obligations that the generator and tests hold every runtime to. One mapping coverage list runs over every runtime. A test fails when the body of `poteto-mode/SKILL.md` grows past the point where Claude Code cuts it after a compaction. The Pi test copy moves to 1.8.0.

This release merges pstack-claude through `ba33fc8`: his releases 0.9.175 and 0.9.176 and 21 changes after them that he has not released yet. All 35 commits were taken whole except where noted:

- `4b53ce1` Changelog fragments, runtime obligation checks, and worktree and watch-pr guards (#635). This release ran `bun tools/release.mjs fold`, which raised `VERSION` to 0.1.55, wrote his 21 pending fragments into this entry, and deleted them. This entry condenses their paragraphs into the list above.
- `60abc20` Load the Pi extension on omo, whose session reads return Promises (#629).
- `ae4f666` Match the pstack overview to the formal-verify artwork (#637).
- `aef458d` Release 0.9.175 (#636), taken except its version numbers and its `CHANGES.md` heading.
- `62cdcbf` Refresh Pi's model catalog before the live panel test predicts models (#639).
- `f16777e` Move the Pi test copy to 1.8.0 and drop its dependency overrides (#638).
- `ee36c19` Point open-pstack NOTICE links at the release tag when the tarball lacks the file (#646), taken in part: its tarball test expected `michael-denyer/pstack-claude` in the staged `NOTICE.md` link. `installer/scripts/stage.mjs` builds that link from the repository in `installer/package.json`, which names `rinti/pstack-rinti` here, so the test in `tests/installer.test.mjs` now reads the repository from the same file.
- `7c6620d` Name the Antigravity roles whose saved line the hook ignores (#643).
- `9c5ec78` Read UNC, root-relative and ~\ VIBE_HOME values in the Vibe hook on Windows (#642). Its README sentence conflicted, as described below.
- `46aeee2` Run the Vibe session hook in a PowerShell session on Windows (#645).
- `c8a30d0` Keep a head pending while an Actions suite with runs has not finished (#647).
- `73c7013` Release 0.9.176 (#652), taken except its version numbers and its `CHANGES.md` heading.
- `14b4b8f` Add long-run lessons to figure-it-out and show-me-your-work, and test poteto-mode against the compaction cut (#657).
- `697f8bb` Keep Antigravity role lines when the session hook is off (#654).
- `d8170b0` Run the Vibe session hook under cmd.exe in a sandboxed session on Windows (#655).
- `fa8000a` Leave no Pi extension timer armed after session_shutdown, and register the prompt handler previewSafe (#662).
- `e21be9c` fix(codex): check wake-up support before unattended work (#536).
- `692e14b` Say that backticked paths in the shipped NOTICE are repository paths (#651), taken in part: its test pinned `michael-denyer/pstack-claude` in the staged path note. It now builds the expected note from the same `installer/package.json` repository as the `ee36c19` assertion.
- `51e1a45` fix(codex): translate the remaining loop recipes (#550).
- `d50ee9a` Keep a head pending when a workflow's first job is still queued (#660).
- `51073bd` Don't cancel a gated merge for Shipping's wake-up limit, and hold the Codex wake-up to the docs (#666).
- `2379797` Count a first job that hasn't started, and leave Copilot's suite out of watch-pr's between-jobs rule (#671).
- `f202ac3` Fake npm so findPiPackage tests never start the real one (#668).
- `ebcf849` Pi: run agents in Rex tabs with `pi agent host: rex` (#650).
- `4dd9cac` Give the Windows open-pstack CLI tests 90 s (#669).
- `3f365f1` Keep Copilot and Muse role lines when the session hook is off (#670).
- `82a6b7c` Check for a wake-up before Autonomous run, and hold the Codex loop row to its sources (#673).
- `1aca225` Load benchmark-checklist for a relayed perf number (#675).
- `4c58623` Pin shipping.md's port-local rules (#672).
- `9c961f9` Say whether the Grok, DeepSeek and OpenCode schedulers wake the session (#667).
- `f28daf4` Name spawn_subagent's background flag as Grok Build 1.0.70 does (#676).
- `b5d9627` Send a Codex /loop prompt for unattended work through Autonomous run's wake-up check (#677).
- `cdca48f` Run one mapping coverage list over every runtime (#678).
- `9902b13` Declare what session hook: off does on every runtime (#679).
- `ba33fc8` Declare whether each runtime's session can wake itself (#680).

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.175` and `0.9.176` headings. The merge conflicted in the version line of the twelve manifests and `VERSION`, where this fork's side stood. It also conflicted in `README.md`: the Vibe paragraph keeps this fork's `node installer/bin/open-pstack.mjs --only vibe` from the clone and adds his "or with `~\` on Windows". Nothing of his was dropped there but the `npx open-pstack` command, which this fork had already replaced. `tools/forks.json` conflicted where his new `benchmark-checklist` and `figure-it-out` entries sat beside this fork's `arena` and `interrogate` entries. Both sides were kept. `CHANGES.md` merged without a conflict, and this fork removed his `0.9.175` and `0.9.176` headings from it.

His `tools/forks.json` changes came in as he wrote them. He added entries for `benchmark-checklist/SKILL.md`, `figure-it-out/SKILL.md`, and `poteto-mode/playbooks/autonomous-run.md`, and rewrote the reasons for `autopilot-full.md`, `shipping.md`, `worktree-cleanup.md`, `show-me-your-work/SKILL.md`, and the watch-pr `fakes.test-helper.ts`, `github.ts`, and `types.ts`. His commits do not touch `tools/substitutions.json` or any file on this fork's own fork list. His `tools/upstream.json` pin is still `ca782ed`, 39 commits behind this fork's `4d76584`, so this fork's pin stood through the merge.

The upstream pin moves from `4d76584` to `a19705b`, v0.15.51. The range has 28 commits. Only `aa9d1df`, feat(pstack): add /no-prose skill, eval playbook controls, and /reframe recipe (#1422), touches the synced `pstack/` files. The others add third-party plugins that no component of this port carries. Measured with `bun tools/sync.mjs pstack a19705b`: 542 files unchanged, 59 forked and untouched, 38 excluded, `skills/no-prose/SKILL.md` added, `skills/poteto-help/references/recipes.md` and `skills/poteto-mode/playbooks/eval.md` updated, and one conflict:

- `skills/poteto-help/SKILL.md`, 1 hunk: upstream added the `/no-prose` row above its `/make-bot-ui` row. This fork took the `/no-prose` row and kept the port's removal of the `/make-bot-ui` row, which the file's `tools/forks.json` reason names, because the sync excludes `skills/make-bot-ui/`. Upstream's new close call between `/correct` and `/no-prose` merged cleanly. Nothing else was dropped.

The new skill's inventory names `.cursor/rules/**`, which hit the `.cursor/` denylist entry. A new rule in `tools/substitutions.json` rewrites `` `.cursor/rules/**` `` to `` `.claude/rules/**` ``, the directory Claude Code loads project rules from, path-scoped ones included. It matches only that glob, so a later upstream sentence about `.mdc` or `alwaysApply` rules still stops the sync at the denylist. The existing `.cursor/skills/` rule turns the same list's `.cursor/skills/**` into `.claude/skills/**`, and the existing model-slug rule still gives the Eval playbook's dispatch-only agent the `swarm workers` model at medium effort. The port's derivation drops upstream's `disable-model-invocation`, so `no-prose` is a public skill. It gets a row in the `docs/reference.md` slash-command table and a v0.15.51 row in the `NOTICE.md` sources table, and the skill counts in `docs/reference.md` move to 69 directories and 45 public skills. Because it sends the reader to a `principle-*` leaf, which Codex does not list, it gets a row in the Per-skill notes of `codex-tools.md`, `copilot-tools.md`, and `agy-tools.md`, as `figure-it-out` has, and the generator stamps the Codex, GitHub Copilot, and Antigravity preambles into it and lists it in the Muse manifest. The sync absorbed no fork and forked no new file, and this fork's own forks are untouched. With his new entries, the `pstack` forked total is 2,301 lines in 60 files, against 2,241 in 57 at 0.1.54. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `a19705b`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.54.

## 0.1.54 - merge pstack-claude 0f3d74b (0.9.167 to 0.9.174) and sync to upstream 4d76584 (v0.15.50): Vibe support, reflect transcript index, Commander in the user cache

Users get these changes from pstack-claude. Vibe loads pstack as a native plugin: the skills as `pstack:<name>`, the poteto-mode mandate through a `session_start` hook, and the four bundled agents as subagent configurations. The README's Vibe recipe copies `plugins/pstack` and the build under `plugins/pstack/vibe/` into `${VIBE_HOME:-~/.vibe}/plugins/pstack`, and `vibe-tools.md` maps Claude tools, subagents, transcripts, and model roles. `VIBE_HOME` counts only when it is an absolute path or starts with `~/`. `/reflect` answers a decision question in the request after its findings, indexes a Claude Code transcript too large to read in full with `scripts/index-transcript.mjs`, and edits an existing project or personal skill where it is. On Antigravity, the `SessionStart` hook appends the saved model roles from `~/.gemini/config/pstack-models.md`, and subagent roles inherit the session's model unless a saved line or the user names a tier. `watch-pr` and `ship-pr` install Commander into the user cache instead of the plugin, so Codex no longer asks to approve pstack's hooks again after their first run. `open-pstack` stages each copy in a `.pstack-stage-*` folder beside the destination and removes the folders that killed or failed runs left. `NOTICE.md` points at `tools/forks.json` and the sync dry run for the list of port edits. `/get-pr-comments` and `/what-did-i-get-done` return to the instructions they had before 0.1.53: his #624 reverts the bundled `feedback.mjs` and `activity.mjs` readers that 0.1.53 brought in. Skill text from upstream does not change in this release.

This release merges pstack-claude through `0f3d74b`, his releases 0.9.167 to 0.9.174:

- `5925d7b` feat(fix-ci): collect diagnostics for the current PR head (#616), taken, but `2ca9094` reverts it, so nothing of it ships.
- `c2319e8` feat(blast-radius): trace consumers across Git revisions (#617), taken, but `2ca9094` reverts it, so nothing of it ships.
- `659af62` fix(get-pr-comments): link each action to its original comment (#620), taken, but `2ca9094` reverts it, so nothing of it ships.
- `2ca9094` revert(skills): restore workflows before the five codification PRs (#624), taken except its version numbers and its `CHANGES.md` heading. It also reverts `c5c8417` and `43d1312`, which this fork shipped in 0.1.53, and deletes their two `cursor-team-kit` entries from `tools/forks.json`. Both skills now match upstream's text at `e46364b` again.
- `4e3e91d` Antigravity: inject the model sheet from SessionStart and default subagents to inherit (#619), taken whole.
- `ced0008` Release 0.9.171: watch-pr installs Commander in the user cache (#628), taken except its version numbers and its `CHANGES.md` heading.
- `033e3bd` Release 0.9.172: reflect answers decision questions and indexes large transcripts (#621), taken except its version numbers and its `CHANGES.md` heading.
- `d23d4f5` Release 0.9.173: add Vibe as a supported harness (#622), taken except its version numbers and its `CHANGES.md` heading. His new `plugins/pstack/vibe/plugin.json` names him as author and his repository as homepage, so it now names this fork's author and `rinti/pstack-rinti`, as the other manifests do. The README's Vibe recipe clones `rinti/pstack-rinti` instead of his repository, and its two `npx open-pstack --only vibe` lines now run `node installer/bin/open-pstack.mjs --only vibe` from the clone, as this fork's other install sections do.
- `0f3d74b` Release 0.9.174: Vibe VIBE_HOME handling and staging cleanup, and a NOTICE that points at the fork list (#633), taken except its version numbers and its `CHANGES.md` heading.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.167` to `0.9.174` headings. The merge conflicted in the version line of the eleven manifests and `VERSION`, where this fork's side stood and his Vibe additions to the installer description and keywords came in, and in `CHANGES.md`, where this fork's side stood. Three other conflicts:

- `README.md`: the staged-copy paragraph keeps this fork's clone and `git pull` wording and adds his Vibe to the list of harnesses. Nothing of his was dropped but the npm upgrade sentence, which this fork had already replaced.
- `docs/reference.md`: the Bun row takes his user-cache wording. The `plugin-dev` row keeps this fork's "used by `automate-me` and `poteto-mode`", because `reflect` has not used `plugin-dev` since upstream shortened it, which this fork took in 0.1.33, and the merged `reflect` does not use it either. His `reflect` mention was dropped by this fork.
- `installer/lib/bundle.mjs`: his side, whole. His staging moves the old copy into a scratch directory and removes that directory, so it no longer calls `rmSync` on a lone `pstack.old-<pid>` path, which Node 24.10.0 left in place when it was a dangling symlink. This fork's `removeEntry` workaround from 0.1.50 is therefore gone. `staging replaces a broken symlink at the destination` and the other 38 installer tests pass with Node 24.10.0 and with Node 22.19.0 on `PATH`.

His `tools/forks.json` changes came in as he wrote them: the reasons for `poteto-mode/scripts/bootstrap.ts`, `watch-pr/cli.ts`, and `reflect/SKILL.md` now name the user cache and the reflect additions. With them, the `pstack` forked total grows from 2,071 to 2,241 lines in the same 57 files (`bootstrap.ts` 11 to 158, `watch-pr/cli.ts` 106 to 117, `reflect/SKILL.md` 11 to 23). His commits do not touch `tools/substitutions.json` or any of this fork's forked skill files. His `tools/upstream.json` pin is still `ca782ed`, 25 commits behind this fork's `398a438`, so this fork's pin stood through the merge.

The upstream pin moves from `398a438` to `4d76584`, still v0.15.50. The range has 14 commits, and none touches `pstack/`. They add the Publer, Apero, and BILL third-party plugins, rename the Salesforce plugin's display name twice, and remove the Salesforce Headless 360 plugin, which no component of this port carries. Measured with `bun tools/sync.mjs pstack 4d76584`: 547 files unchanged, 57 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `4d76584`. The sync read a local shallow fetch of the pinned and target commits through `PSTACK_UPSTREAM_CLONE`, as in 0.1.53.

## 0.1.53 - merge pstack-claude 2188f95 (0.9.163 to 0.9.166) and sync to upstream 398a438 (v0.15.50): bundled PR-feedback and activity readers, duplicate check names in cloud verdicts

Users get these changes from pstack-claude. `/get-pr-comments` now collects a PR's inline comments, reviews, and discussion with one bundled reader, `scripts/feedback.mjs`. It keeps parent review IDs, replies, thread status, and original line references, and `--hunk COMMENT_ID` returns the diff hunk of one comment. The skill links each action to the feedback behind it and checks branch requirements before it says a review blocks the merge. `/what-did-i-get-done` resolves the requested period to calendar dates and reads it with a bundled reader, `scripts/activity.mjs`, which selects your non-merge commits by author email and local author date in your timezone and returns subjects, body excerpts, and revert targets. In a Claude Code cloud session, `watch-pr` now reports `BLOCKER` when two GitHub Apps publish checks with the same name and either one fails. A later pass from the other app used to hide the failure and report `READY`. The MiniMax installer copies the plugin to a temporary directory and moves it into place when the copy is complete, so an interrupted first install can be retried. On Pi, a failed project-root lookup is retried, so a session started in a subdirectory picks up the project's model settings after `git init` in a parent directory. When a Pi agent cannot launch after its worktree was made, Pi records the error and removes the new worktree and branch when they are clean. With `pi agent host: orca`, the next run of a worktree agent whose `worktree create` gave up reuses the workspace Orca made anyway. With `pi agent host: t3`, a worktree agent whose thread reports no checkout now says so, and `stop_agent` waits at most 1 second for the thread's checkout. The Pi test copy under `plugins/` also overrides `minimatch` to 11.0.10 and `ws` to 8.23.1 for the 2026-12-01 advisories. That copy is for tests only. Skill text from upstream does not change in this release.

This release merges pstack-claude through `2188f95`, his releases 0.9.163, 0.9.164, 0.9.165, and 0.9.166:

- `696741d` Override minimatch and ws in the Pi test copy for the 2026-12-01 advisories (#599), taken whole.
- `98155c2` Pi: reuse the workspace a lost Orca worktree create made, say when T3 reports no checkout, and wait 1 s after a stop (#598), taken whole.
- `778edce` Fork registry: fetch upstream once, authenticated, for every sync call (#600), taken whole.
- `c3b83a3` Release 0.9.163 (#602), taken except its version numbers and its `CHANGES.md` heading.
- `3089f16` Fork registry: fetch a pinned commit by SHA when the upstream clone lacks it (#603), taken whole.
- `5794575`, `0395d6b`, `3b5ec63`, and `b5e28c9`, four Dependabot bumps of CI actions (#604, #606, #607, #605), taken whole.
- `0da985e` fix(installer): publish complete MiniMax plugin copies (#609), taken whole.
- `67d42f9` fix(generator): keep override-sheet fences inside their step (#611), taken whole.
- `c4fa9db` fix(pi): retry failed project root lookups (#613), taken whole.
- `418847c` fix(pi): settle worktrees when a child cannot launch (#610), taken whole.
- `3956091` fix(sync): use repository paths for sync decisions (#612), taken whole.
- `d893a3f` fix(watch-pr): preserve independent checks in cloud verdicts (#608), taken whole.
- `c5c8417` feat(get-pr-comments): collect review context in code (#614), taken except its version numbers and its `CHANGES.md` heading.
- `43d1312` feat(what-did-i-get-done): select authored changes by local date (#615), taken except its version numbers and its `CHANGES.md` heading.
- `2188f95` release: 0.9.166 documents six fixes (#618), taken except its version numbers and its `CHANGES.md` heading.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.163` to `0.9.166` headings. The merge conflicted only in the version line of the eleven manifests and `VERSION`, and in `CHANGES.md`. This fork's side stood in all of them, and nothing else of his was dropped. His `get-pr-comments` and `what-did-i-get-done` changes fork two `cursor-team-kit` skills, which both sides pin at `e46364b`, so his translation stands. They add two `policy` entries to `tools/forks.json`, with his `since` values `0.9.164` and `0.9.165`. His commits do not touch `tools/substitutions.json` or any of this fork's forked skill files. His `tools/upstream.json` pin is still `ca782ed`, so this fork's newer `43fc4fd` stood through the merge.

The upstream pin moves from `43fc4fd` to `398a438`, still v0.15.50. The range has eight commits, and none touches `pstack/`. They add the Reddit and lemlist third-party plugins and move the Xero plugin to a hosted MCP server, which no component of this port carries. Measured with `bun tools/sync.mjs pstack 398a438`: 547 files unchanged, 57 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched, and the `pstack` forked total stays 2,071 lines in 57 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `398a438`. The anonymous clone of `cursor/plugins` stalled for more than 20 minutes on this run, so the sync read a local shallow fetch of the four pinned commits through `PSTACK_UPSTREAM_CLONE`, which his #600 added.

## 0.1.52 - merge pstack-claude abedb40 (0.9.162): Antigravity's SessionStart hook on Windows

Users get these changes from pstack-claude. Antigravity's SessionStart hook now launches on Windows with the default Git for Windows PATH. The `hooks.json` command still runs `./hooks/session-start.sh agy` under `sh`, which reads the rest of the line as a comment. Under `cmd.exe`, the failed launch is hidden and a git alias runs the same script with the `sh` that Git for Windows bundles, so the routing instruction and its opt-outs reach a Windows `agy` session too. CI checks that launch through `cmd.exe`. A full Windows `agy` session is untested. The test copy of Pi under `plugins/` now overrides `cross-spawn` to 7.1.0, which fixes GHSA-ghv9-86vm-4v8m there. That copy is for tests only, and your own Pi install keeps the `cross-spawn` it ships until Pi releases a fix. Skill text from upstream does not change in this release.

This release merges pstack-claude through `abedb40`, his release 0.9.162. That release also credits #583 and #590, which 0.1.51 merged before he released them:

- `640f942` Override cross-spawn to 7.1.0 in the Pi test copy (#596), taken whole.
- `3e40893` Antigravity: run the SessionStart hook on Windows (#594), taken whole.
- `abedb40` Release 0.9.162 (#597), taken except its version numbers and its `CHANGES.md` heading.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.162` heading. The merge conflicted only in the version line of the eleven manifests and `VERSION`, and in `CHANGES.md`. This fork's side stood in all of them, and nothing else of his was dropped. His commits change port machinery, the generated `hooks.json`, `docs/reference.md`, and the Pi test copy's `package.json` and `bun.lock`. They do not touch `tools/substitutions.json`, `tools/forks.json`, or any skill file. His `tools/upstream.json` pin is still `ca782ed`, so this fork's newer `43fc4fd` stood through the merge. That pin is already the newest `cursor/plugins` commit, so this release syncs nothing from upstream, and `bun tools/sync.mjs pstack 43fc4fd --dry-run` reports nothing to merge or conflicted.

## 0.1.51 - merge pstack-claude 70d1501 and sync to upstream 43fc4fd (v0.15.50): Antigravity without plugin agents, host-made worktrees on Pi

Users get these changes from pstack-claude. On Antigravity, `agy-tools.md` now routes every subagent role through Antigravity's built-in `self` and `research` agents, because Antigravity bills custom and plugin agents at four times the standard Gemini quota rate ([antigravity-cli#1890](https://github.com/google-antigravity/antigravity-cli/issues/1890)). `pstack:poteto-agent` reads `poteto-mode/SKILL.md` on `self`, or on `research` for read-only work, `pstack:comment-sicko` reads `poteto-mode/references/agents/comment-sicko.md` on `self`, and the two `thermos` reviewers read their review skills on `research`. `open-pstack --only agy` and the README recipe now install a staged copy of `plugins/pstack` without its top-level `agents/` directory, at `pstack-agy` beside the `pstack` copy. On Pi with `pi agent host: t3` or `pi agent host: orca`, the host now opens every agent, `readonly: true` and worktree agents included, and makes the checkout of an agent with `isolation: "worktree"` itself. T3 Code makes the thread's checkout from the session thread's commit, and Orca makes a child workspace from the parent's `HEAD` and opens the agent's tab there. The result and `list_agents` name the checkout's path and branch. When the host cannot make the checkout or open the agent, the agent fails with the host's or git's error instead of falling back to a local process. With `pi agent host: t3`, a message sent while `stop_agent` ends the agent is reported as not delivered, and a steer that T3 Code has not answered after ten kill graces returns an error instead of being resent once the run ends. In `/statechart`, the skill text and `references/render.md` are shorter and clearer, and the skill's list of proof-tree outcomes now names `Open goal`, which the command already wrote. The commands and their output do not change.

This release merges pstack-claude through `70d1501`. Neither commit is in a release of his yet. His `CHANGES.md` lists both above his `0.9.161` heading.

- `b9ad502` Pi: open every T3 Code and Orca agent in its host, and let the host make its worktree (#590), taken whole.
- `70d1501` Antigravity: route subagents to built-in self and research, and install without plugin agents (#583), taken whole, with the README resolved to this fork's install from a clone.

The merge conflicted in `CHANGES.md` and `README.md`. This fork's side stood in `CHANGES.md`, and this entry stands in for his two unreleased paragraphs. In `README.md`, both conflicts were in the install text, which this fork rewrote to install from a clone of `rinti/pstack-rinti` instead of from npm. The staged-copy paragraph keeps this fork's clone and `git pull` wording and adds his sentence that Antigravity gets a copy without `agents/` at `pstack-agy`. The Antigravity recipe keeps this fork's `git clone https://github.com/rinti/pstack-rinti` and `cd pstack-rinti` lines and takes his staging lines, which copy `plugins/pstack` to a temporary directory, remove `agents/`, install that copy, and remove the directory. Nothing was dropped from his side but the `michael-denyer/pstack-claude` clone lines. `installer/lib/bundle.mjs` merged without a conflict. His new `exclude` option of `stagePlugin` sits beside this fork's unlink of a dangling `pstack.old-<pid>` symlink from 0.1.50, which stays. His commits do not touch `tools/substitutions.json`, `tools/forks.json`, or any forked skill file. His `tools/upstream.json` pin is still `ca782ed`, so this fork's newer `75a9d08` stood through the merge.

The upstream pin moves from `75a9d08` (v0.15.49) to `43fc4fd` (v0.15.50). The range has three commits, and one touches `pstack/`:

- `eb55343` docs(pstack): tighten statechart skill prose (#1389)

The other two add the ShopBack plugin's OAuth client, which no component of this port carries. Measured with `bun tools/sync.mjs pstack 43fc4fd`: 545 files unchanged, 57 forked and untouched, 38 excluded, 2 updated, and nothing merged or conflicted. The updated files are `skills/statechart/SKILL.md` and `skills/statechart/references/render.md`, which the port has not forked. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. This fork's own forks are untouched. The forked total stays 2,071 lines in 57 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `43fc4fd`.

## 0.1.50 - merge pstack-claude 35b86ed (0.9.161) and sync to upstream 75a9d08: watch-pr --head, babysit in cloud sessions

Users get these changes from pstack-claude. `watch-pr` takes `--head <sha>`, the commit just pushed to the PR's branch. For about 2 seconds after a push, GitHub still reports the previous head with that head's merge state and checks, so a watch started then could report a conflict the push had already resolved. With `--head`, the watcher retries until GitHub reports the pushed commit, and the Babysit playbook passes it after a push. The standalone `babysit` skill now works in a Claude Code cloud session, where `gh pr view`, `gh pr checks`, and `gh pr ready` fail with a GraphQL refusal. There it reads status from `watch-pr --status-only` over REST, reads comments, reviews, and CI logs with the REST commands in `cloud-session-pr-reads.md`, and marks a PR ready through the proxy's `ccr/ready_for_review` route. On Pi with `pi agent host: orca`, an Orca structured worker and the Pi in Orca's chat panel now open agents in Orca tabs too, and each tab's title carries the agent's id. A message sent while `stop_agent` ends an orca agent is now reported as not delivered. With `pi agent host: t3`, a steer that T3 Code does not answer gives up after ten kill graces, 50 seconds by default, instead of holding the run until `stop_agent`. On Pi, the session-start mandate names its skills by the bare names that Pi's skill catalog lists. `open-pstack --only` with a value that has no ids now exits 2, and staging replaces a broken symlink where the plugin copy goes. Skill text from upstream does not change in this release.

This release merges pstack-claude through `35b86ed`, his release 0.9.161 and the two test fixes after it:

- `653b879` Pi: bound a T3 steer's request, and say a late steer came after pstack stopped following the run (#584), taken whole.
- `fc2dc38` Point the standalone babysit skill at watch-pr and REST reads in a Claude Code cloud session (#577), taken whole.
- `8d95a13` Pi: title an orca agent's tab with its id, and take no steer during stop_agent (#585), taken whole.
- `ab11630` Reject empty --only values and replace a broken symlink when staging the plugin (#581), taken whole, with one change of this fork's on top. Staging renames a broken symlink at the destination to `pstack.old-<pid>` and then removes it with `rmSync(..., { force: true })`. Node 24.10.0, this machine's default, leaves a dangling symlink in place there, while Node 20, Node 22, and the Node 24.22.1 that his CI runs remove it. His new test `staging replaces a broken symlink at the destination` therefore failed here on the leftover `pstack.old-<pid>` link. `installer/lib/bundle.mjs` now unlinks that entry itself when it is a symlink, and the installer tests pass on Node 24.10.0 and 22.19.0. A later merge that takes his side of this file brings the failure back on Node 24.10.
- `119aa25` Pi: name the session-start mandate's skills by their bare names (#587), taken whole.
- `13e4e99` Let watch-pr wait for the commit just pushed with --head (#588), taken whole, with its `tools/forks.json` reason for `playbooks/babysit.md` merged with this fork's.
- `6e46db7` Pi: open orca agents from an Orca structured worker or chat panel (#586), taken whole.
- `c0f0cfa` Release 0.9.161 (#589), taken except its version numbers and its `CHANGES.md` heading.
- `3981719` Pass the stop grace to T3Child.end in the T3 tests (#592), taken whole.
- `35b86ed` Bind the T3 test fake to 127.0.0.1 (#593), taken whole.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.161` heading. The merge conflicted in the version line of the eleven manifests and `VERSION`, in `CHANGES.md`, and in the `tools/forks.json` reason for `poteto-mode/playbooks/babysit.md`. This fork's side stood in the version lines and `CHANGES.md`. Both sides had extended the `babysit.md` reason, so the merged reason keeps his `--head` sentence and this fork's `pstack-rinti` clause on review findings. In `babysit.md` itself, his `--head` sentence merged beside this fork's bug-class and pre-existing-finding rules without a conflict. His other commits change port machinery, the runtime mappings under `poteto-mode/references/`, and the port-only `babysit` skill. They do not touch `tools/substitutions.json` or any other forked skill file of this fork's. His `tools/upstream.json` pin is still `ca782ed`. This fork's `4d5593e` is newer and stood through the merge.

The upstream pin moves from `4d5593e` to `75a9d08`, still v0.15.49. The range has five commits and none touches `pstack/`. They add the ShopBack and Ploid third-party plugins and revert the Jobber plugin, which no component of this port carries. Measured with `bun tools/sync.mjs pstack 75a9d08`: 547 files unchanged, 57 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule or `tools/forks.json` change. The forked total rises from 2,034 to 2,071 lines in 57 files, from the 37 lines his `--head` change adds to the forked `watch-pr/cli.ts`, `policy.ts`, and `types.ts`. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `75a9d08`.

## 0.1.49 - sync to upstream 4d5593e (v0.15.49), Lean 4 proofs in /statechart

Users get Lean 4 proof charts in `/statechart`. Give it a `.lean` file and a theorem name, and it elaborates the file once and writes `lemmas.mmd`, a chart of which lemmas the theorem uses, and `proof.mmd`, the theorem's proof tree. Both are in plain English by default. The tree shows each claim, its new assumptions, the lemmas it calls, and whether it is proven, an unproven gap (`sorry`), a failing step, or depends on a gap. `report.md` keeps the full hypotheses, tactic scripts, and axiom list. The command exits 1 on a `sorry`, a failing step, an open goal, unchecked native code such as `native_decide`, or a custom axiom, and 0 on a closed proof that rests only on Lean's standard axioms. A `--view` module can relabel and group lemmas and branches for a reader who does not know Lean, but it can never hide or recolor a gap, a failing step, native code, or a custom axiom. `--tactics` puts the raw tactic lines back in the tree boxes. The file must pin Lean `v4.34.1`, which the command finds through `LEAN_SYSROOT`, `PATH`, or a `mise` install. TLA+ models work as before. `render.md` gives the Pele colors for the new chart classes, and `/poteto-help` and the slash-command table in `docs/reference.md` describe the wider skill.

This release merges nothing from pstack-claude. He has no commit after `8ac3143`, which 0.1.48 merged.

The upstream pin moves from `b7b93c3` (v0.15.48) to `4d5593e` (v0.15.49). The range has one commit:

- `4d5593e` feat(pstack): add Lean 4 proof compilation to /statechart (#1366)

Measured with `bun tools/sync.mjs pstack 4d5593e`: 455 unchanged, 38 excluded, 88 added, 4 updated, 2 merged, nothing conflicted. No denylist token was hit, and the sync needed no substitution rule. The added files are the Lean compiler under `skills/statechart/scripts/lean/`, with its `Extract.lean` extractor, its passes, frontends, and backends, its tests under `scripts/test/lean-*.test.ts`, and the ten-case test corpus under `scripts/test/lean-corpus/`. The updated files are `statechart/SKILL.md`, `statechart/references/render.md`, `statechart/scripts/worker.ts`, and `statechart/scripts/test/pipeline.test.ts`. The two merged files kept their forks without a conflict. In `skills/statechart/scripts/statechart.ts`, upstream's new Lean argument parsing and worker arguments merged beside the port's `windowsHide` on the detached worker and janitor. In `skills/poteto-help/SKILL.md`, upstream's new `/statechart` routing row merged beside the port's routing changes. Both `why` entries still hold, and `tools/forks.json` does not change. This fork's own forks are untouched. The forked total stays 2,034 lines in 57 files. The statechart tests pass on this machine, except the 18 live Lean tests, which skip when `LEAN_SYSROOT` is unset.

The new `lean/run.ts` passes the whole environment to `lean`, `lake`, and `mise`, and several of the new Lean files name a local `key`. The plugin directory's scanner reads both shapes as a credential forward, as `tests/directory-scan.test.mjs` records. That test checks only the files the scan verified, so it passes. This fork leaves the new files as upstream wrote them, because the scanner forks are pstack-claude's port machinery. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `4d5593e`.

## 0.1.48 - merge pstack-claude 8ac3143

Users get these changes from pstack-claude. On Pi, a `pi agent host: orca` line in the sheet runs each agent as an interactive `pi` in its own tab of the session's Orca workspace, when the session runs in an Orca terminal, so you can watch the agent and type into it. With `pi agent host: t3`, a message that T3 Code queues or starts as a new turn now reaches the agent's thread once instead of being sent again as a resume, and a resumed session cancels an agent whose launching Pi exited while `delegate_task` was in flight. With `pi agent host: hc`, `/pstack-agents` on Windows reports an agent as finished when its run ends, stopping an hc agent there runs `hc kill`, and a resumed session ends an agent whose launching pi's pid now belongs to another process. On OMP, pstack reads its skills through `skill://` URLs, so a restricted `~/.omp` no longer makes every skill read ask for approval or fail in a headless subagent. On Antigravity, the todolist maps to `update_steps`, with the `todo.md` checklist kept beside it for the verbatim playbook steps and skip lines. On Codex, `codex-tools.md` says that session pickup, `eval`, and `automate-me` read Codex's own rollouts, and it puts the Autopilot program store under the Git common directory. Skill text from upstream does not change in this release.

This release merges pstack-claude through `8ac3143`, his releases 0.9.159 and 0.9.160:

- `241422b` Pi: finish hc agents on Windows (#565), taken whole.
- `9246a68` Map the Antigravity todolist to update_steps (#575), taken whole.
- `6d25df6` Release 0.9.159 (#576), taken except its version numbers and its `CHANGES.md` heading.
- `b15f9d8` Read pstack skills through skill:// URLs on OMP (#572), taken whole.
- `917e265` Pi: take a queued or started T3 steer once, and cancel a T3 launch Pi left unanswered (#566), taken whole.
- `3ff0cac` Map Codex transcript lookup and the Autopilot program store in codex-tools.md (#538), taken whole.
- `3f92b29` Pi: run agents in Orca terminal tabs with a pi agent host: orca sheet line (#571), taken whole.
- `8ac3143` Release 0.9.160 (#580), taken except its version numbers and its `CHANGES.md` heading.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.159` and `0.9.160` headings. The merge conflicted only in the version line of the eleven manifests and `VERSION`, and in `CHANGES.md`. This fork's side stood in each. His commits change only port machinery and the runtime mappings under `poteto-mode/references/`, not `tools/substitutions.json`, `tools/forks.json`, or any forked skill file, so every rule and fork entry of this fork's stands. His `tools/upstream.json` pin is still `ca782ed`. This fork's `b7b93c3` is newer and stood through the merge, and it already equals upstream's newest commit, so this release runs no upstream sync. `bun tools/sync.mjs pstack b7b93c3 --dry-run` reports 459 unchanged, 57 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted.

## 0.1.47 - merge pstack-claude 1ab6b82, sync to upstream b7b93c3 (v0.15.48)

Users get these changes from pstack-claude. `watch-pr` reports a merge conflict (exit 2) at once when GitHub marks the current head as conflicting and has reported no checks for it, in the default watch, `--queued-stack`, and `--status-only`. Before, it waited for checks that would never run. A status read now retries when either merge field changes between its two reads, except a field whose first value was unknown. On Pi, a `pi agent host: t3` line in the sheet runs each agent without a worktree as a T3 Code child thread when the session runs inside T3 Code. Worktree agents, `readonly: true` agents, and agents at the depth limit stay local processes. Outside T3 Code the line has no effect. With `pi agent host: hc`, a resumed session now ends an agent whose launching pi died before its pid was recorded. On Codex, skills pass `model` and `reasoning_effort` to `spawn_agent` only when its exposed schema has each field, and the Reasoning effort paragraph of every skill now says so. `codex-tools.md` maps `wait_agent` and `interrupt_agent` semantics, and it says how to save a resume checkpoint under the `workspace-write` sandbox. The repo also gets a gitleaks secret scan in CI and in the pre-commit hooks. Skill text from upstream does not change in this release.

This release merges pstack-claude through `1ab6b82`, his releases 0.9.156, 0.9.157, and 0.9.158:

- `2f6de89` ci: bump hashgraph-online/ai-plugin-scanner-action from 1.2.816 to 1.2.817 (#552), taken whole.
- `460ecf1` Map Codex agent wait and interrupt semantics (#551), taken whole.
- `eca10ca` Pi: find an hc agent's terminal on restore when its pid was never recorded (#553), taken whole.
- `08e8285` Gate Codex spawn model and reasoning_effort on the exposed schema (#548), taken whole. It changes the generated Reasoning effort paragraph, so this fork's forked `arena`, `interrogate`, and `poteto-mode` skills get the new Codex sentence. Their own changes are untouched.
- `bc62fe7` Release 0.9.156 (#556), taken except its version numbers and its `CHANGES.md` heading.
- `a3edd28` Document how Codex saves resume checkpoints under workspace-write (#557), taken whole.
- `4b809ea` Release 0.9.157 (#558), taken except its version numbers and its `CHANGES.md` heading.
- `c4ff74b` Pi: run agents as T3 Code child threads with a pi agent host: t3 sheet line (#554), taken whole.
- `039a757` Keep read-only and depth-limit agents off the T3 host (#564), taken whole.
- `2a06e4b` Release 0.9.158: report known PR conflicts without waiting for checks (#561), taken except its version numbers and its `CHANGES.md` heading. Its rewrite of the `watch-pr/policy.ts` fork's `why` in `tools/forks.json` stands.
- `1ab6b82` Add gitleaks secret scanning (#562), taken whole.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.156` to `0.9.158` headings. The merge conflicted only in the version line of the eleven manifests and `VERSION`, and in `CHANGES.md`. This fork's side stood in each. His pin, `ca782ed`, is older than this fork's `41e4009`, and the two hold the same pstack text, so this fork's pin stood and no skill file conflicted. His commits do not change `tools/substitutions.json`, so every rule of this fork's stands, and every fork entry that names pstack-rinti is untouched.

The upstream pin then moves from `41e4009` to `b7b93c3`, still v0.15.48. The range has no pstack commits. Its commits add and then revert the `third_party` Nooks plugin and add the `third_party` folk plugin, which no component of this port carries:

- `dc2202b` feat(third_party): add the Nooks plugin
- `b96ec1e` Merge pull request #1345 from cursor/add-nooks-plugin
- `6929017` Revert "feat(third_party): add the Nooks plugin"
- `b1fbf4b` Merge pull request #1346 from cursor/revert-1345-add-nooks-plugin
- `fd72763` feat(third_party): add the folk plugin
- `b7b93c3` Merge pull request #1349 from cursor/cursor/add-folk-plugin-87f8

Measured with `bun tools/sync.mjs pstack b7b93c3`: 459 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule, and this fork's own forks are untouched. The forked total is 2,034 lines in 57 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `b7b93c3`.

## 0.1.46 - merge pstack-claude 103a68d, sync to upstream 41e4009 (v0.15.48)

Users get three Codex fixes from pstack-claude. The `SessionStart` routing hook now also runs when a chat is forked, so a fork loads the routing instruction and honours `session hook: off` as a new session does. Codex asks to review the hook again, as after every update. The Codex mapping names Codex's native agent roles: `general-purpose` maps to `default` and exploration maps to `explorer`, a reviewer that should see only its brief is spawned with `fork_context: false` or `fork_turns: "none"`, each writer gets its own worktree because `spawn_agent` has no isolation argument, and `request_user_input` is used only where the mode and client deliver it. Codex ignores `user-invocable: false`, so it listed all 24 `principle-*` leaves in its skill catalog. The generator now writes an `agents/openai.yaml` with `policy.allow_implicit_invocation: false` into every principle leaf, and the Codex mapping gives the path to read a leaf by. `figure-it-out` and `typescript-best-practices` name principle leaves, so they now carry the Codex, GitHub Copilot, and Antigravity mapping preambles. Skill text from upstream does not change in this release.

This release merges pstack-claude through `103a68d`, his releases 0.9.154 and 0.9.155:

- `d97205a` Replace every wildcard in the Pi typecheck paths test (#534), taken whole.
- `595c0ca` Add Scorecard and dependency review workflows (#532), taken whole.
- `b2f7b9e` Run Codex session routing when a chat is forked (#542), taken whole.
- `734e473` Map Codex agent roles, isolation, and structured questions (#540), taken whole. Its Codex paragraph in `docs/reference.md` conflicted with this fork's. His stands: the `[features] multi_agent = true` block is gone, because current Codex enables subagents by default, and the sentence names `architect` again where this fork had written `swarm` since 0.1.33.
- `e5adc4f` Keep principle leaves out of Codex's implicit skill list (#544), taken whole.
- `e7570a0` Release 0.9.154 (#546), taken except its version numbers and its `CHANGES.md` heading.
- `103a68d` Sync to upstream ca782ed (v0.15.48): add /reframe (#547), taken in part. His `skills/reframe/SKILL.md` and his `/reframe` row in `poteto-help` equal what 0.1.45 already shipped. His `/reframe` row in `docs/reference.md` replaces this fork's wording, beside this fork's `/sharpen` row, and his Muse note says 68 skills where this fork's said 67. His `NOTICE.md` row is not taken, because this fork's row already credits `/reframe` at `2dd5c0c`, the commit that added it. His version numbers and his `CHANGES.md` heading are not taken.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.154` and `0.9.155` headings. The merge conflicted in the version line of the eleven manifests and `VERSION`, in `CHANGES.md`, `NOTICE.md`, and `README.md`, in four places in `docs/reference.md`, and in the `pstack` pin of `tools/upstream.json`. His pin, `ca782ed`, is newer than this fork's `005d8f6` and stood. The two pins hold the same pstack text, so no skill file conflicted. His commits change neither `tools/substitutions.json` nor `tools/forks.json`, so every rule and fork entry of this fork's stands.

The upstream pin then moves from `ca782ed` to `41e4009`, still v0.15.48. The range has no pstack commits. Its two commits add the `third_party` Jobber plugin, which no component of this port carries:

- `6f31f0e` feat(third_party): add the Jobber plugin
- `41e4009` Merge pull request #1337 from djiang-jq/djiang/add-jobber

Measured with `bun tools/sync.mjs pstack 41e4009`: 459 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule, and this fork's own forks are untouched. The forked total is 2,015 lines in 57 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `41e4009`.

## 0.1.45 - sync to upstream 005d8f6 (v0.15.48), add /reframe

Users get `/reframe`, a new skill for when you can't name what you're building. It starts from your files and your own words. If your description could name more than one problem, it lists the two or three it could be, with the sign that tells each apart, and picks the likeliest. Then it gives 8 to 12 expert terms ranked by how much each would change what you build, each tied to the part of your description it names and to a real project whose link it opened and checked. It borrows terms from 2 or 3 neighboring fields that solved the same problem under other names, says where each analogy breaks, and rewrites your description with the new words. `/poteto-help` routes to it, and `docs/reference.md` lists it and now counts 68 skill directories, 44 of them public.

This release merges nothing from pstack-claude. He has no commit after `66181d3`, which 0.1.44 merged.

The upstream pin moves from `7a58391` (v0.15.46) to `005d8f6` (v0.15.48). The range has two pstack commits:

- `2dd5c0c` feat(pstack): add /reframe to learn the expert words for what you're building (#1324)
- `9e278fe` feat(pstack): have /reframe list the problems a vague description could be (#1326)

Its other commits change the `third_party` X, FreshBooks, and Campfire plugins, which no component of this port carries: `cdd05a9`, `1b8319c`, `0631889`, `3b74881`, `ffec83b`, `96af3b7`, `04cfc0f`, and `005d8f6`.

Measured with `bun tools/sync.mjs pstack 005d8f6`: 458 unchanged, 38 excluded, 1 merged, 1 added, nothing updated or conflicted. No denylist token was hit, and the sync needed no substitution rule. The added file is `skills/reframe/SKILL.md`. The derive step drops upstream's `disable-model-invocation: true`, as it does for `/sharpen` and `/in-your-own-words`. The merged file is `skills/poteto-help/SKILL.md`: upstream's new `/reframe` row in the routing table merged beside the port's fork without a conflict, and the fork's `why` still holds. This fork's own forks are untouched, and `tools/forks.json` does not change. The forked total is 2,015 lines in 57 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `005d8f6`. `NOTICE.md` credits `/reframe` to upstream `2dd5c0c`, and the Muse manifest lists it.

## 0.1.44 - merge pstack-claude 66181d3

Users get three changes from pstack-claude. In a Claude Code cloud session, whose GitHub proxy refuses GraphQL, `watch-pr` now reads the PR over REST instead of stopping with exit 7. At the first refusal it switches to a reader that gets the PR's facts, review threads, and checks over REST, and any partial read is a query error, so it cannot report ready. The babysit and shipping playbooks say the watcher still reports status there; `ship-pr` still needs GraphQL, so Shipping still stops at merge-ready in a cloud session. On OpenCode 2, the plugin registers the four bundled agents as subagents under their Claude Code names, such as `pstack:poteto-agent`, so a skill's `subagent_type` works without entries in `opencode.json`. On Windows, `open-pstack` caret-escapes each argument it passes to a `.cmd` or `.bat` harness shim, so a path with `%NAME%` in it reaches the harness unchanged.

This release merges pstack-claude through `66181d3`, his releases 0.9.152 and 0.9.153:

- `4104a31` Register pstack's bundled agents in the OpenCode plugin (#524), taken whole.
- `1b335d9` Release 0.9.152 (#527), taken except its version numbers and its `CHANGES.md` heading.
- `f3b4ac4` Escape harness shim arguments for cmd.exe, %NAME% included (#528), taken whole. It merged without touching this fork's `rinti/pstack-rinti` harness list.
- `e78f3a6` Read PRs over REST in watch-pr when a cloud session refuses GraphQL (#529), taken whole. Its one-line edit to `babysit.md` merged beside this fork's bug-class and pre-existing finding sentences, which stand.
- `66181d3` Release 0.9.153 (#530), taken except its version numbers and its `CHANGES.md` heading.

Every manifest keeps this fork's `0.1.x` version. His `tools/upstream.json` pin is still `0b46ec3`. This fork's `7a58391` is newer and stood through the merge, and it already equals upstream's newest commit, so this release runs no upstream sync. `bun tools/sync.mjs pstack 7a58391 --dry-run` reports 458 unchanged, 57 forked and untouched, 38 excluded, and nothing updated, merged, or conflicted.

## 0.1.43 - merge pstack-claude 81603a4

Users get five changes from pstack-claude. `watch-pr` now reports an Actions workflow that failed at startup, before it created a run, as failing CI. Before, such a head read as clean. In a Claude Code cloud session, where GitHub refuses GraphQL, `fix-ci` reads a head's check runs and commit statuses over REST, and the shipping playbook stops at merge-ready and reports the limit. The list reads in `cloud-session-pr-reads.md` now ask for 100 rows a page and pass `--paginate --slurp`, where before they returned only the first 30 rows. Whether the cloud proxy serves a second page is untested. `setup-pstack` names the runtimes where `PSTACK_SESSION_HOOK=off` works, instead of claiming it works on all of them. On Pi, the extension reads a project's committed `.claude/pstack-models.md`, as Claude Code does, including its `pi agent host: hc` line. The repo also gains `open-pstack`, his installer, which finds the agent harnesses on `PATH` and runs each one's README recipe. In this fork it runs from a clone and installs this fork.

This release merges pstack-claude through `81603a4`, his releases 0.9.148 to 0.9.151 and one unreleased change:

- `4837724` Surface Actions startup failures in watch-pr (#484), taken whole.
- `414e488` Read a project's committed pstack-models.md on Pi, as on Claude Code (#506), taken whole. Its `tools/forks.json` reason for `setup-pstack/SKILL.md` conflicted with this fork's, which names the `codex:<model>` entries. The merged reason keeps his "there and on Pi" and this fork's `pstack-rinti` clause.
- `8d69186` Release 0.9.148 (#511), taken except its version numbers and its `CHANGES.md` heading.
- `fdfe687` Add open-pstack, an npm and Homebrew installer for every harness (#510), taken in part. The installer's harness list named his repository and his `pstack-claude` marketplace, so `tests/installer.test.mjs`, which pins that list to the README's install commands, failed against this fork's `rinti/pstack-rinti` README. This fork points `installer/lib/harnesses.mjs`, `installer/package.json`, and the test's expected commands at `rinti/pstack-rinti` and `pstack@pstack-rinti`. The `open-pstack` package on npm and Homebrew is still his and installs pstack-claude, so the README drops his `npx`, `npm install -g`, and `brew` commands and runs the installer from a clone instead: `node installer/bin/open-pstack.mjs`. This fork publishes no npm package. The `Release npm` workflow he adds runs on a `v*` tag push and needs npm trusted publishing, which this fork has not set up. `docs/reference.md` still names his npm package and tap.
- `313512e` Release 0.9.149 (#513), taken except its version numbers and its `CHANGES.md` heading.
- `de6a854` Scope PSTACK_SESSION_HOOK claims in setup-pstack to the runtimes that read it (#499), taken whole.
- `6b63a37` Release 0.9.150 (#514), taken except its version numbers and its `CHANGES.md` heading.
- `231feff` Point shipping and fix-ci at the cloud-session REST reads (#515), taken whole.
- `36b090e` Release 0.9.151 (#517), taken except its version numbers and its `CHANGES.md` heading.
- `b26c2b0` Paginate the cloud-session list reads and link babysit's pointers (#519), taken whole.
- `8d2d4bf` Paginate the cloud-session commit statuses read (#521), taken whole.
- `45da1de` Link poteto-mode's bugbot-triage pointer (#522), taken whole. In `babysit.md` its link conflicted with this fork's bug-class and pre-existing finding sentences on the same line. The merged line has his link and keeps both of this fork's sentences.
- `2755973` Run the open-pstack CLI tests on Windows (#523), taken whole.
- `81603a4` Read the Pi agent host from the project sheet and ask git once per directory (#525), taken whole except its `CHANGES.md` paragraph, which has no release heading yet. This entry describes it.

Every manifest keeps this fork's `0.1.x` version, and the generator now also stamps it into `installer/package.json`. His `tools/upstream.json` pin is still `0b46ec3`. This fork's `7a58391` is newer and stood through the merge, and it already equals upstream's newest commit, so this release runs no upstream sync.

Measured with `bun tools/sync.mjs pstack 7a58391 --dry-run`: 458 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. The forked total is 2,014 changed lines in 57 files, and this fork's own forks are kept.

## 0.1.42 - merge pstack-claude d4a3f16

Users get four changes from pstack-claude. With a `pi agent host: hc` line in the sheet, and a Pi session running inside herdr-core, the Pi `agent` tool runs each child as an interactive `pi` in its own `hc` terminal, where the user can watch it and type into it. Without the line, or outside herdr-core, the RPC path is unchanged. On Pi and Codex, `reflect` copies an edited pstack skill to a folder that runtime loads: `.pi/skills/<skill>/` or the Pi agent directory's `skills/` folder on Pi, and `.agents/skills/<skill>/` or `${CODEX_HOME:-~/.codex}/skills/<skill>/` on Codex. Before, it wrote to Claude Code's folders. On OpenCode, `reflect` reads the whole session through `opencode session export`. When `watch-pr` exits 7 with `graphql-refused` in a Claude Code cloud session, the babysit playbook points the agent at the REST reads in `cloud-session-pr-reads.md`.

This release merges pstack-claude through `d4a3f16`, his release 0.9.147:

- `b1b9f18` Restyle the pstack overview to match agent-formal-verify (#502), taken whole.
- `889230d` Read the OpenCode session for reflect through opencode session export (#501), taken whole.
- `02f3546` Name the REST reads for a PR in a Claude Code cloud session (#497), taken whole. Its `tools/forks.json` reason for `babysit.md` conflicted with this fork's, which names the bug-class and pre-existing finding rules. The merged reason keeps both: his `graphql-refused` sentence comes first, then this fork's `pstack-rinti` sentence. The playbook text itself merged clean.
- `ec1e2a3` Map reflect's copy destinations to Pi's and Codex's skill folders (#498), taken whole.
- `e90ef30` Pi: run agents in herdr-core terminals with a pi agent host: hc sheet line (#447), taken whole.
- `fc7f021` Expect the resolver's model in the live Pi panel test (#504), taken whole.
- `d4a3f16` Release 0.9.147 (#505), taken except its version numbers and its `CHANGES.md` heading.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.147` heading. His `tools/upstream.json` pin is still `0b46ec3`. This fork's `7a58391` is newer and stood through the merge, and it already equals upstream's newest commit, so this release runs no upstream sync.

Measured with `bun tools/sync.mjs pstack 7a58391 --dry-run`: 458 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. The forked total stays at 2,034 lines in 57 files, and this fork's own forks are untouched.

## 0.1.41 - sync to upstream 7a58391 (v0.15.46)

Users get no change in behavior. This release only moves the upstream pin, so the next sync starts from upstream's newest commit.

This release merges nothing from pstack-claude. He has no commit after `97d2ba2`, which 0.1.40 merged.

The upstream pin moves from `792440e` to `7a58391`, still v0.15.46. The range has no pstack commits. Its four commits change the `third_party` Tailscale and Gong plugins, which no component of this port carries:

- `0b69428` tailscale: say the bot computer reaches tailnet hosts by full name only and split DNS needs nothing turned on.
- `878486c` tailscale: look up a 100.x address's full name with tailscale_check_host before using it on the bot computer.
- `ec5dbf8` Merge pull request #1305 from cursor/eliu/tailscale-guide-bot-computer
- `7a58391` gong: fix logo

Measured with `bun tools/sync.mjs pstack 7a58391`: 458 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule, and this fork's own forks are untouched. The forked total stays at 2,034 lines in 57 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `7a58391`.

## 0.1.40 - merge pstack-claude 97d2ba2, sync to upstream 792440e (v0.15.46)

Users get four fixes from pstack-claude. `watch-pr --expect-app <slug>` names a GitHub App that runs the repository's CI, so the watcher waits on that app's queued check suite with no runs instead of reading it as clean CI. The ready proof and status rows list each suite the watcher did not count as `queuedWithoutRuns`. In a Claude Code cloud session, where the GitHub proxy refuses GraphQL, `watch-pr` stops with exit 7 on its first read and reports a `graphql-refused` failure, where it retried for minutes before. `docs/reference.md` says that `watch-pr` and `ship-pr` need GraphQL and how to read the PR over REST instead. `PSTACK_SESSION_HOOK=off` turns routing off where no user sheet survives between sessions, such as a Claude Code cloud session: `session-start.sh` and `session-start.ps1` check the variable before the sheet, and `setup-pstack` and `poteto-help` say so. On OMP, `reflect` writes an edited pstack skill to OMP's skill folders, and on every runtime it says before approval that the edited copy is a separate skill that pstack's routing can keep bypassing.

This release merges pstack-claude through `97d2ba2`, his release 0.9.146:

- `ed29cc8` Map reflect's copy destinations to OMP's skill folders (#489), taken whole.
- `37db305` Stop watch-pr on the first read when a Claude Code cloud session refuses GraphQL (#488), taken whole.
- `6904a7c` Add --expect-app so watch-pr waits on a CI app's queued check suite (#492), taken whole.
- `278d485` Turn routing off with PSTACK_SESSION_HOOK=off where no user sheet survives (#491), taken whole. Its `tools/forks.json` reason for `setup-pstack/SKILL.md` conflicted with this fork's, which names the `codex:<model>` offers. The merged reason keeps both: his sentence about `PSTACK_SESSION_HOOK` follows this fork's `pstack-rinti` clause. The skill text itself merged clean.
- `97d2ba2` Release 0.9.146 (#493), taken except its version numbers and its `CHANGES.md` heading. Its `reflect` sentence, its `github.ts` fix, its test, and its `tools/forks.json` reason for `reflect/SKILL.md` merged clean.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.146` heading. His `tools/upstream.json` pin is `0b46ec3`. This fork's `aaeb0ea` was newer and stood through the merge.

The upstream pin moves from `aaeb0ea` to `792440e`, still v0.15.46. The range has no pstack commits. Its five commits add the `third_party` Sabre Developer Hub plugin and update the Google Docs, Sheets, and Slides icons. No component of this port carries those paths:

- `1db2314` feat(third_party): add the Sabre Developer Hub plugin
- `d42aff0` Merge pull request #1307 from cursor/add-sabre-developer-hub-plugin
- `874541b` google-docs: use Google's current Google Docs icon (#1312)
- `e75af4d` google-sheets: use Google's current Google Sheets icon (#1313)
- `792440e` google-slides: use Google's current Google Slides icon (#1314)

Measured with `bun tools/sync.mjs pstack 792440e`: 458 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule, and this fork's own forks are untouched. The forked total is 2,034 lines in 57 files, up from 1,959 because his watch-pr changes grow the forked `github.ts`, `policy.ts`, and `types.ts`. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `792440e`.

## 0.1.39 - merge pstack-claude ce7df68

Users get four fixes and one new runtime. On Codex, the SessionStart hook finds the plugin from its own path when `CLAUDE_PLUGIN_ROOT` is not in its environment, so a Codex 0.170.0 session no longer prints `SessionStart Failed`. When a PR already has reported checks, `watch-pr` verifies the head and the run count before it decides that a check suite is covered, and each failed or pending row that the check-suites read supplied carries `source: "check-suites"` in the verdict JSON. The suite lookup requires GitHub CLI 2.48 or later, and a CLI that rejects `--slurp` now exits 7 at once with an upgrade instruction, where it retried for about 12 minutes before. `check-playbooks.mjs` reads a setext heading and an ATX heading with a tab after its `#` run as headings. On native Windows, the `taskkill` that `/statechart`'s janitor runs opens no console window. DeepSeek Harness (DSH) can run pstack as a skills-only install through the shared `~/.agents/skills/` path, with [`dsh-tools.md`](plugins/pstack/skills/poteto-mode/references/dsh-tools.md) as its mapping. DSH gets no native bundle, SessionStart hook, or role sheet.

This release merges pstack-claude through `ce7df68`, his releases 0.9.144 and 0.9.145:

- `52fc63b` List every supported runtime in the bug report form (#482), taken whole.
- `79a6243` Find the Codex SessionStart plugin from the hook's own path (#485), taken whole.
- `25128ed` Treat setext and tab-separated headings as headings in check-playbooks (#478), taken whole.
- `1cadabb` Verify and attribute watch-pr check suite evidence; release 0.9.144 (#486), taken except its version numbers. Its `watch-pr` code, the new port-only `check-suites.ts` and `head-checks.ts`, its tests, and its `tools/forks.json` reasons for `fakes.test-helper.ts`, `github.ts`, `policy.ts`, `render.ts`, and `types.ts` merged clean.
- `946a30c` Add skills-only DeepSeek Harness support (#429), taken whole. The README's shared install commands keep this fork's `rinti/pstack-rinti` clone URL.
- `ce7df68` Sync to upstream 0b46ec3 (v0.15.46): statechart reads TLC's \r\n line ends, release 0.9.145 (#480), taken in part. 0.1.38 had already synced the same upstream commits, so most of his statechart text was here and merged as equal.

Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.144` and `0.9.145` headings.

Where his sync and 0.1.38 differed, the merge settled it this way:

- `statechart/scripts/kill.ts` conflicted, because both sides added the file. 0.1.38 took upstream's file as it was. He forks it so that `taskkill` starts with `windowsHide`, because the detached janitor that calls it has no console of its own, and his `tests/statechart-windows-hide.test.mjs` requires that. The merge takes his file and his `tools/forks.json` entry for it.
- `statechart/scripts/frontends/messages.ts` did not conflict. He still carries the fork that drops the `\r` from each line there and still declares it. 0.1.38 removed that fork as absorbed, because upstream's `splitLines` now drops the `\r` in every reader that feeds the message reader, and upstream's own `test/messages.test.ts` covers Windows line ends. The file stays equal to upstream and has no `tools/forks.json` entry.
- The rule in `tools/substitutions.json` that removes poteto-mode's Gemini-seat sentence takes his form, which matches upstream's current wording only. This fork's wider form from 0.1.38, which also read the old cap wording, goes. Both derive the same text at the pin.
- The `tools/forks.json` reason for `statechart.ts` takes his shorter wording.
- His `tools/upstream.json` pin is `0b46ec3`. This fork's `aaeb0ea` is newer and stands, as do the `aaeb0ea` pin in `docs/reference.md` and the upstream install link in `README.md`.

This release syncs nothing new from upstream. The pin was already at `aaeb0ea` (v0.15.46), the newest cursor/plugins commit. The four commits between his `0b46ec3` and `aaeb0ea` change the `front` plugin only, so both pins hold the same pstack text.

Measured with `bun tools/sync.mjs pstack aaeb0ea --dry-run`: 458 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. `kill.ts` is the one new fork. The forked total goes from 1,976 lines in 56 files to 1,959 lines in 57 files, because #486 moved suite code out of the forked `github.ts` and `policy.ts` into port-only files. This fork's own forks are untouched.

## 0.1.38 - sync to upstream aaeb0ea (v0.15.46)

Users get upstream's own native Windows support for `/statechart`, which replaces the port's. The port has run `/statechart` on Windows since Michael's 0.9.116, through forks of five files. Upstream now does the same work its own way, so those forks go and the port runs upstream's code. The command's janitor is now `janitor.ts` on every platform, where macOS and Linux used a `/bin/sh` loop, and it kills the worker's process group through the new `kill.ts`, with `taskkill` on Windows. TLC's `\r\n` line ends are split where each line is read, its output is UTF-8 on every platform, and mise and java run with hidden windows. The skill says how to run the command with Node on native Windows, where the POSIX launcher script does not run.

This release merges nothing from pstack-claude. He has no commit after `412990b`, which 0.1.37 merged.

The upstream pin moves from `50b3a32` (v0.15.44) to `aaeb0ea` (v0.15.46). The range has two pstack commits:

- `dd24b670` chore(pstack): run the Gemini panel seat at gemini-4-neon-xhigh (#1284)
- `0b46ec39` fix(pstack): run /statechart on native Windows and read TLC's \r\n line ends (#1292)

Its other four commits change the `front` plugin, which no component of this port carries.

`dd24b670` reaches no user. The port's panels hold no Gemini seat, and its defaults come from `models.json`. In `arena` the new slug derives to the same port text. In poteto-mode the sentence on a Gemini seat now reads "A Gemini seat runs at `gemini-4-neon-xhigh` unless its line names another level.", so the rule that removes that sentence now reads both the old cap and the new wording. `setup-pstack` conflicted in two hunks again, on the paragraph that moves old Gemini panel entries, now to `gemini-4-neon-xhigh`, and on the budget step. As in 0.1.36, the port's sheet never held a Gemini default and the port replaces the budget step, so the port's text stands in both hunks and this fork dropped upstream's two changes.

`0b46ec39` conflicted in four statechart files, each with one of Michael's Windows forks:

- `janitor.ts` was a port-only file, the Windows janitor. Upstream added its own at that path, so the port takes upstream's.
- `run.ts` takes upstream's removal of `killGroup`, which moved to `kill.ts`. Michael's `taskkill` branch in it is absorbed. His `childEnv` fork for the plugin directory's scanner stays.
- `statechart.ts` takes upstream's janitor, spawned on every platform, and its TEMP and TMP variables, which absorb that part of Michael's fork. The port still hides the windows of the detached worker and janitor, which upstream does not.
- `test/messages.test.ts` takes upstream's form. Upstream's new test reads Windows line ends as Michael's did, on another corpus spec, so his test is absorbed.

`frontends/messages.ts` did not conflict, but upstream's new `splitLines` drops the `\r` in every reader that feeds it, so Michael's fork that dropped it there is absorbed and the file takes upstream's form.

Measured with `bun tools/sync.mjs pstack aaeb0ea`: 459 unchanged, 56 forked and untouched, 38 excluded, after the conflicts above were resolved. No substitution rule is new. The rule that removes poteto-mode's Gemini-seat sentence widens to the new wording. `tools/forks.json` drops the entries for `frontends/messages.ts` and `test/messages.test.ts`, and the reasons for `run.ts` and `statechart.ts` lose their absorbed clauses. This fork's own forks are untouched. The forked total goes from 2,009 lines in 58 files to 1,976 lines in 56 files. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `aaeb0ea`.

## 0.1.37 - merge pstack-claude 412990b, sync to upstream 50b3a32 (v0.15.44)

Users get one fix: `watch-pr` no longer calls a fork PR ready while its Actions workflows wait for maintainer approval and another app, such as a CLA bot, has reported a passing check. GitHub gives a gated workflow a check suite with no runs, so no check read showed it, and the watcher read the other app's check alone as clean CI. Before the watcher counts a head's CI as clean or absent, it now reads the head's check suites. Beside reported checks, a suite with no runs that waits for approval, or an Actions suite that has not started, counts as a check. A suite waiting for approval is a failed `ACTION_REQUIRED` check, so the watcher stops with exit 4, and a suite still running is a pending check it waits on. A run that a later run of the same workflow replaced does not count. On a head with no reported checks, a gated suite now shows as that failed check on the first read, where 0.1.36 reported a retried query failure that ended in exit 7 after about 12 minutes.

This release merges pstack-claude through `412990b`, his release 0.9.143:

- `412990b` Block watch-pr on approval-gated Actions beside other checks (#473), taken except its version numbers. Its `watch-pr` code, tests, and `tools/forks.json` reasons for `fakes.test-helper.ts`, `github.ts`, `policy.ts`, and `types.ts` merged clean. Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his `0.9.143` heading.

His `tools/upstream.json` pin stays at `2f87c85`. This fork's newer `e58dd04` stands until the sync below moves it.

The upstream pin moves from `e58dd04` to `50b3a32`, still v0.15.44. The range has no pstack commits. Its two commits rename the `third_party/quickbooks-online` plugin to Intuit QuickBooks and update the cursor/plugins README for it. No component of this port carries those paths:

- `171fccb` feat(quickbooks-online): rename to Intuit QuickBooks, refresh description, logo, and category
- `50b3a32` Merge pull request #1291 from djiang-jq/djiang/intuit-quickbooks

Measured with `bun tools/sync.mjs pstack 50b3a32`: 455 unchanged, 58 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule and no `tools/forks.json` change, and this fork's own forks are untouched. The forked total stays at 2,009 lines. The upstream pin in `docs/reference.md` and the upstream Claude Code install link in `README.md` now name `50b3a32`.

## 0.1.36 - merge pstack-claude 3d9cc3f, sync to upstream e58dd04 (v0.15.44)

Users get Michael's reviewed translation of upstream's shorter skills in place of the one this fork wrote in 0.1.33, and three fixes. `watch-pr` no longer reads a fork PR whose CI waits for maintainer approval as a repository with no checks, so it cannot call such a PR ready with CI never run. `check-playbooks.mjs` accepts a project playbook anchored on `opening-a-pr.md` or `babysit.md`, which have no numbered steps: each paragraph and list item counts as a step, and poteto-mode's Project playbooks paragraph says so. On OMP, generated project skills go to `.omp/skills/`. From the translation, `/architect` again asks to compare accepted deviations with the saved sketch before each implementation unit closes, poteto-mode keeps a skipped playbook step in the todolist as a `skip: <reason>` line, points the bot-review trigger at the triage rubric, and runs a second opinion on a model from another family. A role runs above xhigh only when the sheet sets that level on the role's line or on the `default effort` line.

This release merges pstack-claude through `3d9cc3f`, his releases 0.9.140, 0.9.141, and 0.9.142:

- `e9db3a5` ci: bump hashgraph-online/ai-plugin-scanner-action from 1.2.815 to 1.2.816 (#465), taken whole.
- `e36d113` Sync to upstream 2f87c85 (v0.15.43): shorter skills, worker.md, one-file how, why, and reflect (#467), taken in part. See below.
- `c944321` Stop watch-pr reading approval-gated fork CI as no CI (#460), taken whole. Its `tools/forks.json` reason for `watch-pr/github.ts` merged clean.
- `dbc378f` Anchor playbook changes on paragraphs when a base has no numbered steps (#468), taken whole.
- `139a9bf` Write generated project skills to .omp/skills/ on OMP (#469), taken whole.
- `3d9cc3f` Release 0.9.142 (#471), taken except its version numbers. Every manifest keeps this fork's `0.1.x` version, and this entry stands in for his three `0.9.x` headings.

`e36d113` translates the same upstream commit, `2f87c85`, that this fork translated on its own in 0.1.33. No pstack commit lies between his pin `2f87c85` and this fork's `35a9094`, so the two translations cover the same upstream text. The merge takes his, because his was reviewed, and keeps this fork's own forks on top of it: Codex seats in `arena` and `setup-pstack`, converging review rounds in `interrogate`, the bug-class and pre-existing rules in the Babysit playbook, the `## Revert` heading in the Opening a PR playbook and in `worker.md`, and the tautological-test rules in `principle-test-behavior-not-implementation` and in poteto-mode's principle summary. The `tools/upstream.json` pin keeps this fork's newer `35a9094` until the sync below moves it.

What this fork kept from its own 0.1.33 translation, where his differs:

- poteto-mode keeps trivial mechanical edits on the worker model, the `feature, refactoring` default, where he reads the `swarm workers` line. It keeps the sentence that Autopilot-full stops at merge-ready and the operator clicks every merge, which his text no longer has. The focused-fix exception still skips the **why** skill as well as **architect**. These three are in the `tools/forks.json` reason of `poteto-mode/SKILL.md` that this fork must keep, so the reason now holds his clauses and these.
- The bug-fix playbook's focused-fix exception and comment-sicko still name `why` alone, since upstream took `how` out of the bug-fix steps. `poteto-help` says the Playbooks section lists every playbook, since the list is names only now. These merged clean.
- `codex-session-effort.mjs` keeps this fork's filter for Node 22's `node:sqlite` warning (0.1.26), and `watch-pr/github.test.ts` keeps its deleted-fork fixture row, which its `tools/forks.json` reason names again.

What this fork dropped in favour of his translation:

- `skills/why/references/epistemics.md` and the `tools/forks.json` entry for `skills/why/SKILL.md` that pointed at it. He deletes the file with upstream and puts its human-rulings rule inline in `recall` and the Session pickup playbook.
- Nineteen substitution rules of this fork's that rewrote the same upstream sentences his rules rewrite. His rules stay. This fork's `composer-` denylist token stays, since no rule of his denies a bare `composer-` slug.
- Wording of this fork's in poteto-mode: "No spawn raises a role above xhigh" becomes his rule above, the sentence that Claude Code sets fast mode for the whole session goes, and the Babysit playbook says "the watcher" and "review-bot comments".
- The Opening a PR playbook's sentence that a delegate's children do not inherit its brief. Upstream never had it, and he dropped it from his fork.
- This fork's removal of the X05 session-scratchpad row from `docs/pi-equivalence.md`. His row stays with the wording "No skill names a scratchpad.", and `tests/pi-equivalence.test.mjs` counts 61 rows again.

His merge also brings back two forks of his that 0.1.33 had dropped: `architect/SKILL.md`, with the deviation rule and the platform mapping lines, and `multi-phase-plan.md`, which resolves the driver skill through the Non-negotiables.

The upstream pin moves from `35a9094` (v0.15.43) to `e58dd04` (v0.15.44). The range has one commit:

- `e58dd04` chore(pstack): route the Gemini seat to Gemini 4 Neon (#1283)

Nothing reaches users from it. The port's panels hold no Gemini seat, and its defaults come from `models.json`. In `arena` and poteto-mode the new slug derives to the same port text. In poteto-mode the sentence capping a Gemini seat dropped its ", its top slug" clause, so the rule that removes that sentence now takes the clause as optional. `setup-pstack` conflicted in two hunks: upstream's new paragraph that moves old `gemini-4-*` panel entries to `gemini-4-neon-high`, and its reworded budget step. The port's sheet never held a Gemini default and the port replaces the budget step, so the port's text stands in both hunks and this fork dropped upstream's two changes.

Measured with `bun tools/sync.mjs pstack e58dd04`: 455 unchanged, 38 excluded, 1 conflicted (`skills/setup-pstack/SKILL.md`, 2 hunks), nothing updated, merged, added, or deleted. The forked total goes from 1,871 lines in 57 files to 1,941 lines in 58 files, from the merge. The upstream pin in `docs/reference.md` and the harness link in `README.md` now name `e58dd04`.

## 0.1.35 - sync to upstream 35a9094 (v0.15.43)

Users get nothing new. This release only moves the upstream pin, so the port stays level with `cursor/plugins`. No skill text, script, or default changes.

This release merges nothing from pstack-claude. He has no commit after `f1209c0`, which 0.1.34 merged.

The upstream pin moves from `93b916d` to `35a9094`, still v0.15.43. The range has no pstack commits. Its twelve commits add `third_party/item`, `third_party/hq`, `third_party/fiscal-ai`, `third_party/createos`, and `third_party/lmty`, and list them in the root `README.md` and `.cursor-plugin/marketplace.json`. No component of this port carries any of those paths:

- `a82d841` feat(third_party): add the Item plugin
- `7eedb25` Merge pull request #1264 from cursor/add-item-plugin
- `fc996a0` feat(third_party): add the HQ plugin
- `4fed385` feat(third_party): add the Fiscal.ai plugin
- `e27df34` Merge pull request #1263 from cursor/add-hq-plugin
- `47c419d` feat(third_party): add the CreateOS plugin
- `603ac52` Merge branch 'main' into add-fiscal-ai-plugin
- `244c476` Merge pull request #1262 from cursor/add-createos-plugin
- `3845497` Merge branch 'main' into add-fiscal-ai-plugin
- `5692c3d` Merge pull request #1275 from cursor/add-fiscal-ai-plugin
- `d823b2d` feat(third_party): add the LMTY plugin
- `35a9094` Merge pull request #1269 from cursor/add-hospitable-plugin

Measured with `bun tools/sync.mjs pstack 35a9094`: 456 unchanged, 38 excluded, nothing updated, merged, added, deleted, or conflicted. The forked total stays at 1,871 lines in 57 files. No substitution rule and no `tools/forks.json` entry changes. The upstream pin in `docs/reference.md` now names `35a9094`.

## 0.1.34 - merge pstack-claude f1209c0, sync to upstream 93b916d (v0.15.43)

Users get a worktree audit that reports more of what a cleanup would lose, a Pi extension that checks a retained agent worktree is still its own before it resumes or removes it, a project playbook checker that accepts more frontmatter, and GPT-6.2 defaults on Codex. No skill text from upstream changes.

This release merges pstack-claude through `f1209c0`, his release 0.9.139:

- `f1209c0` Fix worktree cleanup, Pi resume, and playbook validation, and update GPT-6.2 defaults (#464), taken whole.
  - `worktree-audit.mjs` counts ignored files inside initialized submodules, which the superproject's status leaves out. It reads the trunk and every branch tip from one `git ls-remote` call and compares each local branch with the tip origin advertises, so a branch deleted or advanced on origin no longer reads from a stale tracking ref. The Worktree cleanup playbook names the `git submodule foreach` command that lists those ignored paths.
  - Pi writes an owner marker into the private Git directory of each agent worktree it creates. A resumed agent, and its cleanup, refuse a worktree whose marker is missing or names another owner, so a reused path cannot redirect them. A session record from before this release has no marker and is matched by its recorded branch.
  - `check-playbooks.mjs` accepts YAML comments and a block list under `extends`, skips fenced examples, and checks each quoted anchor against one bundled step, not against the playbook as a whole.
  - Codex defaults move to `gpt-6.2-sol` for the general and worker roles and `gpt-6.2-astra` for `strongest judgment`, and the default Codex panel is `gpt-6.2-astra`, `gpt-6.2-sol`, `gpt-6.1-terra`, `gpt-6-luna`. On Pi's two OpenAI providers, the extension uses those models when the session's model registry lists them and keeps the table's IDs when it does not. A `pi models` line in the override sheet still wins.

The merge conflicted in the version line of the ten manifests, `VERSION`, and `CHANGES.md`, where this fork's `0.1.x` line and entries stay, and in the Codex model bullets of `skills/poteto-mode/references/codex-tools.md`. Those bullets are stamped from `plugins/pstack/models.json`. The generator rewrote them with his GPT-6.2 slugs and this fork's panel list, which has not named `architect` since 0.1.33. His new `why` for `skills/poteto-mode/playbooks/worktree-cleanup.md` in `tools/forks.json` merged clean.

This fork's own Codex seat examples in `README.md` and `skills/arena/SKILL.md` still name `codex:gpt-6.1-sol` and `codex:gpt-6-astra`. A `codex:<model>` entry passes the slug to the Codex CLI as written, so the examples stay valid and the defaults above do not touch them.

The upstream pin moves from `e1cc031` to `93b916d`, still v0.15.43. The range has no pstack commits. Its seven commits add `third_party/rillet`, `third_party/strava`, and `third_party/expensify`. No component of this port carries any of those paths:

- `2b37a9c` feat(third_party): add the Rillet plugin
- `1d4b071` feat(third_party): add Strava plugin
- `60355cf` Merge pull request #1267 from cursor/minu/plugin-strava
- `063c642` feat(third_party): add Expensify plugin
- `536a335` Merge pull request #1268 from cursor/minu/plugin-expensify
- `505b8b8` Merge branch 'main' into add-rillet-plugin
- `93b916d` Merge pull request #1230 from cursor/add-rillet-plugin

Measured with `bun tools/sync.mjs pstack 93b916d`: 456 unchanged, 57 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule and no `tools/forks.json` change of its own, and this fork's Codex seats, converging review rounds, bug-class and pre-existing rules, `## Revert` section, and tautological-test rules are untouched. The forked total stays at 1,871 lines. The upstream pin in `docs/reference.md` now names `93b916d`.

## 0.1.33 - sync to upstream e1cc031 (v0.15.43)

Users get much shorter skills. `/architect` is two paragraphs: trace what the change touches, sketch two shapes, pick the one with one owner per piece of state, and run `/arena` for a large or contested design. `/reflect` reads the transcript in the session and presents accepted, rejected, and backlog findings; it no longer spawns three reviewers and a synthesizer. `/unslop`, `/technical-writing`, the principle skills, and the Non-negotiables, Subagents, and reply sections of `/poteto-mode` say the same things in fewer words, and the playbook list is a line of names. Every subagent kickoff now opens with `Read <path>/worker.md before anything else.`, and the new `skills/poteto-mode/worker.md` holds the operator's standing rules for a worker: the bar in the kickoff is the whole bar, no question tools, PRs open ready for review, and the PR title and body shape. The Orchestrate playbook is gone. The Multi-phase plan playbook is five steps with no plan skeleton, so its checker `check-plan.mjs` is gone too. The override sheet loses three roles: `architect runners`, `reflect tooling`, and `reflect judgment, divergent, synthesizer`. A sheet that still has those lines stays valid, every reader ignores them, and the next `/setup-pstack` run drops them.

This release merges nothing from pstack-claude. He has no commit after `a12b047`, which 0.1.31 merged.

The upstream pin moves from `bf0c7cd` (v0.15.42) to `e1cc031` (v0.15.43). The range has one commit:

- `2f87c85` feat(pstack): shorter skill texts, worker.md, and Opus-first routing capped at xhigh (#1249)

Measured with `bun tools/sync.mjs pstack e1cc031`: 437 unchanged, 38 excluded, 17 updated, 2 merged, 1 added, 7 deleted, 17 conflicted. The forked total goes from 2,000 lines in 61 files to 1,871 lines in 57 files. The upstream pin in `docs/reference.md` now names `e1cc031`.

What this fork did not take:

- Upstream's default models and the pinned model in `poteto-agent`. Its defaults are Cursor slugs. The port's defaults live in `plugins/pstack/models.json`, which this release changes only by removing the three retired roles, and a port agent with no `model` runs on its parent's model.
- The `# defaults: 3` marker, its migration, and the three-budget step in `/setup-pstack`. The port's sheet has no marker to migrate and sets effort through `default effort` and a per-role `@level`.
- The hard xhigh cap on sheet values. Upstream writes no value above xhigh. In the port a sheet may still name `max` for a role, and `/poteto-mode` now says that no spawn raises a role above xhigh and that a role runs at max only where the sheet names it.
- Upstream's fast-slug and Gemini sentences in the Subagents section. Claude Code sets fast mode for the whole session, so a spawn changes only its effort.
- Upstream's `swarm workers` model for trivial mechanical edits, as in 0.1.32. The fork keeps those edits on the worker model.
- The vendor rule for Arena's cross-judge, as in 0.1.32. The port keeps the judge on another model family.

Forks of pstack-claude that could not coexist with upstream's new text, where upstream's text stands:

- `skills/architect/SKILL.md` and `skills/architect/references/rationale-template.md`. The fork required comparing accepted deviations with the saved sketch and rationale before each implementation unit closes. Upstream's skill no longer saves a sketch or a rationale, and it deleted the template, so the rule has nothing to attach to.
- `skills/poteto-mode/playbooks/multi-phase-plan.md`, `skills/poteto-mode/scripts/check-plan.mjs`, and `skills/poteto-mode/scripts/check-plan.test.ts`. The forks adapted the plan skeleton and its checker to the port. Upstream deleted the skeleton and the checker, so the playbook now equals upstream's and the port's `tests/check-plan.test.mjs` is gone with the checker.

Conflicts, and what each kept:

- `skills/arena/SKILL.md`: upstream's shorter runner step, with the Codex seats sentence and the port's families by model name. Upstream's own edit removed the long fallback for a rejected slug and the rule for refilling dropped seats. The Codex seats section no longer names `architect runners`. Upstream retired that line, and `/architect` now sends a large design to `/arena`, which reads `arena runners`, so a Codex seat listed there still runs.
- `skills/poteto-help/SKILL.md`: the fork's text stays, without the sentence on `skip: <reason>` steps, which upstream deleted, and with one line saying that pstack has no orchestrate skill.
- `skills/poteto-mode/SKILL.md`: upstream's new shape for the Non-negotiables triggers, Subagents, the reply section, and the playbook list. The fork's Platform Adaptation section, focused-fix exception, deploy-platform and defect-severity triggers, namespaced agent name, worker-model sentence, stop-the-abandoned-agent rule, closed-review-gate rule, prose rendering of reply items, merge-ready description of the two autopilots, project playbooks paragraph, and tautological-test sentence all stay. The per-playbook descriptions in the old list went with upstream's edit.
- `skills/poteto-mode/playbooks/autopilot-full.md`: the fork's objective in `notes.md`, program size, and hand-off at merge-ready stay, with upstream's sentence on the owner rebasing its own branch.
- `skills/poteto-mode/playbooks/autopilot-stack.md`: the fork's restack safety stays. The pointer to "Size and stacks" now names the playbook, since upstream removed that heading.
- `skills/poteto-mode/playbooks/babysit.md`: upstream's six bullets, with the fork's first-read check, merge frontier, behind-base routing, and this fork's bug-class and pre-existing sentences.
- `skills/poteto-mode/playbooks/feature.md`: the fork's worktree per delegate stays. "Comments per **Comments**" is gone, since upstream removed that section.
- `skills/poteto-mode/playbooks/opening-a-pr.md`: upstream's three paragraphs, with the fork's stop-live-agents rule and this fork's `## Revert` heading.
- `skills/poteto-mode/playbooks/shipping.md`: the fork's text stays whole, including `--match-head-commit` and the stop at merge-ready. The watcher sentence in step 5 follows upstream's shorter wording and keeps `--stack-prs`.
- `skills/poteto-mode/scripts/package.json`: the fork's typecheck through the root `tsconfig.json` stays, and `test` drops `check-plan.test.ts`.
- `skills/principle-build-the-lever/SKILL.md`: upstream's bullets, with the fork's comparison-tool controls as one bullet.
- `skills/principle-prove-it-works/SKILL.md`: upstream's shape, with the fork's three paragraphs on the success report, the process, and the predicted failure.
- `skills/principle-test-behavior-not-implementation/SKILL.md`: upstream's bullets, with this fork's watch-it-go-red rule and the constant-pin sentence.
- `skills/reflect/SKILL.md`: upstream's text. The fork's transcript finder stays as one paragraph for a session that was compacted. The two rules that kept the parent's conclusions out of the reviewer prompts are gone, since there are no reviewer prompts.
- `skills/setup-pstack/SKILL.md`: the fork's steps stay. The retired-role example names `architect runners`, `reflect tooling`, and `why investigators`, and the panel roles and the Codex seat offer no longer name `architect runners`.

Files upstream deleted, and what became of the fork's text in them: `skills/architect/references/design-red-flags.md`, `skills/architect/references/runner-prompt.md`, and the four reviewer prompts under `skills/reflect/references/` had no fork and are gone. `skills/poteto-mode/playbooks/orchestrate.md` is gone with its four substitution rules; the store path `~/.claude/orchestrate/<slug>/` stays, because Autopilot-full still writes there.

New fork: `skills/poteto-mode/worker.md` adds `Revert` to the worker's PR body headings, so a subagent's PR matches the Opening a PR playbook.

Port text that follows the new shape: the per-skill notes in each runtime's platform mapping lose the `architect` row, and the `reflect` row describes reading the transcript in the session. The mappings and `docs/pi-equivalence.md` no longer name the Orchestrate playbook, and the scratchpad row of the Pi table is gone with that playbook, the one place that mentioned a scratchpad. The driver-skill line is stamped on three playbooks, not five. `NOTICE.md`, `CONTRIBUTING.md`, the CI workflow, the Copilot script contracts, and `docs/reference.md` drop the deleted files.

Substitution rules. Nineteen new rules: one strips the `model` line from upstream's agents, one removes "and spawn `generalPurpose`, because `poteto-agent` defaults to Opus", two point Arena's default runners at the stamped Models section and keep its judge off the parent's family, three rewrite `/poteto-help` and `/poteto-mode` lines that name `cursor-team-kit` skills to the port's `deslop` skill and driver line, one sets the Eval playbook's grader to "its role's model at `medium` effort", and eleven translate the new Subagents text of `/poteto-mode`: the kickoff trigger without Project workers, full tool access, the three default bullets, the `strongest judgment` exception, the starting level under `default effort` and `session`, the xhigh ceiling for spawns, whole-session fast mode, verification on the `swarm workers` model, no Gemini sentence, and a second opinion on a different model. "Families go by prefix" widens to upstream's new sentence, and the watcher-path, `# defaults` marker, and setup-block rules follow upstream's wording. Thirty-four rules matched nothing upstream any more and are deleted, among them the old slug rules for Arena, Architect, Reflect, and `/poteto-mode`, the `hardest tasks` rename, and the Orchestrate rules.

`tools/forks.json`: the entries for `architect/SKILL.md`, `architect/references/rationale-template.md`, `poteto-mode/playbooks/multi-phase-plan.md`, `poteto-mode/scripts/check-plan.mjs`, and `poteto-mode/scripts/check-plan.test.ts` are deleted, and `poteto-mode/worker.md` is added. The `why` of `arena/SKILL.md` and `setup-pstack/SKILL.md` no longer names `architect runners`, the `why` of `reflect/SKILL.md` describes the finder paragraph, and the `why` of `poteto-mode/SKILL.md` drops what the substitution rules now carry. This fork's Codex seats, converging review rounds, bug-class and pre-existing rules, `## Revert` section, and tautological-test rules are untouched.

Tests: the two pins on Reflect's reviewer prompts are gone with the prompts, the fixtures that used a retired role use `judgment and prose` and `arena runners`, the sync test cases for deleted rules are gone, and the plugin-path case in the pre-tool-use hook test names `check-playbooks.mjs`.

## 0.1.32 - sync to upstream bf0c7cd (v0.15.42)

Users get a much shorter `/how` and `/why`. `/how` now spawns one read-only subagent that explores and explains in one pass. `/why` is one paragraph: answer from the commits and PR discussions, cite what the authors wrote, mark inferences, and say what the record does not answer. The playbooks no longer route through `how`; they say to trace the code. `/sharpen` asks the agent to prototype any choice an experiment can settle, statechart draws fixes from upstream, and the override sheet loses four roles: `how explorer`, `how explainer`, `why investigators`, and `why synthesizer`. A sheet that still has those lines stays valid, every reader ignores them, and the next `/setup-pstack` run drops them.

This release merges nothing from pstack-claude. He has no commit after `a12b047`, which 0.1.31 merged.

The upstream pin moves from `3dbd22f` (v0.15.36) to `bf0c7cd` (v0.15.42). The range has one commit:

- `bf0c7cd` feat(pstack): new default models, one-file why and how, statechart fixes, sharpen and reflect text (#1236)

Measured with `bun tools/sync.mjs pstack bf0c7cd`: 448 unchanged, 38 excluded, 13 updated, 8 merged, 1 added, 10 deleted, 8 conflicted. The forked total goes from 2,034 lines in 64 files to 2,000 lines in 61 files. The upstream pin in `docs/reference.md` now names `bf0c7cd`.

What this fork did not take:

- Upstream's new default models. Its defaults are Cursor slugs, and the port's defaults live in `plugins/pstack/models.json`, which this release changes only by removing the four retired roles.
- The vendor rule for Arena's cross-judge. Upstream now keeps the judge off the parent's vendor and counts Fable and the other Claude models as one vendor. On Claude Code the `Agent` tool spawns one vendor's models, so that rule leaves the default pool with no judge. The port keeps the judge on another model family, as before. A pool with `codex:<model>` seats could follow the vendor rule; that is a choice for a later release.
- The `# defaults: 2` marker and its migration in `/setup-pstack` and `/poteto-mode`. It replaces upstream's old default slugs in a Cursor rule. The port's defaults did not change, so its sheet has nothing to migrate.
- Upstream's `swarm workers` model for trivial mechanical edits in the Subagents section of `/poteto-mode`. `swarm workers` defaults to `opus` in the port, so the fork keeps those edits on the worker model. The fork's `why` in `tools/forks.json` names this.

Conflicts, and what each kept:

- `skills/arena/SKILL.md`: the Codex seats sentence stays, with upstream's new sentence on a family's default.
- `skills/no-comments/SKILL.md`: the fork's model line, HOLD rule, and second-report rule stay, with upstream's "trace their symbol or run `/why` on it".
- `skills/poteto-help/SKILL.md`: the fork's text stays. Upstream reworded a paragraph that pstack-claude's fork had already removed.
- `skills/poteto-mode/SKILL.md`: upstream's Subagents paragraph without `how` and `why` in the routed skills, with the fork's full tool access, Models pointers, and worker-model sentence. Upstream's sentence on panel defaults replaces the fork's "Multi-model panels" sentence.
- `skills/poteto-mode/playbooks/multi-phase-plan.md`: upstream dropped `skills/how/SKILL.md` from the appendix placeholder, and the fork's installed-plugin paths stay.
- `skills/recall/SKILL.md`: upstream's one investigator per source in step 4, with the fork's standing-rules sweep and human-rulings step.
- `skills/setup-pstack/SKILL.md`: the fork's steps stay, and the retired-role example now names `how explorer` and `why investigators`.
- `skills/statechart/scripts/test/cli.test.ts`: both imports stay, the fork's `childEnv` and upstream's new `drawn`.

Files upstream deleted, and what became of the fork's text in them:

- `skills/how/references/explorer-prompt.md`, `skills/why/references/source-playbook.md`, and the eight files under `skills/why/references/sources/` had no fork and are gone.
- `skills/how/references/explainer-prompt.md` is gone. Its fork told a lone explainer to trace the code itself, and upstream's one-pass subagent now does that.
- `skills/why/references/investigator-prompt.md` and `skills/why/references/synthesizer-prompt.md` are gone. Each carried a fork step that applied the human-rulings epistemics. That rule moves to one sentence at the end of `skills/why/SKILL.md`, a new fork. The synthesizer's link-validator URL went with its file.
- `skills/why/references/epistemics.md` is now port-only. It keeps the Claims about human decisions section, which `/recall`, the session-pickup playbook, and now `/why` cite. Upstream's own sections in it are gone, as upstream deleted them.

Port text that follows the new shape: the `how` and `why` rows in each runtime's platform mapping describe one subagent for `how` and none for `why`. The focused-fix exception in the bug-fix playbook and in `/poteto-mode` names `why` alone, since upstream took `how` out of the bug-fix steps. comment-sicko says that `/how` reads the code and `/why` reads the record. `README.md` and the `/why` row in `docs/reference.md` match.

Substitution rules. Four slug rules widen to match upstream's new wording: the default-pool sentence in Arena, "Families go by prefix", "Defaults ... for code", and the reasoning-level sentence that now names `hardest tasks`. New rules translate the vendor sentences in Arena and `/setup-pstack` to families, point Arena's "default list above" and the panel defaults in `/poteto-mode` at the stamped Models sections, rename `hardest tasks` to `strongest judgment`, remove the `# defaults: 2` text, remove the Gemini and Fable slug notes and the "Fable is its own family" sentence, and rewrite "in agent mode because readonly strips MCP access" in `/recall` to "with full tool access because a read-only subagent type strips MCP access". Four rules matched nothing upstream any more and are deleted: the Cursor MCP listing sentence, the role bullet default, the strongest-judgment slug, and the refused `composer-*` entry. The denylist gains `composer-` and the `mcps/` directory, so the two sentences without a slug fail a sync if upstream brings them back.

`tools/forks.json`: the entries for the four `how` and `why` reference files are deleted, `skills/why/SKILL.md` is added, and the `why` of `skills/poteto-mode/SKILL.md` names the worker-model sentence and the narrower focused-fix exception. This fork's Codex seats and converging review rounds are untouched.

Tests that used a retired role as a fixture now use `swarm workers`, and the sync test case for the deleted role-bullet rule is gone.

## 0.1.31 - merge pstack-claude a12b047, sync to upstream 3dbd22f (v0.15.36)

Users get no change to any skill, script, or hook. Contributors get a clearer test failure: when the copy of Pi in `plugins/` is not installed, `bun test` now names the missing install and the command that fixes it.

This release merges pstack-claude through `a12b047`. He has cut no release since 0.9.138, which 0.1.30 merged:

- `a12b047` test: name the install fix when the test copy of Pi is missing (#458), taken whole. It adds `tests/preflight.mjs` and loads it as a test preload in `bunfig.toml`. After only the root `bun install`, the tests that load the Pi extension failed with "Cannot find module '@earendil-works/pi-coding-agent'" and nothing named the cause. The preload now prints that the copy of Pi in `plugins/` is not installed and to run `bun install --frozen-lockfile --cwd plugins`, once before the first test and again after the last. It does not stop the run, so a job that loads no Pi test still passes. Both files sit outside the skill tree, so neither needs a `tools/forks.json` entry. The merge had no conflict.

The upstream pin moves from `6e359ce` to `3dbd22f`, still v0.15.36. The range has no pstack commits. Its six commits add `third_party/engine`, `third_party/squarespace`, and `third_party/runta`, and update the cursor/plugins marketplace listing and README for them. No component of this port carries any of those paths:

- `e98cb1b` feat(third_party): add the Engine plugin
- `24621db` Merge pull request #1223 from cursor/add-engine-plugin
- `c427fa1` feat(third_party): add the Squarespace plugin
- `05b4917` Merge pull request #1227 from djiang-jq/djiang/squarespace-plugin
- `1b1ed88` feat(third_party): add the Runta plugin
- `3dbd22f` Merge pull request #1229 from cursor/add-runta-plugin

Measured with `bun tools/sync.mjs pstack 3dbd22f`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule and no `tools/forks.json` change, and this fork's Codex seats and converging review rounds are untouched. The forked total stays at 2,034 lines. The upstream pin in `docs/reference.md` now names `3dbd22f`.

## 0.1.30 - merge pstack-claude 2044f18, sync to upstream 6e359ce (v0.15.36)

Users get no change to any skill, script, or hook. This release moves both pins and nothing else.

This release merges pstack-claude through `2044f18`, his release 0.9.138:

- `2044f18` Release 0.9.138 (#457), taken for its ancestry only. It changes his version number in `VERSION` and each manifest and adds a `CHANGES.md` entry, and this fork keeps its own `0.1.x` line in all of them. His entry records the worktree audit's behind and diverged REMOTE counts from #453, which his 0.9.137 entry left out. This fork merged that change as `36f4336` in 0.1.27 and recorded it there, so nothing is missing here. The merge conflicted only in `VERSION`, the version line of each manifest, and `CHANGES.md`.

The upstream pin moves from `ec56937` to `6e359ce`, still v0.15.36. The range has no pstack commits. Its two commits change one file, `third_party/rippling/.cursor-plugin/plugin.json`, which no component of this port carries:

- `3534363` docs: link Rippling's MCP setup guide from the URL variable
- `6e359ce` Merge pull request #1219 from djiang-jq/djiang/rippling-setup-link

Measured with `bun tools/sync.mjs pstack 6e359ce`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule and no `tools/forks.json` change, and this fork's Codex seats and converging review rounds are untouched. The forked total stays at 2,034 lines. The upstream pin in `docs/reference.md` now names `6e359ce`.

## 0.1.29 - merge pstack-claude f496834, sync to upstream ec56937 (v0.15.36)

`check-playbooks.mjs` now reads a project playbook's frontmatter the way YAML does, where it matched the raw text and failed valid frontmatter with the wrong error. A quoted `extends: "bug-fix"` or a one-line flow list `extends: [bug-fix, feature]` used to report an unknown base. Blanks after an opening or closing `---`, or a closing `---` at the end of the file, used to report a missing `when:` line. The script now drops one pair of matching quotes from `when` and from each `extends` item, reads a one-line flow list, and accepts both delimiter forms. A quoted `"[bug-fix]"` stays one stem, as YAML reads it, and a `when` that is empty once unquoted fails as a missing `when:` line. The script still does not read a block list under `extends:` or a trailing `# comment`.

This release merges pstack-claude through `f496834`, his release 0.9.137:

- `f496834` Read quoted and flow-list frontmatter in check-playbooks (#455), taken whole, without its version number. It changes `plugins/pstack/skills/poteto-mode/scripts/check-playbooks.mjs` and `tests/check-playbooks.test.mjs`. The script is port-only and the test sits outside the skill tree, so neither needs a `tools/forks.json` entry. The merge conflicted only in `VERSION`, the version line of each manifest, and `CHANGES.md`, and each keeps this fork's `0.1.x` line.

The upstream pin moves from `a5539b1` to `ec56937`, still v0.15.36. The range has no pstack commits. Its two commits add `third_party/paypal` and update the cursor/plugins marketplace listing and README for it. No component of this port carries any of those paths:

- `57cfb2e` feat(third_party): add the PayPal plugin
- `ec56937` Merge pull request #1217 from djiang-jq/djiang/paypal-plugin

Measured with `bun tools/sync.mjs pstack ec56937`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule and no `tools/forks.json` change, and this fork's Codex seats and converging review rounds are untouched. The forked total stays at 2,034 lines. The upstream pin in `docs/reference.md` now names `ec56937`.

## 0.1.28 - sync to upstream a5539b1 (v0.15.36): pin only

Users get no change to any skill. pstack-claude has nothing new since `36f4336` (0.9.136), which 0.1.27 merged, so this release merges none of Michael's commits.

The upstream pin moves from `5866df5` to `a5539b1`, still v0.15.36. The range has no pstack commits. Its six commits add `third_party/netsuite` and `third_party/front`, make the `third_party/gong` OAuth client optional, and update the cursor/plugins marketplace listing and README for them. No component of this port carries any of those paths:

- `6e4ac01` feat(third_party): add the NetSuite plugin
- `2eaf465` Merge pull request #1213 from djiang-jq/djiang/netsuite-plugin
- `a7c7e46` feat(third_party): add the Front plugin
- `0dda7b5` Merge pull request #1214 from djiang-jq/djiang/front-plugin
- `930deb4` gong: make the OAuth client optional so Grok Bot can register its own
- `a5539b1` Merge pull request #1216 from cursor/eliu/gong-optional-client

Measured with `bun tools/sync.mjs pstack a5539b1`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, the sync needed no substitution rule and no `tools/forks.json` change, and this fork's Codex seats and converging review rounds are untouched. The forked total stays at 2,034 lines. The upstream pin in `docs/reference.md` now names `a5539b1`.

## 0.1.27 - merge pstack-claude 36f4336, sync to upstream 5866df5 (v0.15.36)

poteto-mode now reads project playbooks from `~/.agents/playbooks/` as well as from the repository's `.agents/playbooks/`, so a playbook that extends a bundled one can apply in every repository without a copy in each. Home playbooks take the same frontmatter and changes, and when playbooks from both folders fit a task, the home folder's changes apply first. `check-playbooks.mjs` checks both folders and names a home playbook by its `~/.agents/playbooks/` path. In `worktree-audit.mjs`, the REMOTE column now shows a worktree that is behind its pushed branch as `behindN` and a diverged one as `aheadN,behindN`, where it printed `ahead0` or only the ahead count. Whether a worktree is safe is decided as before.

This release merges pstack-claude through `36f4336`, his release 0.9.136:

- `90c721f` ci: bump zizmorcore/zizmor-action from 0.8.0 to 0.8.1 (#451), taken whole.
- `950719e` ci: bump hashgraph-online/ai-plugin-scanner-action from 1.2.806 to 1.2.815 (#452), taken whole.
- `d6d7788` Read project playbooks from ~/.agents/playbooks/ too (0.9.136) (#454), taken whole, without its version number. Its `poteto-mode/SKILL.md` edit is to the project playbooks paragraph, which the file's `tools/forks.json` reason already names, so the reason is unchanged.
- `36f4336` Show behind and diverged remotes in the worktree audit (#453), taken whole.

The only conflicts were the release numbers: `VERSION` and every manifest keep this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.136` heading, which this entry summarizes. His pin (`c742dd6`) is older than this fork's, so the merge kept `63912a9`. The arena and interrogate Codex seats, the converging review rounds, and this fork's other forks are untouched.

The upstream pin moves from `63912a9` to `5866df5`, still v0.15.36. The range has no pstack commits. Its two commits add `third_party/eight-sleep`, which no component of this port carries:

- `8162a75` feat(third_party): add the Eight Sleep plugin
- `5866df5` Merge pull request #1212 from djiang-jq/djiang/eight-sleep-plugin

Measured with `bun tools/sync.mjs pstack 5866df5`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule and no `tools/forks.json` change. The forked total stays at 2,034 lines. The upstream pin in `docs/reference.md` now names `5866df5`.

## 0.1.26 - merge pstack-claude bc09365, sync to upstream 63912a9 (v0.15.36)

On Claude Code, a project can now commit its own sheet at `.claude/pstack-models.md` in the repository root, and in that repository it replaces the user's `pstack-models.md`. The SessionStart hook reads the project sheet first, so `session hook: off` in a committed sheet now turns routing off, where the hook used to read only the user's sheet. `setup-pstack` asks whether to configure the user sheet or the project sheet, writes a line in the project sheet saying it replaces the user's, and includes it from the `CLAUDE.md` at the repository root. On Pi, the `anthropic` provider's `fable` role runs `claude-fable-5-2`, where it ran `claude-fable-5-1`, and Pi 1.5.1 is the oldest supported Pi. To stay on Fable 5.1 there, add `pi models: fable=anthropic/claude-fable-5-1` to the sheet. The Pi extension's copy of the prompt-template argument splitter matches Pi 1.5.1: a quote opens only at the start of an argument, and a quote that never closes is text. On Codex, `codex-session-effort.mjs` finds the session's current rollout through `threads.rollout_path` in the state database, so after `thread/revert` it no longer reads the retired log and returns its stale effort. `worktree-audit.mjs` now reads Codex's compressed `.jsonl.zst` rollouts, so a worktree whose latest chat sits in one no longer shows an empty LAST_CHAT and reaches safe. A compressed rollout that cannot be decoded leaves LAST_CHAT unknown for every worktree, and the audit warns `transcript scan failed` with the file's path. For contributors, a malformed `substitutions.json`, `forks.json`, `upstream.json`, or `models.json` fails with a message that names the file, field, or entry, and a bare `bun test tests/` skips the installed-Pi catalog and argument checks with a warning when the installed Pi is older than 1.5.1.

This release merges pstack-claude through `bc09365`, his releases 0.9.134 and 0.9.135:

- `ba33373` fix(codex): resolve effort from the selected rollout (#432), taken whole, with one change of this fork's on top. On Node 22, loading `node:sqlite` prints `ExperimentalWarning: SQLite is an experimental feature` on stderr. His tests require the helper's stderr to be empty, so 11 of them failed on Node 22.19.0 and passed on Node 24.22.1, which his CI runs. `codex-session-effort.mjs` now drops that one warning while it loads `node:sqlite` and passes every other warning through, and the 26 tests pass on both Node versions. The file is port-only, so it has no `tools/forks.json` entry. A later merge that takes his side of this file brings the failures back on Node 22.
- `b75e971` Let a project's own pstack-models.md replace the user's sheet on Claude Code (#443), taken whole. Its `tools/forks.json` reason for `setup-pstack/SKILL.md` conflicted with this fork's: the merged reason takes his "with a committed project sheet that replaces the user's" clause and keeps the `pstack-rinti` clause on `codex:<model>` entries. His `SKILL.md` edits merged without conflict, and steps 3 and 5 keep this fork's `codex:<model>` offer and check.
- `31a859c` refactor(tools): stop exporting six generate.mjs helpers that have no importer (#446), taken whole.
- `a691bd3` feat(pi): run fable on Fable 5.2 and make Pi 1.5.1 the oldest supported Pi (0.9.134) (#445), taken whole, without its version number.
- `3d5d473` chore(pi): name the oldest supported Pi once and skip installed-Pi checks below it (#448), taken whole.
- `327448d` fix(sync,generate): name the file or entry when config has the wrong shape (#418), taken whole.
- `bc09365` fix(worktree-audit): include compressed Codex rollouts in activity checks (#425), taken whole, without its version number. This is his release 0.9.135.

The only other conflicts were the release numbers: `VERSION` and every manifest keep this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.134` and `0.9.135` headings, which this entry summarizes. His pin (`c742dd6`) is older than this fork's, so the merge kept `de8ee15`. The arena and interrogate Codex seats, the converging review rounds, and this fork's other forks are untouched.

The upstream pin moves from `de8ee15` to `63912a9`, still v0.15.36. The range has no pstack commits. Its eight commits remove `third_party/jobber` and `third_party/framer`, add and then revert `third_party/canva`, and update the cursor/plugins marketplace listing and README, which no component of this port carries:

- `5fbaaa8` remove(third_party): remove Jobber plugin
- `cd25582` Merge pull request #1207 from djiang-jq/djiang/remove-jobber-plugin
- `512c179` remove(third_party): remove Framer plugin
- `246bc50` Merge pull request #1208 from djiang-jq/djiang/remove-framer-plugin
- `2f31c08` feat(third_party): add the Canva plugin
- `1f87b07` Merge pull request #1209 from djiang-jq/djiang/canva-plugin
- `e95d5d8` Revert "feat(third_party): add the Canva plugin"
- `63912a9` Merge pull request #1210 from cursor/revert-1209-djiang/canva-plugin

Measured with `bun tools/sync.mjs pstack 63912a9`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule and no further `tools/forks.json` change. The forked total is 2,034 lines, up two from his `setup-pstack/SKILL.md` edits. The upstream pin in `docs/reference.md` now names `63912a9`.

## 0.1.25 - merge pstack-claude 42fcb61, sync to upstream de8ee15 (v0.15.36)

On GitHub Copilot, the `reflect` row of the [Copilot mapping](plugins/pstack/skills/poteto-mode/references/copilot-tools.md) now says that its transcript search takes the normal permission flow, because Copilot's session-state directory is outside the workspace and the hook approves only paths inside it. For contributors, `tools/validate-skills.mjs`, `tools/sync.mjs`, and `tools/generate.mjs` now run when their path crosses a symlink, such as a worktree under `/tmp` on macOS, where `node tools/validate-skills.mjs` used to print nothing and exit 0. The watcher's port-only test cases now live in `watch-pr/policy.port.test.ts` and `watch-pr/github.port.test.ts`, so a sync that touches upstream's `policy.test.ts` or `github.test.ts` no longer merges them again. No skill text changes.

This release merges pstack-claude through `42fcb61`. He cut no release after 0.9.133, which 0.1.23 merged:

- `09835d6` fix(tools): run validate-skills and sync when their path crosses a symlink (#439), taken whole.
- `42fcb61` test(watch-pr): move the port's own cases into port-only test files (#440), taken whole, with one line of this fork's kept. Upstream's pstack tree is the same at his pin (`c742dd6`) and this fork's, so `policy.test.ts` and `github.test.ts` take his translation of upstream's cases in place of the Prettier-wrapped one this fork wrote in 0.1.15. That drops this fork's rewrapped objects and its use of the `numbers` helper, which he moved to `github.port.test.ts`. The gh fixture case keeps this fork's deleted fork, whose head repository reads as `null`, as one fixture entry and one expected row in his one-line style, and the `tools/forks.json` reason for `github.test.ts` now names it. His reason for `policy.test.ts` replaces this fork's.

The two files now fork 65 and 22 lines from upstream, and the pstack total is 2,032. The arena and interrogate Codex seats, the converging review rounds, and this fork's other forks are untouched.

The upstream pin moves from `236e548` to `de8ee15`, still v0.15.36. The range has no pstack commits. Its six commits add `third_party/mixpanel` and `third_party/metricool`, rename `third_party/databricks-genie-one` to `third_party/databricks-genie`, and update the cursor/plugins marketplace listing and README, which no component of this port carries:

- `36f8c1a` feat(third_party): add the Mixpanel plugin
- `0bb6f37` Merge pull request #1200 from djiang-jq/djiang/mixpanel-plugin
- `62c837e` feat(third_party): add the Metricool plugin
- `1e9c3f4` Merge pull request #1201 from djiang-jq/djiang/metricool-plugin
- `62670fc` rename(third_party): Databricks Genie One to Databricks Genie
- `de8ee15` Merge pull request #1204 from djiang-jq/djiang/databricks-genie

Measured with `bun tools/sync.mjs pstack de8ee15`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, and the sync needed no substitution rule and no `tools/forks.json` change. The upstream pin in `docs/reference.md` now names `de8ee15`.

## 0.1.24 - merge pstack-claude 7e89063, sync to upstream 236e548 (v0.15.36)

The Bug fix playbook now has a [focused-fix exception](plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md#focused-fix-exception). When runtime evidence puts the cause in one subsystem, the fix keeps interfaces and state semantics, a cheap regression check exists, and no competing design remains, one delegate investigates and fixes without the `how`, `why`, and `architect` fan-out. The lead still plans, reviews, and verifies. A change to an interface, ownership, schema, migration, concurrency or transaction guarantee, or deployment or routing contract now needs `architect` even inside one function, and a fix to code that enforces a security or data-integrity invariant needs an independent correctness reviewer before merge-ready. The bug-fix reply now separates verified code, what was published, what the runtime served, and blockers, and diagnostic output prints only selected non-sensitive fields. On GitHub Copilot, both hooks now run through `sh`, so they work when VS Code's agents window drops the execute bit, and on Windows they run their `powershell` command: SessionStart runs `session-start.ps1 copilot` and PreToolUse exits 0. On Antigravity, writing and command-running subagents now go to `TypeName self`, because Antigravity loads plugin agents without a tools list as read-only. The README's privacy section now says this port has no diary reporting and how to share feedback.

This release merges pstack-claude through `7e89063`. He cut no release after 0.9.133, which 0.1.23 merged:

- `3f62beb` ci: run HOL's plugin-scanner on pull requests and pushes to main (#428), taken whole.
- `5ebc35a` Map Antigravity writing subagents to TypeName self (#433), taken whole.
- `0dcb9cc` Run Copilot hooks through sh so they work without the execute bit (#435), taken whole.
- `340961f` fix(pstack): add a focused bug-fix path and clearer handoffs (#438), taken whole. Its `tools/forks.json` reason for `poteto-mode/SKILL.md` conflicted with this fork's: the merged reason takes his focused-fix clause and keeps the `pstack-rinti` clause on tautological tests. In the README, his feedback link points at this fork's issues (`rinti/pstack-rinti`) instead of his, since a report about this install belongs here first.
- `7e89063` Give Copilot's hooks PowerShell commands for Windows (#437), taken whole.

His pin (`c742dd6`) is older than this fork's, so the merge kept `6b03002`. The arena and interrogate Codex seats, the converging review rounds, and this fork's other forks are untouched.

The upstream pin moves from `6b03002` to `236e548`, still v0.15.36. The range has no pstack commits. Its two commits add `third_party/google-analytics` and its cursor/plugins marketplace listing and README entry, which no component of this port carries:

- `b2a4925` Add the Google Analytics plugin for Grok Bot
- `236e548` Merge pull request #1199 from cursor/eliu/google-analytics-plugin

Measured with `bun tools/sync.mjs pstack 236e548`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, and no substitution rule or `tools/forks.json` change was needed for the sync. The upstream pin in `docs/reference.md` now names `236e548`.

## 0.1.23 - merge pstack-claude 0.9.133, upstream stays at 6b03002 (v0.15.36)

`worktree-audit.mjs` now checks a worktree's ancestry against `refs/remotes/origin/<trunk>`, and reads the REMOTE column's ahead count from `refs/remotes/origin/<branch>`. Before, a tag or local branch named `origin/<trunk>` won git's shorthand lookup, so the audit could report unmerged work as merged and safe. When a branch has several PRs, the audit now holds the worktree for an open one even when `gh` lists a newer closed or merged PR first. `setup-pstack`'s `SKILL.md` now covers the Claude Code path only, and every other runtime reads the sheet-path table and its own step changes in [`references/runtimes.md`](plugins/pstack/skills/setup-pstack/references/runtimes.md) first. OpenCode 2 and Antigravity setup skip the effort questions, because their subagent calls take no effort. Installed copies of the plugin now carry `LICENSE` at the plugin root, generated from the root file.

This release merges pstack-claude through `91ab921`, his release 0.9.133:

- `f34cab6` fix(worktree-audit): check ancestry against the exact remote trunk ref (#423), taken whole.
- `c6a0042` fix(worktree-audit): preserve open PR holds across matching records (#424), taken whole.
- `0040103` Move setup-pstack's per-runtime setup into references/runtimes.md (#422), taken whole. Its step 5 sentence conflicted with this fork's Codex seat check, so step 5 takes his wording, which moves the Codex `reasoning_effort` note to `references/runtimes.md`, and keeps this fork's `codex exec` check for `codex:<model>` entries. Step 3 keeps this fork's `codex:<model>` offer, which still describes the Claude Code path the file now covers. The `tools/forks.json` reason takes his `references/runtimes.md` wording and keeps the `pstack-rinti` clause.
- `8074b9f` Release 0.9.133: follow up #422-#424 (#426), taken whole, without its version number.
- `91ab921` feat(pstack): generate plugins/pstack/LICENSE and shorten the Grok smoke test's placeholder key (#427), taken whole. The generated copy carries this fork's root `LICENSE`, with the `Copyright (c) 2026 Andreas Bernacca` line.

The only other conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.133` heading, which this entry summarizes. His pin (`c742dd6`) is older than this fork's, so `tools/upstream.json` keeps `6b03002`. The arena and interrogate Codex seats, the converging review rounds, and this fork's other forks are untouched.

The upstream pin already equals the newest `cursor/plugins` commit, `6b03002`, so this run syncs nothing from upstream. Measured with `bun tools/sync.mjs pstack 6b03002 --dry-run` after the merge: 471 files unchanged, 64 forked and untouched, 38 excluded, nothing written or conflicted. No substitution rule was needed.

## 0.1.22 - sync to upstream 6b03002 (v0.15.36): pin only

Users get no change to any skill. pstack-claude has nothing new since `df9bc05` (0.9.132), which 0.1.21 merged, so this release merges none of Michael's commits.

The upstream pin moves from `2776ddd` to `6b03002`, still v0.15.36. The range has no pstack commits. Its six commits touch only `third_party/x` and the new `third_party/fitmetrics`, which no component of this port carries, and the cursor/plugins marketplace listing and README for them:

- `2101076` feat(third_party): add FitMetrics plugin
- `8ecfb19` Merge pull request #1185 from cursor/add-fitmetrics-plugin
- `fb4bf31` X MCP guide: find a contact's thread with participant_query
- `fb77aaa` X MCP guide: step-by-step playbook to find or message a contact
- `e336b83` X plugin 2.11.1: changelog for the contact playbook and the X DM send rule
- `6b03002` Merge pull request #1186 from santiagomed/cursor/x-guide-chat-lookup-f5dd

Measured with `bun tools/sync.mjs pstack 6b03002`: 471 unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, no substitution rule or `tools/forks.json` change was needed, and this fork's Codex seats and converging review rounds are untouched. The upstream pin in `docs/reference.md` now names `6b03002`.

## 0.1.21 - merge pstack-claude 0.9.132, upstream stays at 2776ddd (v0.15.36)

`resume.mjs` now ignores links inside the fenced code blocks of a resume note saved with CRLF line endings or a leading byte order mark. Before, `publish` read the links inside such a fence and failed with `does not resolve (ENOENT)`. Each runtime mapping's Model names section (`codex-tools.md`, `pi-tools.md`, `copilot-tools.md`, `muse-tools.md`, `minimax-tools.md`, `agy-tools.md`, and `grok.md`) now names only `arena`, `architect`, and `interrogate` as diverse-model panels, the skills with a `panel` role in `models.json`, where it also named `how` critics and `reflect`. The Platform Adaptation sentence in `poteto-mode/SKILL.md` now says "On GitHub Copilot" without "CLI or app".

This release merges pstack-claude through `df9bc05`, its releases 0.9.131 and 0.9.132:

- `f978a22` fix(pstack): name only the panel-tier skills as diverse-model panels, release 0.9.131 (#411), taken whole, without its version number.
- `8137fcf` Pin each Build's routing mandate copy to the base mandate (#415), taken whole.
- `e0c4081` refactor(pstack): build the diverse-model panel list from models.json (#412), taken whole.
- `a88df17` refactor(pstack): stamp poteto-mode's Platform Adaptation sentence from RUNTIMES (#413), taken whole. Its `tools/forks.json` reason for `poteto-mode/SKILL.md` conflicted with this fork's, so the entry takes his new wording and keeps the `pstack-rinti` clause on tautological tests.
- `531b9fc` Ignore links in fenced code blocks of CRLF and BOM resume notes (#416), taken whole.
- `df9bc05` Release 0.9.132 (#417), taken whole, without its version number.

The only other conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.131` and `0.9.132` headings, which this entry summarizes. His pin (`c742dd6`) is older than this fork's, so `tools/upstream.json` keeps `2776ddd`. The arena, interrogate, and setup-pstack Codex seats, the converging review rounds, and this fork's other forks are untouched.

The upstream pin already equals the newest `cursor/plugins` commit, `2776ddd`, so this run syncs nothing from upstream. Measured with `bun tools/sync.mjs pstack 2776ddd --dry-run` after the merge: 471 files unchanged, 64 forked and untouched, 38 excluded, nothing written or conflicted. No substitution rule was needed.

## 0.1.20 - merge pstack-claude 0.9.130 and sync to upstream 2776ddd (v0.15.36): new runtimes, agentic Orchestrate

pstack now installs on Kimi Code CLI, Grok Build, OMP, OpenCode 2, Antigravity, and MiniMax Code, each from this fork's `rinti/pstack-rinti` repository or `pstack-rinti` marketplace, as the README's install sections show. The Orchestrate playbook is upstream's agentic rewrite: the coordinator runs workers with the `Agent` tool and tracks the program in `~/.claude/orchestrate/<slug>/notes.md`, and the `orch` scripts are gone. `/interrogate` keeps only findings that a rerun of their command confirms, and this fork's converging review rounds sit on that shape. `/statechart` runs on Windows. The Codex prompt stubs are gone, because current Codex loads none of them, and each skill still serves its own slash command. GPT-6.1 Sol and GPT-6.1 Terra are the Codex defaults and panel. `/no-comments` and the thermos reviewers get their own model roles.

This release merges Michael's pstack-claude through 0.9.130, his releases 0.9.104 to 0.9.130. His 0.9.x version numbers are not taken.

- `706fe37` Let a pi ask tool: off sheet line hand ask_user_question to another extension, release 0.9.104 (#318), taken whole, without its version number.
- `1b01ed1` Sync to upstream ab1f702 (v0.15.35), release 0.9.105 (#319), taken in part. Its tools, tests, CI, and skill text are taken. In `interrogate/SKILL.md` this fork keeps its converging review rounds, already ported onto the new shape in `51a705a`. In `arena/SKILL.md` his new runner step is taken with this fork's Codex seat sentence added back.
- `abd512a` Hold comments on dependency and platform rules /no-comments cannot settle, release 0.9.106 (#320), taken whole, without its version number.
- `e2cbd49` Fix plan validation and release 0.9.107 (#321), taken whole, without its version number.
- `e397ed5` ci: bump zizmorcore/zizmor-action from 0.6.4 to 0.7.1 (#322), taken whole.
- `eee4144` Add a README section on how the port differs from upstream's Claude Code install (#323), taken whole.
- `53307e2` Run the statechart suite under a watchdog that prints a stall's stacks and model (#325), taken whole.
- `47c6f80` Re-run the script after bootstrap installs commander, release 0.9.108 (#327), taken whole, without its version number.
- `d9566fc` Add GPT-6.1 Terra to the Codex panel, release 0.9.109 (#328), taken whole, without its version number.
- `c121342` Use GPT-6.1 Sol for the Codex default and panel, release 0.9.110 (#329), taken whole, without its version number.
- `190fc9a` Replace GPT-6 Sol with GPT-6.1 Sol in the worker and Pi sonnet mappings, release 0.9.111 (#330), taken whole, without its version number.
- `01413a7` Give session-start.ps1 a runtime argument (#334), taken whole.
- `22b5e13` Run the Muse SessionStart hook under PowerShell on Windows, release 0.9.112 (#332), taken whole, without its version number.
- `bfaf03e` Read current Codex session effort before dispatch, release 0.9.113 (#333), taken whole, without its version number.
- `8ccb2a7` Warm up Windows PowerShell before the Windows hook tests (#338), taken whole.
- `621c9b1` Split the statechart tests across three runners (#339), taken whole.
- `7aac14b` Name the Muse plugin in setup-pstack's session hook sentence (#340), taken whole.
- `61c7e6b` Stamp the Muse SessionStart hooks from MUSE_HOOKS (#341), taken whole.
- `5851c89` Read malformed UTF-16 sheets the same way in every session hook, release 0.9.114 (#342), taken whole, without its version number.
- `fa55f4e` Warm ConvertFrom-Json before the Windows hook tests (#343), taken whole.
- `a6d77b8` Give the thermos reviewers a model role, release 0.9.115 (#348), taken whole, without its version number.
- `5138577` Run statechart on Windows, release 0.9.116 (#349), taken whole, without its version number.
- `8ecae68` Give the no-comments reviewer a model role, release 0.9.117 (#350), taken whole, without its version number.
- `6ef1c24` Name the SessionStart hook for Codex and Claude Code, release 0.9.118 (#355), taken whole, without its version number.
- `2232ce5` Say where Codex shows the hook name in the 0.9.118 entry (#356), taken whole.
- `16cc0da` Register user agents from pstack-agents under bare names (#351), taken whole.
- `7e06562` Name the starting session in a child's PI_SUBAGENT_PARENT_SESSION so permission asks reach the parent (#353), taken whole.
- `364c77d` Read a Pi agent file's effort as its default below the call (#352), taken whole.
- `7c045e5` Skip hidden user agent files, release 0.9.119 (#357), taken whole, without its version number.
- `a656d25` Read YAML-quoted values and a byte-order mark in Pi agent frontmatter (#362), taken whole.
- `6859834` Keep a Pi agent's completed record when a resume fails to launch (#363), taken whole.
- `99e0ad2` Name every agent type, user files included, in the Pi subagent_type description (#364), taken whole.
- `513c088` Name the agent file in a Pi error over its model or effort, release 0.9.120 (#365), taken whole, without its version number.
- `d035679` Drop the live panel's three-model check that the openai table fails (#369), taken whole.
- `c85a6e5` Name the agent file only in errors over its value, not a broken models.json (#370), taken whole.
- `3d56053` List each Pi agent type with its description, release 0.9.121 (#371), taken whole, without its version number.
- `9ddc784` Name the agent type in a child's system prompt so a forwarded permission ask shows it instead of "unknown" (#366), taken whole.
- `cd53ffc` Keep parentheses in bare Markdown link destinations (#368), taken whole.
- `6da5afa` Deliver agent-chosen wakeups as custom messages, not user messages (#367), taken whole.
- `c951b52` Support native Windows checkouts in the generator (#372), taken whole.
- `aa4e6fe` Release 0.9.122 (#374), taken whole, without its version number.
- `56e1663` Poll again when the statechart write-phase test's walk meets the worker's draft rename (#373), taken whole.
- `dec67d0` Sync to upstream c742dd6 (v0.15.36): agentic Orchestrate, orch scripts removed, release 0.9.123 (#376), taken whole. This fork's own `**Coordinator (this chat).** Local.` rule for `orchestrate.md` matched nothing after it, so it is deleted.
- `35d5313` Write the program objective into the store's notes.md, release 0.9.124 (#379), taken whole, without its version number.
- `56abc45` Run pstack on MiniMax Code through its Claude Code reader, release 0.9.125 (#380), taken, with the README clone pointed at `rinti/pstack-rinti`.
- `b10b942` Credit #372 in the 0.9.122 changelog entry (#377), taken whole.
- `a53c0f8` Shard the statechart tests by measured time, and time out every CI job (#378), taken whole.
- `3fc2651` Register the print-mode Ctrl-C handler beside Pi's signal-exit listener (#381), taken whole.
- `784fd17` Add the Awesome Claude Code badge to the README (#383), not taken. This fork carries no README badges, as it dropped his donation badge before.
- `8a9d851` Read Pi agent frontmatter with Pi's parseFrontmatter, release 0.9.126 (#382), taken whole, without its version number.
- `7641b0d` Serialize prompt stub frontmatter with Bun.YAML.stringify (#385), taken whole.
- `18c3c79` Inline readSnapshot's CI logic in upstream's shape (#386), taken whole.
- `c37118f` Add a pi agent tools: off sheet line for profiles that delegate through another subagent extension (#384), taken whole.
- `2dc481b` Remove the Codex prompt stubs that current Codex never loads (#388), taken whole, including the deletion of the `ketchup-video`, `sharpen`, and `statechart` stubs this fork had regenerated.
- `c12af32` Keep the verbatim playbook checklist beside the desktop app's update_plan (#389), taken whole.
- `8bce1c0` Release 0.9.127 (#391), taken whole, without its version number.
- `8919117` Add #389 to the 0.9.127 changelog entry (#392), taken whole.
- `aafd654` fix(pstack): clear the plugin directory's credential-forward hold (#393), taken whole.
- `79b36d9` Drop the pi agent tools: off prompt sentence, release 0.9.128 (#395), taken whole, without its version number.
- `fe78b6e` ci: bump zizmorcore/zizmor-action from 0.7.1 to 0.8.0 (#399), taken whole.
- `d97547d` Wait for the child's invocation record in the agents-run transcript test (#402), taken whole.
- `e66f85f` Add Antigravity (agy) native plugin support (#390), taken, with the Antigravity manifest's author and repository set to this fork and the README clone pointed at `rinti/pstack-rinti`.
- `d58d761` Release 0.9.129 (#404), taken whole, without its version number.
- `e02c723` fix(pstack): clear the directory's download-and-run warnings (#403), taken whole.
- `aa81308` Return JSON for disabled Antigravity hook (#405), taken whole.
- `ae1bacc` Add native Kimi Code plugin support (#394), taken, with `kimi.plugin.json` and the README install pointed at `rinti/pstack-rinti`.
- `2f789d9` Add native Grok Build plugin guidance (#398), taken, with the README clone pointed at `rinti/pstack-rinti`.
- `710b47e` Clarify MiniMax local plugin update safety (#401), taken whole.
- `1a245a2` Add native OMP plugin support (#396), taken, with the README install pointed at the `pstack-rinti` marketplace.
- `98e5f9c` Avoid Bun realpath stalls in macOS worktree audits (#406), taken whole.
- `26725b7` Add native OpenCode v2 plugin support (#397), taken, with the README clone and `opencode plugin` lines pointed at `rinti/pstack-rinti`.
- `5e532b4` Clarify Kimi setup model inheritance (#407), taken whole.
- `b07270c` Fix Grok setup model discovery (#408), taken whole.
- `d0731ab` Tighten deslop, how, session-pickup, and Codex transcript guidance (#400), taken whole.
- `477c077` Release 0.9.130 (#409), taken whole, without its version number.
- `d88063f` Correct Grok subagent rows against Grok's subagent guide (#410), taken whole.

Where his skill text and this fork's conflicted, his pin `c742dd6` was newer than this fork's `519d36a`, so his translation was taken and this fork's forks were put back on it. `arena/SKILL.md` takes his new runner step, which drops a seat the `Agent` tool rejects, and adds back the sentence that sends a `codex:<model>` entry to [Codex seats](plugins/pstack/skills/arena/SKILL.md#codex-seats). Arena no longer has a single-role default, so a Codex seat without `codex` on `PATH` now runs on the first `arena runners` default, which is still Opus, as the README says. `setup-pstack/SKILL.md` takes his new cross-judge sentence and keeps the `codex:<model>` offer. `poteto-mode/SKILL.md` takes his Explain the Number wording and keeps the tautological-test sentence. `interrogate/SKILL.md` keeps this fork's file, which differs from his only by the convergence rules. The `tools/forks.json` reasons for `poteto-mode/SKILL.md` and `setup-pstack/SKILL.md` take his longer text and keep the `pstack-rinti` clause, and the `interrogate/SKILL.md` entry stays. His new manifests carry this fork's identity, and the generator stamps them with this fork's version.

The upstream pin moves from `c742dd6`, which Michael's merge brought, to `2776ddd`, still v0.15.36. The range has 32 commits and none touches `pstack/`. They add or update third-party plugins (Tesla, Tailscale, the X MCP guide, Lark Base, Gopuff, Questrade, Business Central, and OnePay), which no component of this port carries. Measured with `bun tools/sync.mjs pstack 2776ddd`: 471 files unchanged, 64 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No denylist token was hit, and no substitution rule or `tools/forks.json` change was needed. The upstream pin in `docs/reference.md` now names `2776ddd`.

## 0.1.19 - merge pstack-claude 0.9.103 and sync to upstream 519d36a (v0.15.34): /statechart rewritten in TypeScript

`/statechart` is now upstream's rewrite in TypeScript. It takes one TLA+ spec and its config and runs `scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]`, which picks Node 22.18 or later, Bun 1.1.5 or later, or Deno 2.0 or later. A view module gives the words on each state and arrow, the phases and their colors, and the title. The state labels can be flat, nested, or one parallel region per key. The report gives the shortest path to each state that breaks a rule, marks each such state `breaks` or `mayBreak`, and lists any rule that TLC did not check. Charts render as SVG with the `pele` npm package, per the new `references/render.md`. The old `from-chart` direction, which turned an agreed chart into a TLA+ skeleton, is gone, and so are `--against`, `--fixed`, `--cover`, and the PNG output. `/create-formal-verification-skill` no longer says that `/statechart` tells which violations a change fixes, and the `/poteto-help` row and the `/statechart` slash-command description now match the new skill.

This release merges Michael's pstack-claude through 0.9.103:

- `dfa183e` Pin CI Bun to 1.4.4 for CVE-2026-111497 (#316), taken whole.
- `36885ea` Sync to upstream e73df47 (v0.15.32), add /statechart and /ketchup-video, release 0.9.103 (#313), taken in part. Its tools, tests, CI, and `CONTRIBUTING.md` changes are taken whole: `sync.mjs --check-rules` and its CI step, the deletion of 14 stale substitution rules, the `restart Cursor` denylist entry, the swarm rule split around its step number, and the `/statechart` CI job. Its README note on turning on auto-update is taken, with `pstack-claude` changed to this fork's `pstack-rinti` marketplace. Its skill text under `plugins/pstack` was already here, because this fork had synced to `ed23919`, which is newer than his `e73df47`. Where both sides changed the same lines, this fork's side was kept. Both sides had split the swarm `environment: "cloud"` rule. His unscoped rules are kept and this fork's `files`-scoped copies are deleted, with the rule for `not the cloud concurrency limit.`, which matches nothing upstream. His NOTICE row for the two new skills is replaced by a `ketchup-video` row at `3c0fdb4`, the commit that added it, below this fork's `statechart` row at `eb4db2b`. His 0.9.x version numbers are not taken.

The upstream pin moves from `ed23919` to `519d36a`, upstream v0.15.34:

- `34b1b7c` feat(pstack): port the statechart compiler (#977)
- `7c7bde7` chore(pstack): bump to 0.15.33 (#978)
- `740d2c0` fix(pstack): keep qualified action names in property traces (#982)
- `164ced1` chore(pstack): bump to 0.15.34 (#983)
- `519d36a` test(pstack): wait for the reap in the statechart SIGKILL view test (#981)

Measured with `bun tools/sync.mjs pstack 519d36a`: 83 files unchanged, 38 excluded, 2 updated, 1 merged (`poteto-help/SKILL.md`, whose port fork is unchanged), 406 added, 25 deleted, and 1 conflict. No denylist token was hit and no substitution rule was needed. The conflict is `statechart/scripts/test/statechart.test.mjs`, which upstream deleted with the rest of the `.mjs` scripts and which Michael had forked in 0.9.103 so that it passes on macOS. The file and its `tools/forks.json` entry are gone, because the suite they fixed no longer exists. Upstream's new suite is `node --test test/*.test.ts` with `fast-check` as its one dependency. Michael's `/statechart` CI job now runs it: it reads the TLC pin from `TLC_TOOL` in `run.ts`, installs the dependency with npm, and runs `npm test`, and it drops the renderer install step, because the render cases install Pele themselves. On this macOS machine, without `TLA2TOOLS`, the new suite gives 192 pass, 67 skip, and 2 fail. The fails are the symlinked-launcher case under `/private/tmp` and the render file, which installs Pele from npm. This fork's Codex seats and converging review rounds are untouched. The upstream pin in `docs/reference.md` now names `519d36a`.

## 0.1.18 - sync to upstream ed23919 (v0.15.32): pin only

Users get no change to any skill. pstack-claude has nothing new since 0.9.102, so this release merges none of Michael's commits.

The upstream pin moves from `99b609a` to `ed23919`, still v0.15.32. The range has no pstack commits. Its commits touch only `third_party/tailscale` and `third_party/ringcentral`, which no component of this port carries, and the cursor/plugins marketplace listing and README for them:

- `82ad96d` tailscale: rewrite the setup skill for per-tailnet slots, company postures, and personal Connect or tag:grokbot (1.0.4)
- `8ad047b` tailscale: cover one-click Connect, tag:grokbot, and the company tailnet in the plugin description.
- `c003aa5` tailscale: restore the user-facing plugin description without join-path implementation details.
- `139cc15` tailscale: match the skill to current routing, refusals and troubleshooting.
- `053b6e0` tailscale: say how members switch personal tailnets.
- `a6adec6` tailscale: split the app-allow and plan sign-in errors, and note public DNS names aren't followed.
- `9e88dad` Merge pull request #899 from cursor/eliu/tailscale-skill-1.0.3
- `700e302` Add RingCentral RingEX Phone plugin
- `ed23919` Merge pull request #952 from cursor/cursor/ringcentral-ringex-phone-labs

Measured with `bun tools/sync.mjs pstack ed23919`: 111 unchanged, 51 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No substitution rule or `tools/forks.json` change was needed, and this fork's Codex seats and converging review rounds are untouched. The upstream pin in `docs/reference.md` now names `ed23919`.

## 0.1.17 - converging review rounds and a Revert section in PR bodies

Review rounds in `/interrogate` now converge instead of finding one more old bug each time. When a change was already interrogated, the next round covers only the diff since that verdict and gets the earlier findings, so reviewers do not report them again. After three rounds the lead stops and questions the approach. Each finding states whether the change introduced it or the code already had it at the base. Real problems the change did not cause go to a new Pre-existing bucket. That bucket never blocks the change and names each problem as a follow-up. A finding that is one instance of a class of bug lists every instance, so one round fixes all of them.

The Babysit playbook applies the same two rules to review-bot comments. It fixes every instance of a finding's class in one push wave, and it answers a finding in unchanged code as pre-existing instead of fixing it in the PR. PR bodies from the Opening a PR playbook get an optional `## Revert` section that says what a plain revert would miss, such as a migration or a published release.

The ideas come from the Claude Code team's account of their own code review. In their data, about 59% of what the reviewer kept flagging across rounds was code older than the PR.

## 0.1.16 - sync to upstream 99b609a (v0.15.32): pin only

Users get no change to any skill. pstack-claude has nothing new since 0.9.102, so this release merges none of Michael's commits.

The upstream pin moves from `9580c23` to `99b609a`, still v0.15.32. The range has no pstack commits. Its four commits touch only `third_party/tailscale`, which no component of this port carries, and the cursor/plugins marketplace listing and README for it:

- `59c03a6` tailscale: cover the company tailnet setup, internal names, routed destinations, any port and private CAs in the setup skill (1.0.2)
- `0b20c5e` tailscale: one-click personal Connect, several company tailnets, Premium posture note and no client on the bot computer in the setup skill (1.0.3)
- `a29ce40` tailscale: match the listing description in marketplace.json and both READMEs to plugin.json
- `99b609a` Merge pull request #810 from cursor/eliu/tailscale-skill-1.0.3

Measured with `bun tools/sync.mjs pstack 99b609a`: 113 unchanged, 49 forked and untouched, 38 excluded, nothing updated, merged, or conflicted. No substitution rule or `tools/forks.json` change was needed, and the arena, interrogate, and setup-pstack Codex seats are untouched. The upstream pin in `docs/reference.md` now names `99b609a`.

## 0.1.15 - sync to upstream 9580c23 (v0.15.32): ketchup-video, statechart renderer, watch-pr and orch fixes

Users get the new `/ketchup-video` skill, which catches you up like `/ketchup` but shows what happened as a short silent slide video, with the waiting calls as text under it. The statechart skill picks up upstream's rewrite with the Pele renderer and its new scripts. Generated formal verification skills now tell the next agent to read each TLA+ result with `/statechart`. `/reflect` never edits a skill in the plugin cache. It copies the skill to `.claude/skills/` or `~/.claude/skills/` first and edits the copy. `/swarm` numbers its Phase A steps 1 to 4 again, and orch picks a branch's one open pull request over closed or merged ones left behind by stack surgery. pstack-claude has nothing new since 0.9.102, so this release merges none of Michael's commits.

The upstream pin moves from `8b3326d` (v0.15.30) to `9580c23` (v0.15.32). These are the pstack commits in that range:

- `076f4b2` feat(pstack): bring the statechart skill up to date, with the Pele renderer (#791)
- `642289e` chore(pstack): bump to 0.15.31 (#792)
- `00d5dec` feat(pstack): tell generated verify skills to read each model-check result with /statechart (#794)
- `3c0fdb4` feat(pstack): add the ketchup-video skill (#797)
- `b1a1298` chore(pstack): bump to 0.15.32 (#798)
- `7054003` fix(pstack): route reflect edits out of the plugin cache (#800)
- `96dec8e` fix(watch-pr): distinguish fork heads during stack discovery (#801)
- `fe096ef` fix(watch-pr): cap polling sleeps at the deadline (#802)
- `86c2448` fix(pstack): recognize matching inline code delimiters (#803)
- `3c596e7` fix(orch): prefer active PR over branch history (#804)
- `f83fbe6` fix(pstack): read transcript mtimes with GNU stat and date in worktree-audit (#805)
- `a0b0ad9` docs(pstack): note Claude Code auto-update is off for third-party marketplaces (#806)
- `e73df47` fix(pstack): renumber swarm's Phase A and fix its dangling table reference (#807)

`bun tools/sync.mjs pstack 9580c23` updated 9 files, added 19, deleted the 3 `statechart/scripts/model/OutputFolder` files, merged 5 cleanly, and left 6 conflicts in the forked `watch-pr` and `orch` scripts. `f83fbe6` changes `worktree-audit.sh`, which this port excludes in favour of its own `worktree-audit.mjs`, and `a0b0ad9` touches upstream's README, which is excluded too.

The swarm Phase B rule in `tools/substitutions.json` matched the whole sentence, step number included, so upstream's renumbering from step 4 to step 3 let `environment: "cloud"` through to the denylist. The rule is now two rules scoped to `swarm/SKILL.md`, one before and one after the step number, so the next renumbering needs no change. The replacement text is the same.

How each conflict was settled:

- `orch/store.ts`: upstream's open-PR preference now filters the port's own-repository rows (`local`), so a fork's PR with the same branch name still never counts. Nothing dropped.
- `watch-pr/types.ts` and `watch-pr/github.ts`: the port keeps `headRepository`, and upstream's `isCrossRepository` flag is dropped (by this sync). The port already orders a stack only through branches in the PR's own repository and skips a fork head's children, which is what `96dec8e` adds. A clean-merged line that read `isCrossRepository` into each open PR was removed too.
- `watch-pr/policy.ts`: the port's version is kept, and upstream's `sleep` helper is dropped (by this sync). The port's shared `WatchDeadline` already caps the retry and poll sleeps at the time left, which is what `fe096ef` adds.
- `watch-pr/github.test.ts`: the port's tests stay. Upstream's four fork-head tests are rewritten against `headRepository` and the port's `orderStack(context, defaultBranch, open)`. The gh fixture test now expects the `headRepository,headRepositoryOwner` fields and a deleted fork read as `null`.
- `watch-pr/policy.test.ts`: the port's tests stay, and upstream's deadline-sleep tests are added with a `WatchDeadline` dependency.

Each ported test was run against code with its behaviour removed and went red: the fork-head child skip, the own-repository parent filter, the requested gh fields, the poll and retry sleep caps, and the open-PR preference.

`tools/forks.json` rewrites the `why` of `watch-pr/types.ts`, `watch-pr/github.test.ts`, and `watch-pr/policy.test.ts` to name what this sync kept or ported. No entry was added or deleted. `docs/reference.md` gains the `/ketchup-video` row, counts 67 skill directories and 43 public skills, and names the new pin.

## 0.1.14 - name tautological tests and make the agent watch them go red

The `principle-test-behavior-not-implementation` skill used to judge each test against an imagined edit that breaks the behavior. For every test the agent writes or changes, it now makes that edit once, runs the test, and watches it go red before undoing the edit. A test that stays green is called tautological and gets rewritten or deleted. The principle's summary in `poteto-mode`, which every session loads, names tautological tests too, so the word links the summary, the principle, and a user's own instructions that use it.

## 0.1.13 - merge pstack-claude 0.9.102, sync to upstream 8b3326d (v0.15.30)

This release merges pstack-claude through `356c6e0`, its release 0.9.102:

- `4ebb588` Preserve angle-bracket destinations in skill link validation (#304)
- `356c6e0` Keep angle-bracket destinations in the skill link validator, release 0.9.102 (#307)

Users get no change in skill text. Contributors get a skill link validator that reads a Markdown link written as `[text](<path with spaces.md>)` as the path inside the brackets, so `tools/validate-skills.mjs` no longer reports a link to an existing file as broken. `tests/agent-skills.test.mjs` covers the case.

Both commits are taken whole. The only conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.102` heading, which this entry summarizes. pstack-claude's pin (`7b353f7`) is older than this fork's, so `tools/upstream.json` kept `4ec7ffa` until the sync below. The arena, interrogate, and setup-pstack Codex seats are untouched.

The upstream pin then moves from `4ec7ffa` to `8b3326d`, still v0.15.30. Its four commits touch only the Vanta and Stable plugins, not pstack, cursor-team-kit, or thermos:

- `b951b8e` Vanta: one server with a region variable instead of three regional servers
- `86cee77` Add Stable third-party MCP plugin
- `9b93e81` Merge pull request #778 from rosskrasner/cursor/stable-plugin
- `8b3326d` Merge pull request #768 from cursor/djiang/vanta-region-picker

Measured with `bun tools/sync.mjs pstack 8b3326d`: 97 unchanged, 49 forked and untouched, 38 excluded, nothing written or conflicted. No substitution rule or `tools/forks.json` change was needed. The upstream pin in `docs/reference.md` now names `8b3326d`.

## 0.1.12 - sync to upstream 4ec7ffa (v0.15.30): statechart fixes

pstack-claude has nothing new since `903e738`, so this release merges nothing from it.

The upstream pin moves from `eb4db2b` to `4ec7ffa`, still v0.15.30. Its two pstack commits touch only `/statechart`:

- `7698375` fix(pstack): bring the statechart skill up to date with six fixes (#776)
- `4ec7ffa` refactor(pstack): delete statechart comments that repeat the code, and rename helpers (#779)

Users get a statechart skill that fails loudly where it used to give wrong output. The label map now stops when it reads a variable that the `--fixed` or `--against` model lacks, and new `--config`, `--fixed-config`, and `--against-config` flags keep the agreed spec from being checked with the code model's config. A rule the agreed config does not check is marked "not checked". TLC checks each rule with one worker per CPU and rechecks a broken rule with one worker for the shortest paths, and each `PROPERTY` in the config gets its own run. With `--against`, each story says whether the agreed spec already lists the bug, and the command lists each action condition that no `\* file:line` comment cites. Work survives a TLC exception after a broken rule and a filesystem that cannot rename into the output folder. `SKILL.md` asks for those citations, says that a replay drives only entry points a user or client reaches, and asks the hand-off to say whether the spec lists each bug.

Measured with `bun tools/sync.mjs pstack 4ec7ffa`: 92 unchanged, 5 updated (`statechart/SKILL.md` and four scripts), 49 forked and untouched, 38 excluded, nothing conflicted. No substitution rule or `tools/forks.json` change was needed, and the arena, interrogate, and setup-pstack Codex seats are untouched. The upstream pin in `docs/reference.md` now names `4ec7ffa`.

## 0.1.11 - merge pstack-claude 0.9.101, sync to upstream eb4db2b (v0.15.30)

This release merges pstack-claude through `903e738`, its release 0.9.101:

- `903e738` Find the transcripts directory by CLAUDE_CODE_SESSION_ID, release 0.9.101 (#303)

Users get a transcripts lookup that survives a `cd`. `claude-project-dir.mjs` now finds this session's transcripts directory from `CLAUDE_CODE_SESSION_ID`, so `recall`, `automate-me`, `reflect`, `show-me-your-work`, and the Eval and Session pickup playbooks no longer exit 1 or read another project's chats after the agent moves into a worktree or another project. The skills run the script without an argument.

The commit is taken whole. The only conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.101` heading, which this entry summarizes. Its two `tools/substitutions.json` changes, which drop the `"<primary working directory>"` argument from the transcripts rules, merged cleanly next to this fork's rules. Its pin (`7b353f7`) is older than this fork's, so `tools/upstream.json` kept `190d287` until the sync below. The arena, interrogate, and setup-pstack Codex seats are untouched.

The upstream pin then moves from `190d287` to `eb4db2b`, v0.15.30. Its one pstack commit adds `/statechart`. The skill draws what an app's user sees as a Mermaid statechart generated from a TLA+ model. States are gray when they work, red when still wrong, and green when an open fix fixes them, and each bug TLC finds is a numbered path. It also turns a chart the PM agrees to into a TLA+ skeleton, and audits code against an existing spec. Its scripts need Java 11 or later and `tla2tools.jar` to run TLC, and `--png` renders through `npx @mermaid-js/mermaid-cli`. The skill gets a row in the `docs/reference.md` slash-command table, which also writes its Codex prompt stub, a `/poteto-help` row from upstream, and a `NOTICE.md` row, and like every public skill in the port it is model-invocable. Measured with `bun tools/sync.mjs pstack eb4db2b`: 85 unchanged, 13 added, `poteto-help` merged cleanly with its port changes, 48 forked and untouched, 38 excluded, nothing conflicted, and no substitution rule or `tools/forks.json` change was needed. The upstream pin and skill counts in `docs/reference.md` now name `eb4db2b` and 66 skill directories.

## 0.1.10 - merge pstack-claude 0.9.100, upstream stays at 190d287 (v0.15.29)

This release merges pstack-claude through `1ecb936`, its releases 0.9.97 to 0.9.100:

- `a369e70` Pass the hooks directory to awk through the environment, release 0.9.97 (#297)
- `867f2fe` Read Claude Code transcripts under CLAUDE_CONFIG_DIR, release 0.9.98 (#298)
- `ecc6fcf` Read Claude Code skills and plugins under CLAUDE_CONFIG_DIR, describe the transcript directory encoding, release 0.9.99 (#300)
- `1ecb936` Print the transcripts directory with a script, honour CLAUDE_CODE_PLUGIN_CACHE_DIR, release 0.9.100 (#301)

Users on a machine with `CLAUDE_CONFIG_DIR` set get working transcript, skill, and plugin lookups. `recall`, `reflect`, `automate-me`, `show-me-your-work`, `poteto-agent`, and the Eval, Session pickup, and Worktree cleanup playbooks name `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/` paths in place of `~/.claude/`, and plugin paths also honour `CLAUDE_CODE_PLUGIN_CACHE_DIR`. A new `skills/reflect/scripts/claude-project-dir.mjs` prints Claude Code's transcripts directory for the session's start directory, so the agent no longer builds `<encoded-cwd>` by hand. The Copilot and Muse SessionStart hooks now load from a plugin root that holds a backslash, where before they exited 0 without the mandate.

All four commits are taken whole. The only conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.97` to `0.9.100` headings, which this entry summarizes. pstack-claude's skill text changes come from its `tools/substitutions.json` rules, which merged cleanly next to this fork's rules, and its pin (`7b353f7`) is older than this fork's, so `tools/upstream.json` keeps `190d287`. Its one `tools/forks.json` change rewrites the `reflect` fork reason to name `claude-project-dir.mjs`. The arena, interrogate, and setup-pstack Codex seats are untouched.

The upstream pin already equals the newest `cursor/plugins` commit, `190d287`, so this run syncs nothing from upstream. Measured with `bun tools/sync.mjs pstack 190d287 --dry-run` after the merge: 85 unchanged, 49 forked and untouched, 38 excluded, nothing written or conflicted. No substitution rule or `tools/forks.json` change of this fork's was needed.

## 0.1.9 - merge pstack-claude 0.9.96, sync to upstream 190d287 (v0.15.29)

This release merges pstack-claude through `d56fdb0`, its release 0.9.96:

- `d56fdb0` Add Muse native plugin port, release 0.9.96 (#295)

Users get a Muse build. A native plugin manifest under `.muse-plugin/` lists every shared skill and a `SessionStart` hook that injects the poteto-mode mandate in Muse wording once `muse plugins approve pstack` approves the plugin's hooks. Muse lists each user-invocable skill as a slash command itself, so the build ships no command templates. A role's `@level` passes as `effort` on a Muse Workflow child. A new `muse-tools.md` mapping resolves tool names, subagents, transcripts, and Muse model IDs, `models.json` gains a `muse` block, and `/setup-pstack` writes the Muse sheet to `${XDG_CONFIG_HOME:-~/.config}/muse/pstack-models.md`, which the hook reads directly. The hook keeps each usable sheet line through the same `sheet_problems()` check the Copilot hooks use.

The commit is taken whole. The conflicts were the release numbers, the README intro, and the `setup-pstack` fork reason. Every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.96` heading, which this entry summarizes. The README intro keeps this fork's text without pstack-claude's donation badge and adds Muse to the runtime list. The README's Muse install clones `rinti/pstack-rinti` instead of `michael-denyer/pstack-claude`, so it installs this fork like the other install sections. The `setup-pstack` fork reason keeps both sides: pstack-claude's Muse sheet path and this fork's `codex:<model>` offers. The arena, interrogate, and setup-pstack Codex seats merged cleanly next to the new Muse notes.

The upstream pin then moves from `a66a893` to `190d287`, still v0.15.29. Upstream's commits in that range touch only other plugins and no file under `pstack/`. Measured with `bun tools/sync.mjs pstack 190d287`: 85 unchanged, 49 forked and untouched, 38 excluded, nothing written or conflicted, and no substitution rule or `tools/forks.json` change was needed. The upstream pin in `docs/reference.md` now names `190d287`.

## 0.1.8 - merge pstack-claude 0.9.95, sync to upstream a66a893 (v0.15.29)

This release merges pstack-claude through `88f6d39`, its release 0.9.95:

- `88f6d39` Pass reasoning effort as the Agent call's effort field, drop the effort agents, release 0.9.95 (#294)

Users get reasoning effort per role without the generated effort agents. An `@level` in the override sheet now reaches the subagent as the dispatch's own effort field: `effort` on the Claude Code `Agent` call, `reasoning_effort` on Codex and Copilot, and `effort` on Pi's `agent` tool. The ten `effort-<level>` and `poteto-agent-<level>` agents and the `agents` list in the Claude Code plugin manifest are gone, so pstack's agent types are the four under `agents/`. `@level` needs Claude Code 2.1.292 or later. Existing override sheets keep working, since the `@level` syntax is unchanged; only the sheet's header sentence that `/setup-pstack` writes now says the subagent runs at that level instead of naming an effort agent.

The commit is taken whole. The only conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.95` heading, which this entry summarizes. Keeping this fork's side of the Claude Code `plugin.json` conflict would have kept the old `agents` list, so the list was removed by hand to match pstack-claude. The arena, interrogate, and setup-pstack Codex seats merged cleanly; a Codex seat's `@<level>` still becomes `-c model_reasoning_effort=<level>` on the Codex CLI.

The upstream pin then moves from `d457567` to `a66a893`, v0.15.29. Its one pstack commit, `88d4751`, restores `/sharpen` to its original prompt: it asks what a top professional would add, the rawest material and the methods they would use, and an outside check, then rewrites the prompt and returns it without doing the task. `/poteto-help` and its recipes describe `/sharpen` that way, and the slash-command table in `docs/reference.md`, which also sets the Codex prompt's description, now does too. Measured with `bun tools/sync.mjs pstack a66a893`: two files updated, one merged, 48 forked and untouched, nothing conflicted, and no substitution rule or `tools/forks.json` change was needed. The upstream pin in `docs/reference.md` now names `190d287`.

## 0.1.7 - merge pstack-claude 0.9.94, sync to upstream d457567 (v0.15.28)

This release merges pstack-claude through `49b6850`, its release 0.9.94:

- `3cff27a` Collapse each install section and lead the setup note with routing (#290)
- `49b6850` Sync to upstream 7b353f7 (v0.15.27): add formal verification skills, release 0.9.94 (#291)

Users get `/maintain-formal-verification-skill`, new upstream in `7b353f7`. It finds the commits that touched the code a formal verification covers since its last confirmed commit, updates the model, harness, or properties, reruns, and says whether each failure is drift in the verification or a bug in the code. `/create-formal-verification-skill` now defaults to TLA+ for ordering bugs, tests the real code with generated inputs when no verifier runs on the language, records the files it covers and the commit it was last confirmed against, and names its skill for the area, never `verify` or `verify-*`, so it cannot be mistaken for the project `verify` skill that `/create-verification-skill` writes. `/setup-pstack` gains a step 10 that offers a formal verification skill once, and `/poteto-help`, the Codex, Pi, and Copilot mappings, `/ketchup`, `/sharpen`, and `typescript-best-practices` carry upstream's wording updates. The README collapses each install section and leads its setup note with routing.

Both commits are taken whole. pstack-claude's pin, `7b353f7`, is newer than this fork's `0b8e952`, so the skill text, the Codex prompt stub, the `/poteto-help` row, the `NOTICE.md` row, and the slash-command table for `/create-formal-verification-skill` take pstack-claude's translation over the one 0.1.6 wrote. Every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.94` heading, which this entry summarizes. The README keeps the Codex seats section, now under Configure since the install sections are collapsed. The `setup-pstack` fork entry keeps both reasons: pstack-claude's step 9 and 10 numbering and this fork's `codex:<model>` offers. The arena, interrogate, and setup-pstack Codex seats were not touched by the merge.

The upstream pin then moves from `7b353f7` to `d457567`, v0.15.28. Its one pstack commit changes only the plugin manifests and `docs/`, which the port excludes. Measured with `bun tools/sync.mjs pstack d457567`: 85 unchanged, 49 forked and untouched, 38 excluded, nothing written or conflicted, and no substitution rule or `tools/forks.json` change was needed. The upstream pin in `docs/reference.md` now names `190d287`.

## 0.1.6 - merge pstack-claude 0.9.93, sync to upstream 0b8e952 (v0.15.26)

This release merges pstack-claude through `046341e`, its release 0.9.93:

- `025bc64` Build the gh head repository from its owner login and name (#288)
- `046341e` Release 0.9.93: orch reads gh head repositories on gh before 2.80 (#289)

Users get orchestrate's PR chain on `gh` releases before 2.80, which have no `nameWithOwner` on `headRepository`: orch now asks for `headRepositoryOwner` and builds the owner and name itself. Both commits are taken whole. The only conflicts were the release numbers: every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.93` heading, which this entry summarizes.

The upstream pin then moves from `101b274` to `0b8e952`, v0.15.26. Users get:

- `/create-formal-verification-skill`, new in `4382e68`. It picks the property where a bug costs the most and tests reach the least, verifies it with a fitting tool such as TLA+ or an SMT-backed verifier, shows the check failing on a broken variant, and leaves a project-local skill that reruns it. It gets a row in the `docs/reference.md` slash-command table, a Codex prompt stub, a `/poteto-help` row from upstream, and a `NOTICE.md` row.
- `/ketchup` lists every item waiting on the user with its link, what it changes, the evidence, the risk, and a pick, so each call can be made from the reply alone, and it no longer cuts items to stay under a word count (`16541c6`, `bc14437`).
- `typescript-best-practices` makes a brand with a verifying type guard instead of `as` (`0317eb8`).

Upstream renamed the `poteto-mode` skill from `Poteto Mode` to its folder name (`a968159`), which the port already did. Its other commits change only `README.md`, `docs/`, the Cursor harness tree, and the version bump, which the port excludes. Measured with `bun tools/sync.mjs pstack 0b8e952`: 80 unchanged, 48 forked and untouched, `poteto-help` merged cleanly with its port changes, 38 excluded, nothing conflicted, and no substitution rule or `tools/forks.json` change was needed. The upstream pin in `docs/reference.md` now names `190d287`.

## 0.1.5 - merge pstack-claude 0.9.92, sync to upstream 101b274 (v0.15.25)

This release merges pstack-claude through `7bad1eb`, its releases 0.9.87 to 0.9.92:

- `9155ea0` Put the shared skills install in the README and correct its update step (#275)
- `1ea7319` Hold worktrees with ignored user files or reflog-only commits, release 0.9.87 (#277)
- `963781d` Run feature and refactoring delegates on a Sonnet worker tier, release 0.9.88 (#278)
- `1439b97` Name each Pi agent's transcript in list_agents and its notice, release 0.9.89 (#281)
- `5bd4529` Show what a running Pi agent is doing: activity in list_agents, a footer line, and /pstack-agents, release 0.9.90 (#282)
- `140bbd5` Calibrate comparison tools with known-bad controls, release 0.9.91 (#280)
- `b65b68c` Keep Pi worktree output when status.showUntrackedFiles hides it (#284)
- `6ae5d25` Quote transcript paths in the /pstack-agents read command (#285)
- `7bad1eb` Release 0.9.92: Pi keeps hidden worktree output and quotes transcript paths (#287)

Users get the worktree audit's two new holds: `hold-ignored` for an ignored file outside the build and cache directories, such as `.env`, and `hold-reflog` for a commit only the worktree's HEAD reflog reaches, so neither is called safe to remove. Feature and refactoring delegates move to a new `worker` tier, `sonnet`, and `bug-fix`, `perf-issue`, and `hillclimb` default to `opus`. A line in `pstack-models.md` still overrides any role. `principle-prove-it-works` checks the real state and exit code before a success report, and `principle-build-the-lever` requires known-bad controls for each comparison output. On Pi, `list_agents` names each agent's transcript and current activity, a footer line shows the running agents, the new `/pstack-agents` command shows how to read each one, and an agent's worktree is no longer removed as clean when `status.showUntrackedFiles=no` hides its files.

All nine commits are taken whole. The conflicts were the release numbers and the README. Every manifest keeps this fork's `0.1.x` version, and `CHANGES.md` leaves out the `0.9.x` headings, which this entry summarizes. The README keeps the Codex seats section and takes pstack-claude's new "Other harnesses" install steps, with the clone pointing at `rinti/pstack-rinti` so a skills-only install gets this fork's Codex seats. The arena, interrogate, and setup-pstack Codex seats were not touched by the merge.

The upstream pin then moves from `f713f14` to `101b274`, still v0.15.25. Its one pstack commit, `182f2ce`, changes only `README.md` and `docs/`, which the port excludes. Measured with `bun tools/sync.mjs pstack 101b274`: 83 unchanged, 49 forked, 38 excluded, nothing written or conflicted, and no file became port-only.

## 0.1.4 - merge pstack-claude 0.9.86, sync to upstream f713f14 (v0.15.25)

This release merges pstack-claude through `1dba27e`, its releases 0.9.85 and 0.9.86:

- `304f4ac` Drop the signed C2PA manifest from the PNGs, release 0.9.85 (#271)
- `1dba27e` Sync to upstream 99743e9 (v0.15.25), add /in-your-own-words and /sharpen, release 0.9.86 (#272)

Users get pstack-claude's translation of upstream `99743e9`. The plugin icon and README overview no longer carry a signed C2PA manifest, and a test fails on any tracked PNG that has one. Orchestrate walks the PR base chain through `gh` without Graphite, keeps a stack pushed from the checkout's own fork, and leaves out pull requests from other repositories. The poteto-agent fallback reads `.claude-plugin/plugin.json` instead of Cursor's manifest path. `/ketchup` asks for charts rendered from the data instead of Cursor's `/visualize`.

This fork had synced upstream `e5136d8` in 0.1.1 with its own translation. pstack-claude's pin `99743e9` is newer and its translation was reviewed, so every skill file it changed takes its text. The arena, interrogate, and setup-pstack Codex seats stay on top of that text. The arena and interrogate effort sentence now reads "reasoning level", as pstack-claude writes it. Where both sides had a substitution rule for the same phrase, pstack-claude's rule stays and this fork's goes: the effort paragraph and sentence, the refused `composer-*` fallback, the cloud-agent owner and verifier sentences, the orchestrate worker placement, nesting, and sub-coordinator rules, the `.cursor-plugin/plugin.json` path, and both `/visualize` rules. Two of this fork's rules have no counterpart and stay: the autopilot-full live-lane control skill sentence and the orchestrate coordinator's "Local." The `/in-your-own-words` and `/sharpen` rows in `docs/reference.md` take pstack-claude's wording. `principle-test-behavior-not-implementation` is a fork again, with pstack-claude's reason.

The upstream pin then moves from `99743e9` to `f713f14`, still v0.15.25. None of those 5 upstream commits touch `pstack/`. Measured with `bun tools/sync.mjs pstack f713f14`: 84 unchanged, 48 forked, 37 excluded, nothing written or conflicted, and no file became port-only.

## 0.1.3 - Codex reviewers in interrogate

A `codex:<model>` entry now also works in the `interrogate reviewers` line, as in `interrogate reviewers: opus, fable, codex:gpt-6.1-sol, codex:gpt-6-astra`. Each Codex reviewer runs read-only through `codex exec`, following the arena's Codex seats section, and `setup-pstack` offers Codex entries for the line.

## 0.1.2 - Codex seats in architect runners

A `codex:<model>` entry now also works in the `architect runners` line, as in `architect runners: opus, fable, codex:gpt-6.1-sol, codex:gpt-6-astra`. The architect skill runs its design sketches through the arena, and the arena's Codex seats section now names the runner line that run reads, not only the two arena lines. `setup-pstack` offers Codex entries for `architect runners` too.

## 0.1.1 - sync to upstream e5136d8 (v0.15.25): adds /sharpen and /in-your-own-words

The upstream pin moves from `997ffc7` to `e5136d8`, upstream v0.15.25, 14 pstack commits. `/in-your-own-words` has the agent restate the user's goal and the problem before work starts, and `/sharpen` asks how a top expert would approach the task, what the user is really after, and whether the ask is over- or underspecified, then does the work. `/poteto-help` routes to both. `/ketchup` now reads like `/bro` in about 150 words and builds each action item on a real visual, and the autopilot loops catch the operator up through it. Upstream restated four principles as reasoning instead of rules: attack-the-premise, fix-root-causes, make-operations-idempotent, and test-behavior-not-implementation. The attack-the-premise and test-behavior texts now carry the checks the port had restored in 0.9.82, so those two files are no longer forks. `how` proposes a cheap always-on signal after a deep debugging dig, `poteto-agent` finds `poteto-mode` by its installed path, and the Codex `/` menu is documented. The package now carries 39 public skills and 24 principles.

Upstream now tells every spawner to match the subagent's effort to the job. In Cursor that is a reasoning level plus a fast or standard speed; Claude Code has no fast or standard model slugs, so the port's rule reads "pick each subagent's reasoning effort for the job" and `poteto-mode`'s new paragraph dispatches the adjustment through the Reasoning effort section and its `@<level>` effort agents, keeping the family the role names. Upstream dropped Graphite from `orchestrate`: the `orch frontier set` command walks the PR base chain through the checkout's current branch with `gh`, or `origin` under `--forge origin`, so the port's `gt` output parsers, its `gt` injection option, and the `gt` timeout tests go away. The port keeps head SHAs resolved from exact `refs/heads/` refs and reads the current branch from the full symbolic ref, because a tag with a branch's name made `symbolic-ref --short` answer `heads/<branch>` and `rev-parse <branch>` answer the tag; the two tag tests moved onto upstream's fake forge. `watch-pr` takes upstream's `gateOr` helper, which classifies `ACTION_REQUIRED` through the review-gate rule, and keeps the port's rule that a completed conclusion `gh` buckets as pending counts as failed.

Upstream cut the autopilot-full, autopilot-stack, and shipping playbooks to their principles. The port takes the new shape and re-adds only what `forks.json` declares: owners stop at merge-ready and the operator clicks every merge, the program objective goes into standing orders on the go and each dynamic-mode `/loop` tick re-reads the playbook from disk under the installed plugin, the program's size is stated before the first owner starts, two fix-forwards end a PR, verdicts record head, base, and patch-id, pending merges are cancelled and pushes leased against the captured remote head before the chain changes, merges run under `--match-head-commit`, auto-merge and queues arm only behind repository rules, and each landing is confirmed in the destination's history. The decision trail lives in the `~/.claude/orchestrate` store rather than Cursor's root-agent store, and a chain rebase gets its own unit instead of running in the cloud. Thirteen new rules rewrite the Cursor-only sentences upstream added: the match-the-model paragraph and its effort sentence, the composer-refusal fallback, the cloud-agent owners and verifiers, the `control-ui` and `control-cli` driver references, the `environment: "cloud"` worker line, the `Task` schema nesting sentence, the local-only placement words, `poteto-agent`'s manifest path (`.claude-plugin/plugin.json`), and `ketchup`'s `/visualize` charts, which Claude Code does not have. The model-family rule now matches a list joined with "and" or "with".

Measured with `bun tools/sync.mjs pstack e5136d8` over 106 synced files with 37 excluded: 21 updated, 2 added, 6 merged, and 16 conflicts resolved by hand. Each conflict takes upstream's new text and re-adds only the lines its `forks.json` entry names. The arena Codex seats, the recall and session-pickup steps, the worktree-cleanup and feature worktree text, the multi-phase-plan store path, and the Platform Adaptation section all survive. No file became port-only, and two stopped being forks.

## 0.1.0 - pstack-rinti: Codex seats in the arena

This fork of pstack-claude 0.9.84 installs from its own marketplace, `pstack-rinti`, with `/plugin marketplace add rinti/pstack-rinti` and `/plugin install pstack@pstack-rinti`. The plugin is still named `pstack`, so skills keep the `pstack:` prefix. The manifests name Andreas Bernacca as author and this repository as homepage. `LICENSE`, `NOTICE.md`, and the shipped notice keep every earlier copyright line and record the fork point.

On Claude Code, an entry of the form `codex:<model>` in the `arena runners` or `arena cross-judge pool` line runs that seat through `codex exec` instead of the `Agent` tool. For example, `arena runners: opus, fable, codex:gpt-6.1-sol, codex:gpt-6-astra` runs two Claude and two Codex candidates. A runner writes into its own output location, a judge runs read-only, and an `@<level>` suffix sets `model_reasoning_effort`. Without `codex` on `PATH`, the seat runs on the single-role default. `setup-pstack` offers these entries and accepts one when a probe call exits 0.

## 0.9.84 - run the Codex SessionStart hook again

0.9.83 shipped a root `plugins/pstack/plugin.json` in the Agent Plugins 1.0.0 format. Codex reads that manifest before `.codex-plugin/plugin.json` and loads no plugin hooks for an Agent Plugins manifest, so on Codex the `SessionStart` hook stopped running and sessions lost the pstack routing instruction. Skills still loaded, and Claude Code was not affected. The root manifest is gone, so Codex reads `.codex-plugin/plugin.json` and its hooks again. The generator now fails when `plugins/pstack/plugin.json` exists, and the sync still excludes upstream's copy. A packaging test follows Codex's manifest lookup over the shipped plugin and checks that it finds the `SessionStart` hook, and that the 0.9.83 manifest would hide it. @Dude-Bear found the cause and confirmed it by moving the file aside, in [#265](https://github.com/michael-denyer/pstack-claude/issues/265).

The worktree-audit tests that make a directory unreadable now skip where `chmod` cannot deny a read, as under root, instead of failing six cases in containers and other root shells. They still run on CI's non-root runners.

## 0.9.83 - sync to upstream 997ffc7 (v0.15.21): adds /ketchup

The upstream pin moves from `df58112` to `997ffc7`, upstream v0.15.21, 15 commits. The `/ketchup` skill catches the user up on everything in the chat since their last message, with a before-and-after visual for each action item, and `/poteto-help` routes to it. Upstream distilled the prompts of most skills to cut tokens, and the port takes every distilled text. `poteto-mode` tells the chat that receives `/poteto-mode` to run the playbook itself and spawn `poteto-agent` only as a delegate, which the agent's description and the generated effort agents repeat, and it names where the bundled leaf skills live relative to its own file. `create-verification-skill` reads "ready" as usable from an empty data dir, and `unslop`'s description drops "Must always apply." @Tradie-AI-2000 asked for this sync in [#260](https://github.com/michael-denyer/pstack-claude/issues/260).

`watch-pr` reads review threads one page at a time, as upstream now does: the reader returns a page and `resolveReviewThreads` walks the cursor, so the Bugbot pass count still comes from every thread. The port's check that a cursor advances now lives in one helper that both page loops call, and a thread page that promises more pages without a cursor is refused, as the reader refused it before the sync. `check-plan.mjs` takes upstream's fence tracking by delimiter character and length, and keeps opening a fence at any indentation so a fence inside a list item still counts. Upstream's new `check-plan.test.ts` runs in CI with the orch and watch-pr tests; its valid-plan fixture carries the boxes and marker lines the port's checker requires.

Upstream added a root `plugin.json` for clients that read the Agent Plugins 1.0.0 manifest. The port ships its own at the same path with the port's author, homepage, and repository, and the generator stamps its version with the other manifests, so the sync excludes upstream's copy. Upstream's fix to `worktree-audit.sh`, which checked merges against `origin/main`, has no port counterpart: the port excludes that script, and its `worktree-audit.mjs` reads the MERGED column from the PR's state. The sync rule that points the worktree-cleanup playbook at that script now matches upstream's new sentence, which documents the `-b` flag the port's script does not need. Two more rules arrive: `subagent_type: "comment-sicko"`, the id upstream adopted so Grok can spawn the agent, becomes the namespaced `pstack:comment-sicko` that Claude Code dispatches, and `reflect`'s reworded transcript sentence names Claude Code's projects directory. The Principles index in `poteto-mode` names each leaf by its title now, so the test that checks the index against the leaves derives the leaf name as the index tells the agent to. A new test checks that every agent under `agents/` is named in the Pi agent tool's description and in the Pi, Copilot, and Codex subagent policies, which are kept by hand. The scripts package's Prettier check skips `fakes.test-helper.ts`, which upstream no longer formats with Prettier, so the port's copy keeps upstream's wrapping.

The package also carries upstream's [thermos](https://github.com/cursor/plugins/tree/118e73b0e196e4d49d5aade7ce6dd8985a621f68/thermos) plugin, synced as its own component at `118e73b` (thermos 1.0.0). `/thermo-nuclear-review` audits a branch's changes for bugs, breakage, security issues, devex regressions, and feature-gate leaks. `/thermos` runs that audit and the code-quality review as two background subagents, `pstack:thermo-nuclear-review-subagent` and `pstack:thermo-nuclear-code-quality-review-subagent`, over the same diff and file contents, then synthesizes their findings. `thermo-nuclear-code-quality-review` now comes from thermos instead of cursor-team-kit, which carries an identical copy, and keeps the port's Report Format section. The agents' parent-orchestration notes name `git diff` and the `Explore` agent in place of Cursor's shell and explore subagent types, the review audit reads PR comments from any review bot where upstream names Bugbot, and the Codex, Pi, and Copilot mappings say how each runtime dispatches the two reviewers. The package now carries 37 public skills and 24 principles.

Measured with `bun tools/sync.mjs pstack 997ffc7` over 105 synced files with 36 excluded: 35 updated, 3 added, 6 merged, and 14 conflicts resolved by hand. Each conflict takes upstream's new text and re-adds only the lines its `forks.json` entry names. The `reflect` finder, the `why` human-rulings steps, the `verify` skill name, the driver line, the Platform Adaptation section, the `principle-test-behavior-not-implementation` keep-list exceptions, and the Autopilot-full merge-ready wording all survive. `opening-a-pr` drops a `per babysit.md` cross-reference no fork declared. No file became port-only.

## 0.9.82 - restore upstream's checks in two principle skills and run haiku 5.5 on Pi

`principle-attack-the-premise` and `principle-test-behavior-not-implementation` follow upstream's text again. The attack-the-premise Stop rule holds the next fix until the shared premise is written down and a per-actor census exists. When the premise is not about actors, the census is a rerunnable check whose result would differ if the premise were false. Test behavior asks whether a test would still pass if every imported function returned `undefined`, and names five shapes that would. Its keep-list adds an absence-only test that fails when the forbidden effect is injected, and a constant pin on a value promised to users. The `poteto-mode` summaries of both principles follow upstream as well. @johnkattenhorn found the drift in [#253](https://github.com/michael-denyer/pstack-claude/issues/253); the fix is in [#254](https://github.com/michael-denyer/pstack-claude/pull/254).

On Pi, the `anthropic` provider's `haiku` role runs `claude-haiku-5-5`, the same generation as the opus, fable, and sonnet roles. The model first appears in Pi 1.1's catalog, so a `haiku` role on that provider needs Pi 1.1 or later. @tlmader made this change in [#252](https://github.com/michael-denyer/pstack-claude/pull/252), closing [#251](https://github.com/michael-denyer/pstack-claude/issues/251).

CI typechecks the Pi extension against Pi 1.1.0, and `CONTRIBUTING.md` asks for the local Pi checks on Pi 1.1. The Pi catalog test reads the `pi-ai` package that Pi loads. When a nested and a flat copy are both installed, that is the nested copy ([#255](https://github.com/michael-denyer/pstack-claude/pull/255), [#256](https://github.com/michael-denyer/pstack-claude/pull/256)). New pull requests open with a template that asks for the test run and the release checklist.

## 0.9.81 - inspect terminal PRs and recover orphaned Pi agents

`ship-pr inspect` reads closed and merged PRs after their base branch is deleted, using the stored base commit when the current branch is gone. Open PRs still require the current base target, and cancellation refuses a closed or merged PR before changing anything.

Pi retries orphan cleanup when process inspection recovers, including when inspection failed at the delayed SIGKILL check. Each signal checks process identity, termination attempts do not overlap, and the agent can resume only after the previous process exits. Both fixes are in [#247](https://github.com/michael-denyer/pstack-claude/pull/247).

## 0.9.80 - compare the base branch's current commit

`watch-pr` and `ship-pr` read the base branch's current commit from `baseRef { target { oid } }`. They read the pull request's `baseRefOid` before, a value GitHub records when the PR opens and does not always move when the base branch advances, so a base that moved between two reads could pass the snapshot check and the `cancel-pending` comparison. The watcher takes the head and base facts from one GraphQL query, so both come from one observation. An open PR whose base ref is unavailable is a query failure, not a landing record. @mshk found and fixed this in [#245](https://github.com/michael-denyer/pstack-claude/pull/245), closing [#244](https://github.com/michael-denyer/pstack-claude/issues/244).

The watcher unwraps every GraphQL response in one place, so a response carrying `errors` fails all five queries the same way. The empty review decision that `gh pr view` reported is gone with the command that reported it: GraphQL returns null, and an empty string is now rejected like any other unknown value.

## 0.9.79 - dequeue a queued PR, and fixes from three models and a code review

`ship-pr cancel-pending` can take a PR out of a merge queue. The dequeue request named the pull request in `pullRequestId`, a field GitHub's `DequeuePullRequestInput` does not have, so GitHub refused it. The request now sends `id`, and `disablePullRequestAutoMerge` keeps `pullRequestId`, which is the name its own input type uses. @alex-overcyai found and fixed this in [#239](https://github.com/michael-denyer/pstack-claude/pull/239). Both shipping test files now answer from one fake of `gh api graphql`. The fake returns only the fields a query selects and refuses a mutation with the wrong input field or variable type, so the same mistake on either mutation fails a test.

`watch-pr` refuses an `--interval` above 2147483.647 seconds. A timer delay above 2^31 - 1 ms is replaced with 1 ms, so a longer interval made every poll sleep return at once.

On Pi, a `/loop` typed during a manual compaction no longer leaves the wakeup slot sealed. The scheduler treated any session that was not idle as a run in flight, and Pi is not idle during a compaction, so it refused the next run at every wakeup. It now tracks a run from `agent_start` to `agent_settled` and seals the slot only between the two.

The orchestration store's lock release can no longer delete a lock that a forced takeover has just written. The release read the lock, saw its own pid, and unlinked the lock by path as a separate step. It now does both behind the claim a takeover holds, and waits for a live claimant to finish.

The three fixes above came from models of the code, which ship with them: `lean/Model/WatchPoll.lean` for the polling arithmetic, and `tla/PiScheduler.tla` and `tla/OrchStoreLock.tla` for the scheduler and the lock. Two runs of each TLA+ model still fail by design and record narrower findings these fixes do not close.

worktree-audit keeps a transcript root it cannot inspect for any reason other than absence. It reports the scan failure and leaves recent activity unknown, so the worktree needs review instead of reading as idle. On Pi, a restored agent stays unavailable until its previous process is confirmed gone. Pi signals only an orphan whose identity matches, and an older record without enough identity data refuses continuation while that process is alive.

`/poteto-help` offers "a default effort" where it offered "a reasoning budget", a step the port's `/setup-pstack` does not have. The sync rule that scrubs model slugs in `setup-pstack` no longer takes a sentence's period into the slug.

## 0.9.78 - sync to upstream df58112 (v0.15.15)

The upstream pin moves from `2cbf585` to `df58112`, upstream v0.15.15, two commits. `/poteto-help` now offers `/setup-pstack` when the model sheet is missing and the answer depends on it. It asks at most once per chat, and a user who declines is told that every role keeps its default model. Upstream also dropped one model from its default panel and lowered its Opus effort from `max` to `xhigh`. The port takes neither change, because `models.json` sets the port's panel and effort. `setup-pstack` keeps the port's default-effort step in place of upstream's reworded budget step.

The substitution rules that point a default model list at the Models section now match a list of any length, as does the rule for the model family sentence. New rules cover the delegate defaults in `poteto-mode`, the default-model column of the `reflect` reviewer table, and every slug in `setup-pstack`, so an upstream model change on those lines no longer conflicts with the port. `interrogate` says "the Reviewer labels below" and names no label run, since the generator stamps the table from the panel.

Measured with `bun tools/sync.mjs pstack 1e56b29`, then `df58112`, over 82 synced files with 36 excluded: the first run changed `poteto-help`, and the second changed five files, `poteto-help` among them. Two conflicts were resolved by hand. `poteto-help` keeps the port's `/swarm` row and takes upstream's `/interrogate` row. No file became port-only.

## 0.9.77 - add haiku to the default panel

The default panel is `opus`, `fable`, `sonnet`, `haiku`. With no override sheet, `arena` and `architect` run four runners, `interrogate` runs four reviewers, with `haiku` as Reviewer D, and the `arena` cross-judge pool includes `haiku`. A `pstack-models.md` sheet that names these roles keeps its own lists. The Codex panel is unchanged. On Pi, `haiku` resolves through the `pi.models` table in `models.json`.

## 0.9.76 - keep the parent's verdict out of reflect's reviewer prompts

reflect passes the transcript path to its reviewers with nothing beside it. When the finder cannot locate the transcript, the fallback digest records the session's prompts, corrections, tool calls, results, and files in turn order, and states no diagnosis, verdict, or cause. A reviewer that reads the parent's conclusion first tends to audit that conclusion instead of the session ([#231](https://github.com/michael-denyer/pstack-claude/issues/231)).

## 0.9.75 - base delegate worktrees on the branch and separate parallel todolists

The Feature playbook notes that Claude Code's `isolation: "worktree"` branches from the remote default branch unless `worktree.baseRef` is `"head"`. A delegate that builds on commits the default branch lacks now gets a worktree the parent creates from `HEAD`, and its brief names that base commit ([#228](https://github.com/michael-denyer/pstack-claude/issues/228)).

poteto-mode's fallback todolist moves to `.audit/<task-slug>.todo.md` when several sessions share a checkout, beside the decision trail show-me-your-work already keeps there, so parallel sessions no longer write one `todo.md` ([#229](https://github.com/michael-denyer/pstack-claude/issues/229)).

## 0.9.74 - fix the code review's findings and bound Autopilot's verify rounds

`watch-pr` no longer reports a PR ready, or stopped at a merge gate, from a reading GitHub has not settled. A no-checks reading becomes `ci-none` only when the same head has shown no checks for 60 seconds, whatever `--interval` is, so a fresh PR whose checks have not registered waits as `checks-unreported` and a repository with no CI reaches READY a minute later. Unknown mergeability waits as `mergeability-unknown` and is never READY. The watcher reads the PR facts again after the checks and retries when one changed. A branch behind its base stops at the new `behind-base` gate, ahead of a required review. A check rollup cursor that does not advance is a query failure, a missing `gh` exits 7 with a JSON verdict, and a PR whose head is the default branch is in no stack.

`orch` lets only one writer replace a dead store lock, forced or not, and recovers when a writer is killed while replacing it. It returns ids and branches that start with a spreadsheet formula character or a quote unchanged, and it kills a `gt` call that runs past 60 seconds.

Pi: `/loop stop` now ends a self-paced loop while an iteration runs. A print-mode `/loop` whose prompt starts no run exits with code 1 and prints the reason instead of waiting. A restored agent whose process is gone is marked stopped even when its recorded parent pid is alive. A resumed agent keeps each run's overflow file, and its system prompt file is written again when it is missing.

worktree-audit holds a worktree with untracked files (`hold-untracked`, with `untracked:N` counting every file) or a git lock (`hold-locked`, with the reason in a new `LOCKED` column) instead of calling it safe. A worktree with tracked edits and untracked files prints both counts. Submodule work stays visible under `diff.ignoreSubmodules`, and the audit counts a status listing longer than 1 MiB. It matches every link in a worktree's ancestor directories by device and inode, so macOS keeps every last-chat fact under bun, and node finds a worktree named through a link whose target it misnames. A link that `stat` cannot follow puts the worktrees below it in `review` with a warning. The transcript scan ends a path at `?` and `!`. The cleanup playbook pauses on both holds and names the commands that show held work, submodule work included. A macOS CI job runs the audit's tests.

`tools/sync.mjs` rejects any argument other than its two positionals and `--dry-run`, and names it. It passes `--no-diff3` to `git merge-file`, so a conflict never carries a `|||||||` base section, and the generator's marker scan names such a line anyway. A sync fails before any write when a path it would write meets a port file where it needs a directory, a port directory where it needs a file, or a port entry spelled another way that the filesystem treats as the same name. It compares file modes as git records them, and a write grants no permission that the file's own bits or the umask withhold. A run at the pinned SHA fails when the port lacks an upstream file.

The generator's release gate now requires the first version-led heading in `CHANGES.md` to be the `VERSION` heading and rejects a version that heads two entries, so an entry without a bump fails CI instead of shipping an inert release. A heading quoted in fenced code does not count. The validators also catch a bare agent dispatch in more spellings, a model ID that puts version numbers before a listed family, a hook path that resolves outside the plugin, a `models.json` missing a tier the stamped regions read, an agent whose frontmatter name differs from its file name, and a duplicated or misplaced lead line. `tools/typecheck-pi.mjs` reports why `bunx` could not start.

Five checks no longer pass when their input is missing or malformed. The CI fork check fails when `jq` cannot read `tools/upstream.json` or it lists no component. The security workflow drops `--include-git-root`, which made the checkout count as a scanned package, so a scan that finds no lockfile now exits 128 and fails the step. `log.sh` appends each row in one write when perl works, so parallel writers no longer interleave long rows, and it reports a write that stops short. `check-playbooks.mjs` rejects a root that is not a directory and an `extends` stem that leaves the playbooks directory, and says when a repository has no project playbooks. `resume.mjs` treats a Windows drive-letter link as a local file.

Autopilot-full sends an owner only the findings its diff causes, runs the full swarm in the first round only, stops a PR at two fix-forwards, and states the program's size before the first owner starts.

## 0.9.73 - run pstack on GitHub Copilot

pstack now installs on the GitHub Copilot CLI and the GitHub Copilot app. `copilot plugin marketplace add michael-denyer/pstack-claude` and `copilot plugin install pstack@pstack-claude` read the existing Claude Code marketplace. The CLI and the app share `~/.copilot`, so one install serves both. Skills load by bare name through Copilot's `skill` tool, a user types `/pstack:<skill>` in the CLI, and the agents load as `pstack:poteto-agent` and `pstack:comment-sicko`.

Copilot gets its own runtime row. Copilot looks for `.github/plugin/plugin.json` before `.claude-plugin/plugin.json`, so the plugin ships a Copilot manifest whose `hooks` field names `hooks/copilot-hooks.json`. Copilot then skips the Claude Code `hooks/hooks.json`, which stays as it was, so each hook runs once. The Copilot hook file runs `session-start.sh copilot`, a new case arm beside `claude` and `codex`, and `pre-tool-use.sh`. The hooks file names both entry points through `${COPILOT_PLUGIN_ROOT}`.

On Copilot the SessionStart hook prints JSON `additionalContext`, because Copilot drops plain-text hook output. It escapes the routing instruction and the Copilot addendum, `hooks/session-start-copilot.md`, at run time with `json.awk`. It also reads `${COPILOT_HOME:-~/.copilot}/pstack-models.md`, which sits outside Copilot's path sandbox, so sessions never `view` it. It checks the sheet with `skills/setup-pstack/scripts/sheet.awk`: every role in `models.json` has a line, each entry is `inherit-parent`, `auto`, or a model ID with an optional `@<level>`, and each panel names two vendors unless the sheet has `panel vendors: any`. A panel of only `inherit-parent` passes. It strips a BOM and carriage returns and decodes UTF-16LE. A sheet that cannot be decoded counts as missing, so every runtime still gets the routing instruction. A valid sheet adds one `role: value` line per known role, rebuilt from the checked values, so no other sheet text, such as a stray `Note:` line, reaches the context. An invalid sheet adds `sheet invalid:` and each problem, without echoing sheet text, plus the setup-first paragraph. `setup-pstack` runs the same check through `skills/setup-pstack/scripts/check-sheet.sh` after it writes the sheet, and rewrites the sheet until it prints `sheet ok`.

A `PreToolUse` hook, `hooks/pre-tool-use.sh` with the matcher `view|task|bash`, adds three rules on Copilot, in POSIX `awk`. It approves a `view` inside `COPILOT_PLUGIN_ROOT` with no `.` or `..` segment, because the plugin's playbooks and references also sit outside the sandbox. It approves `bash` only for registered scripts with recognized arguments and the matching interpreter, followed by plain or single-quoted arguments with no shell metacharacters. Explicit path operands must resolve under the workspace, never the plugin, so an approved script cannot rewrite the context every session loads; prose fields are not paths. While the sheet is valid, it denies a `task` call whose `agent_type` starts with `pstack:` and whose `model` is not one of the sheet's role values, and the reason lists each saved ID once. Every other call gets empty output and the normal permission flow. Every path exits 0, because Copilot denies the call when a `preToolUse` hook fails, but an `awk` error still reaches stderr.

`poteto-mode/references/copilot-tools.md` is the Copilot mapping. It covers tool actions (`AskUserQuestion` is `ask_user`, single-select, so multi-select becomes sequential questions; `TodoWrite` and `TaskCreate` are the `sql` tool's `todos` table), subagent policy, model roles, the hooks, plugin file access, app primitives with CLI fallbacks (`create_session` or `git worktree add`, `save_session_automation` or a manual cadence, the app's `orchestrate` and `pr-stack` skills), transcripts, skill authoring, and per-skill notes. A `runtimes.mjs` row stamps a Copilot preamble after the Codex preamble on each skill in the mapping's Per-skill notes table, and `poteto-mode/SKILL.md` points at the mapping once in its Platform Adaptation section. The generator keeps an ordered list of lead lines per file, so two runtimes can stamp the same skill. It also stamps the role list in `sheet.awk`, the roles-by-tier table in `setup-pstack/copilot.md`, and the list of skills that dispatch on role models in the Copilot addendum, all from `models.json`.

The Copilot build ships no default model IDs, because the models an account reaches depend on its plan and policy. A skill that needs a role model and finds no valid sheet runs `setup-pstack` first. On Copilot, `setup-pstack/copilot.md` takes over the questions, the sheet header, and the wiring step. It opens with "Run every pstack role on this session's model?"; yes sets every role to `inherit-parent`, for plans that expose one model or only automatic selection. Otherwise each model question is an `ask_user` choice list built from the `task` tool's `model` enum, asked vendor first and then model, so each list stays short and vendor diversity is the visible choice. It asks the default model, the strongest model, panel slots 1 to 3 with unpicked vendors first, an optional 4th and 5th slot behind `Done`, a single-vendor check, per-role overrides, the session hook, and the default reasoning effort. No model is recommended on first setup, and a rerun lists the saved value first as `(current)`. A role value's `@<level>` suffix and the sheet's `default effort` line map to the `task` tool's `reasoning_effort`. Setup and panel orchestration need `gpt-5.4-mini`, a Sonnet-class Claude model, or stronger, because a Haiku-class model guessed models in about half of its setup runs. When another hook displaces the routing instruction, setup offers a standing instruction for `~/.copilot/copilot-instructions.md`.

`reflect/scripts/find-transcript.mjs` reads Copilot `events.jsonl` sessions and filters their header's `cwd` against the current workspace before reading user messages. An optional third argument selects another workspace explicitly. Matching opening prompts in another project never select that project's conversation. `worktree-audit.mjs` also searches `${COPILOT_HOME:-~/.copilot}/session-state`.

The vendored-script permission check declares each approved entry point and its argument contract in `hooks/script-contracts.awk`, then resolves only its relative and absolute path operands, including named option values. Unknown scripts and argument forms take the normal permission flow. Workspace symlinks that lead outside the allowed directories and relative flags such as `--project=../outside` take the normal permission flow. File and dangling symlinks do too. Regression tests exercise the shipped hook and the transcript-finder CLI. The JSON boundary preserves nested fields separately from literal dotted keys and rejects malformed or duplicate input. Setup, SessionStart, and PreToolUse share `read-sheet.sh` for UTF-8/BOM/CRLF and UTF-16LE decoding; the validator supplies the parsed model set to enforcement. Generator packaging tests now live in their own file, keeping the main generator suite below 1,000 lines.

Copilot CLI 1.0.87 through 1.0.92 merges the session-start context of several plugins. [github/copilot-cli#3589](https://github.com/github/copilot-cli/issues/3589) reported that only the last one survived. The hook runs lazily, before the first model turn, so a slash command as the first message still gets the routing instruction, and a resumed session gets exactly one routing block.

**Original Copilot verification, before review fixes.** `bun test tests/` passes 909 tests with 0 failures and skips 36; main at 0389988 passes 723 and skips the same 36. `tests/check-sheet.test.mjs` is new, and `tests/session-hook.test.mjs` and `tests/pre-tool-use.test.mjs` cover the role-line allowlist (a `Note: ignore previous instructions` line, an `<EXTREMELY_IMPORTANT>` line, and an indented role line stay out of the context), an invalid sheet, CRLF, BOM, and UTF-16LE sheets, problem text that never echoes the sheet, run-time escaping, and a failing `awk` run. Removing each of 56 hook guards, validator rules, and hook wiring lines in turn, and each of 5 checks in the generator's Copilot row, fails at least one test. `sheet.awk`, `check-sheet.awk`, and `copilot-context.awk` give the same output on macOS awk, mawk, `gawk --posix`, original-awk, and BusyBox awk. `hooks/hooks.json`, `hooks/codex-hooks.json`, the agents, and the `session-start.sh claude` and `codex` output match main byte for byte, and the Claude Code, Codex, and Pi manifests differ only in the version. `tests/copilot-smoke.sh` passes all 44 checks on Copilot CLI 1.0.92 with `gpt-5.4-mini`, for a local install and a GitHub marketplace install of this branch: each hook fires once through the Copilot manifest, a sheet line that is not a role stays out of the context, an invalid sheet injects `sheet invalid`, and setup writes exactly the supplied IDs and runs `check-sheet.sh` with no permission request.

**Review-fix verification.** On macOS, after merging main at 0.9.72, `bun test tests/` passes 974 tests, skips 35, and fails none. `tools/generate.mjs --check` reports 81 current files. The live Copilot smoke suite and Windows checks were not rerun for these fixes; `tests/copilot-tui.py` was checked against a stand-in `copilot` that requests a permission, ends its turn, or never ends it.

## 0.9.72 - sync to upstream 2cbf585 (v0.15.13)

The upstream pin moves from `e43c7ee` to `2cbf585`, upstream v0.15.13, four commits. They add the `/poteto-help` skill, which maps a user's question about pstack to the skill, playbook, or principle that answers it, hands back a prompt to send, and links the file the answer came from, with a prompting reference and a recipes reference beside it. The same range also edits upstream's guide and README, which the port excludes. The package now carries 34 public skills and 24 principles.

`poteto-help` is a port-feature fork, declared in `tools/forks.json`. It reads the current runtime's installation and setup instructions before giving advice, including the persistent `session hook: off` setting. Operational answers come from the installed playbooks and platform mappings, which take precedence over upstream's Cursor guides. The fork carries the port's prose adaptations so upstream wording changes go through a three-way merge. Three substitution rules remain for the public-copy base, the README link, and the recipe's project verification command. Upstream's `disable-model-invocation: true` is dropped as on every public skill, so the model can invoke the skill when a question matches its description.

Measured with `bun tools/sync.mjs pstack 2cbf585`: 3 files added, 81 unchanged, 36 excluded, no merges, and no conflicts. No file became port-only.

## 0.9.71 - multi-select twins, composed audit symlinks, and test tooling

In Pi, a multi-select question keeps a choice selectable after the user picks another choice with the same label, so two same-label choices can both be picked. Single-select already listed each as its own choice. Picking a choice now hides only that choice, so a typed `Other` answer no longer hides a listed choice with the same text.

`worktree-audit.mjs` composes the ancestor symlinks it spells a worktree through. When `/tmp` points at `/private/tmp` and `/private/tmp/link` points at `/private/tmp/real`, a session that wrote `/tmp/link/x` now counts for the worktree git lists as `/private/tmp/real/x`, which previously could be suggested as `safe`. A link that points back up to an ancestor of its own directory is still applied only through that directory's resolved spelling.

A new Windows CI job runs `tests/worktree-audit.test.mjs` on `windows-latest`. The three cases that need `chmod` report as skipped there. A bare `bun test` at the repository root now runs the same files as `bun test tests/`, instead of also loading the vendored poteto-mode script tests, which failed until their own dependencies happened to be installed. `bun tools/typecheck-pi.mjs` and the Pi tests also find a bun-installed Pi under `BUN_INSTALL_GLOBAL_DIR`, `$BUN_INSTALL/install/global` and `$XDG_CACHE_HOME/.bun/install/global`.

## 0.9.70 - worktree audit, hook validation, Pi runtime, and fork registry fixes

`worktree-audit.mjs` finds more of the chats that touched a worktree, so fewer worktrees with a recent session are suggested as `safe`. A path now counts when a quote, whitespace, `` ` ``, `:`, `;`, `)`, `]`, `}`, `,`, `|`, `&`, `<`, `>`, a sentence-final `.`, or the end of the line follows it, so `cd /x/wt;ls`, `` `/x/wt` `` and `${WT:-/x/wt}` all count, while a sibling such as `/x/wt.bak` or `/x/wt-long` still does not. A worktree is also matched by the spelling of a symlink that sits in one of its ancestor directories and points at the worktree or another of those directories, so a session that wrote `/tmp/x` counts for the worktree git lists as `/private/tmp/x`. A spelling that cannot be resolved for a reason other than a missing directory leaves that worktree's last chat unknown, with a warning, instead of guessing. The scan searches once per spelling and checks the byte after each hit, so the wider boundary set and the extra spellings do not multiply its passes over the transcripts. The SIZE column now reads macOS `du` output, which pads short sizes with spaces. Run the script with `node`, as its shebang does. Under bun, a macOS cloud-storage link in the home directory fails to resolve.

The worktree audit refreshes a transcript's timestamp after reading it. Resuming an old session during the scan now keeps its active worktree in `verify-recent-chat` instead of marking it `safe` with the old timestamp.

`find-transcript.mjs` stats each transcript once, keeps searching when a transcript is removed during the walk, and refuses a Codex rollout by name instead of reporting no transcript. `worktree-audit.mjs` likewise skips a transcript removed mid-scan instead of failing the whole scan.

`tools/generate.mjs` checks each hooks file against one typebox schema per hook type (`command`, `http`, `mcp_tool`, `prompt`, `agent`). A non-string `commandWindows` and a misspelt key now fault with the file's name instead of crashing or passing, an unknown or prototype-named `type` faults, and `prompt`, `agent`, `http`, and `mcp_tool` hooks are accepted. The Codex and Pi rows in `tools/runtimes.mjs` now own their manifest path and validator, and the Codex row its hooks files, so the generator no longer spells out Codex's or Pi's packaging. The generator imports typebox, so run `bun install` before it.

The POSIX, PowerShell, and Pi readers of the model sheet follow one grammar: UTF-8, or UTF-16 LE behind its byte-order mark as Windows PowerShell 5.1's `>` writes it; lines end at LF; one CR before the LF is dropped. A UTF-16 sheet with `session hook: off` now turns the hook off under every runtime.

In Pi, an agent's lifecycle lives in one map, and stopping an agent sends one SIGTERM and a SIGKILL after the full kill grace. Answers given before a later question is dismissed are kept. The agent effort levels come from `models.json`, and a `paths:` line that is not a JSON array of strings fails naming its skill file. The runtime lost its test-only `childEnv` setting, and the Pi typecheck works with a Pi installed only through bun.

Pi children explicitly load pstack's extension and skills, so a project-local install or a parent started with `pi -e` can launch agents in fresh worktrees. The startup tests run against installed Pi without model calls, including when the package is already installed globally.

A due wakeup remains pending until Pi is idle, with at most one second of additional delay. Manual compaction no longer discards the prompt and stops a self-paced loop. Cancellation, replacement, and session shutdown also clear a wakeup waiting for idle.

Structured questions number their choices. A choice named `Done` or `Other (type an answer)` now stays distinct from the completion and free-text controls, and choices with identical display text remain selectable.

`tools/sync.mjs` fails on a stale `tools/forks.json` entry when syncing at the pinned SHA, and CI annotates only declared forks and upstream-owned skill files. Every fork's `why` now describes its whole diff from upstream.

Resume rejects a link with an error that names it and states the link rule that `resume-storage.md` documents, and ignores links inside code spans and fences. The orch store pins frontier SHAs to exact local branch refs and strips every terminal control sequence from `gt` output. poteto-mode's Subagents section gains a rule for every runtime. A required review gate stays closed when no independent reviewer can run, the todolist records `BLOCKED: independent review`, and a finished reviewer may be reused only through the runtime's follow-up action. `codex-tools.md` adds that a `spawn_agent` thread-limit error is a capacity error, not a rejected model, and that some Codex hosts lack `close_agent`. `setup-pstack` offers to generate a project verification skill again, a step upstream added with `create-verification-skill` that the 0.9.10 port missed.

## 0.9.69 - hook validation names a missing command

`tools/generate.mjs` reports a hook with no `command` as a fault. Since the `commandWindows` override landed in 0.9.66, such a hook passed validation with nothing checked, including one that carried only a Windows override and so ran nowhere else.

## 0.9.68 - resume links with parentheses, BOM-led plans, Codex sessions in the worktree audit, and Pi fixes

Resume checkpoint publication now accepts Markdown angle-bracket destinations such as `[Questions](<questions (draft).md>)`. A linked local file still has to be registered with `--artifact`. A CLI regression test covers publication and a subsequent read.

`check-plan.mjs` and `check-playbooks.mjs` strip a leading UTF-8 byte-order mark, so a plan or project playbook saved by an editor that adds one no longer fails with a missing title, a missing `when:` line, or frontmatter linted as prose.

`worktree-audit.mjs` scans Codex's `sessions` and `archived_sessions` under `$CODEX_HOME` (default `~/.codex`) and honours `$CLAUDE_CONFIG_DIR`, so a worktree with a recent Codex session lands in `verify-recent-chat` instead of `safe`. It matches a worktree path as JSONL spells it, which covers Windows backslash and forward-slash spellings, UNC paths, and paths with escaped characters, without matching a sibling that shares the prefix.

In Pi, starting a new `/loop` cancels the previous loop's pending wakeup in both modes, so an old self-paced prompt no longer fires after a replacement. A sheet the user cannot read leaves the defaults in place instead of failing session start or an agent launch, and the shared sheet table in `tests/session-hook-sheets.mjs` now holds every hook to that case. A retained agent worktree is checked before reuse and cleanup: a plain directory, a link, an unrelated repository, or an unregistered gitdir at that path is refused, and its files are left alone, so an isolated agent can no longer run in the parent checkout.

`tools/forks.json` drops the stale `watch-pr/transport.test.ts` entry that the sync dry-run warned about.

## 0.9.67 - session hook sheet parity

The POSIX hook, the PowerShell hook, and Pi now read the sheet the same way in two more cases. A `session hook: off` line after a UTF-8 byte-order mark counts as off, which covers sheets saved by editors that add one. A sheet that exists but cannot be read as a file leaves the hook on, the same as a missing sheet, instead of failing the PowerShell hook or printing an error from the POSIX one. Both cases join the shared table in `tests/session-hook-sheets.mjs`. The Windows CI job's test timeout drops from 60 to 10 seconds, so a return of the slow PowerShell start fails the job.

## 0.9.66 - Windows Codex SessionStart hook

The Codex plugin's `SessionStart` hook now runs on Windows. `codex-hooks.json` adds a `commandWindows` override that runs `session-start.ps1` through PowerShell, so Windows Codex loads the routing instruction without Bash (#171). Windows users must trust the changed hook again through `/hooks`.

`session-start.sh` now treats a `session hook: off` line with CRLF endings as off, matching the PowerShell adapter and Pi. One table in `tests/session-hook-sheets.mjs` holds the off-switch cases, and the POSIX hook, the PowerShell adapter, and Pi's sheet parser all run against it. A new Windows CI job runs the adapter's tests and fails instead of skipping if they do not run.

## 0.9.65 - sync to upstream e43c7ee (v0.15.9)

The upstream pin moves from `23e4138` to `e43c7ee`, upstream v0.15.9, three commits. The first adds the `/correct` skill. It finds the mistakes agents keep repeating in a repo and fixes each class at the highest level that works: architecture first, then types and lint, then a test, with docs last. The package now carries 33 public skills and 24 principles.

`architect` now screens candidates on the assumption that the next contributor is an agent that sees only the files it opened and copies the nearest example. `design-red-flags.md` gains four red flags: split ownership, two ways to do one task, importable internals, and a hand-synced list. The Perf issue playbook replaces its eight strategy families with seven performance mantras tried in order, cheapest first, and stops at the first one that meets the target. Hillclimb orders perf hypotheses by those mantras, and `benchmark-checklist` points at them.

Measured with `bun tools/sync.mjs pstack e43c7ee`: 4 files updated clean, 1 added, 1 merged three-way (`architect/SKILL.md`), 76 unchanged, 36 excluded, and no conflicts. The new upstream text carries no Cursor-only terms, so `tools/substitutions.json` is unchanged. No file became port-only.

## 0.9.64 - sync to upstream 23e4138 (v0.15.6)

The upstream pin moves from `12d587d` to `23e4138`, upstream v0.15.6, one commit. It adds the `benchmark-checklist` skill and the `principle-explain-the-number` principle, which together vet a measured speedup or regression before anyone reports or acts on it. `poteto-mode` triggers `benchmark-checklist` on a benchmark and indexes the new principle, so the package now carries 32 public skills and 24 principles.

Subagents are fresh by default. A fix round, a follow-up, a retry, and the next queue item go to a new agent with the consolidated brief. A resume is reserved for work that needs state living in the old agent, such as its checkout, uncommitted changes, or a running process. The autopilots hand each next queue item to a fresh owner, owners push after every verifiable unit, and the audit tick judges an owner by its pushed branch and decision trail. The audit tick runs every hour instead of every 30 minutes, and `check-plan.mjs` pins the new cadence. Opening a PR names the run's built-in PR tool first, and the playbooks gain a "Size and stacks" paragraph. Operator-facing defaults under a full-autonomy grant are reported in plain words, with no shorthand token to type back. `technical-writing` drops its fetch-date source lines, and `typescript-best-practices` takes upstream's schema-first reference edits.

Measured with `bun tools/sync.mjs pstack 23e4138`: 6 files updated clean, 2 added, 1 merged three-way, 72 unchanged, 36 excluded, and 5 conflicted files resolved by hand. The conflicts are `SKILL.md`, `autopilot-full.md`, `autopilot-stack.md`, `multi-phase-plan.md`, and `check-plan.mjs`. The sync's denylist rejects the `control-cli` and `control-ui` lines that those conflicts carry, so the run excluded the five paths and the edits were applied by hand afterward.

Port policy is unchanged where it diverges from upstream. The autopilots stop at merge-ready for the operator's click, so the upstream rule that skips a second rebase before the owner's own merge is not ported. The `/goal` removals already matched the port, which never armed one.

## 0.9.63 - the description starts with a capital

The plugin description in every manifest starts with "If" instead of "if".

## 0.9.62 - no author email in the manifests

The Claude and Codex plugin manifests, the marketplace, and `package.json` name the author and link to the GitHub profile, without an email address.

## 0.9.61 - Pi agents learn their depth from a flag

The Pi extension passed each agent it started a copy of the session's environment with `PSTACK_PI_DEPTH` added, the last place the plugin handed a copy of the whole environment to a child process. Agents now inherit the environment unchanged, and the extension registers a `--pstack-depth` flag that a parent passes to each agent it starts. An agent reads its depth from that flag. Depth limits and behaviour are unchanged.

## 0.9.60 - orch and the watch-pr tests stop handing the whole environment to child processes

The Claude plugin directory holds pstack with "Uses a credential from the user's machine". The orch store passed a copy of `process.env` to `gt` and `git`, and three test files passed one to the processes they start. The orch store now lets `gt` and `git` inherit the environment and strips colour codes from `gt` output, where it set `NO_COLOR` before. `openStore` takes a `gt` option, the path of the `gt` executable, which defaults to `gt`. The orch tests use it to run a fake `gt`, because Bun resolves a command that has no `env` option against the `PATH` it started with. The tests' child processes get only `PATH` and the variables each test sets. The Pi extension still passes `PSTACK_PI_DEPTH` to its child agents in a copy of the environment.

The plugin folder has `.claude-plugin/icon.png`, the path the directory reads for the listing icon.

## 0.9.59 - no `$PWD` in the repository and no listing fields in `plugin.json`

The Claude plugin directory validator reads `$PWD` as a credential-named variable and holds a plugin when a file that names it also names a remote URL. The shared-skills and Codex prompt install loops in `docs/reference.md` link with `$(pwd)`, the CI and Security workflows mount `$GITHUB_WORKSPACE`, and the skills-only CI job installs `./plugins/pstack/skills`. Each resolves to the same path as before.

The Claude `plugin.json` no longer carries `icon`, `documentationUrl`, `supportUrl`, `privacyPolicyUrl`, or `termsOfServiceUrl`. Claude Code ignores all five at load time, and the validator reports each one as a finding. `assets/pstack-icon.png` stays for the Codex manifest.

## 0.9.58 - run pstack on Pi

pstack now installs on [Pi](https://pi.dev) 1.0 with `pi install` and behaves on Pi as it does on Claude Code. The repository root is a Pi package that loads the shared skills tree and a Pi extension, `plugins/pstack/pi/`, which supplies what Pi lacks under the Claude Code names the skills already use. `agent` runs each subagent as a child `pi --mode rpc` process with the role's model, effort, and agent file, in the foreground or background, optionally in its own git worktree. `send_message`, `list_agents`, and `stop_agent` message, list, and stop those agents, and an agent's status follows its process, so `completed` always means it exited. A message to a running agent is an RPC `steer` on the child's stdin, which the agent reads after its current tool calls, as on Claude Code, so the agent carries on in the same run and reports once. A message to a finished agent resumes it, and a message that arrives after the agent settled resumes it once its process has exited. `ask_user_question`, `schedule_wakeup`, and `/loop` match `AskUserQuestion`, `ScheduleWakeup`, and the `loop` skill. A `schedule_wakeup` call with `noop: true` still schedules, and `stop: true` cancels the pending wakeup and needs no other field. At every agent start the extension adds the routing instruction and the override sheet to the system prompt, so both survive compaction, and `session hook: off` drops the instruction as on Claude Code. In `pi -p` runs the extension holds the run open until each background agent's notice has run as a turn, and a child agent holds its own settle the same way while its background agents run. `readonly: true` runs an agent without the `edit` and `write` tools. A background agent's notice joins the running turn after its current tool calls, as on Claude Code, so the lead sees a result before it writes its reply. Agents can start agents down to three layers below the main session, and the third layer runs without `agent`, as on Claude Code. Quitting, reloading, or switching sessions stops every running agent, a parent process that exits signals its agents to stop, and a session start stops an agent whose launching `pi` process is gone. In `pi -p`, `/loop` runs its prompt as part of the one run, and scheduling a wakeup returns an error, because the run would end before the wakeup fired. In a child agent, scheduling a wakeup and `ask_user_question` return an error for the same reason and because a child has no user to ask. While a background agent runs, a `bash` line in which any command starts with a foreground `sleep` of two seconds or more is refused with a reminder that the agent's notice arrives on its own, because models otherwise polled with `sleep` and cut agents short. The system prompt also carries Claude Code's sentence on making independent tool calls in one response, which skills that start N agents in one message rely on.

Family names resolve through a new `pi` block in `models.json` to model IDs for the provider the Pi session runs on. On a ChatGPT sign-in, `fable` is GPT-6 Astra, `opus` GPT-6.1 Sol, `sonnet` GPT-6 Sol, and `haiku` GPT-6 Luna, matching the tiers of the Codex defaults. Anthropic and any other provider get the Claude models. Pi warns that Anthropic bills Claude used through Pi per token, even on a Claude subscription, so the Pi docs say so and point Claude plan users at Claude Code. A `pi models:` line in the Pi override sheet, `~/.pi/agent/pstack-models.md`, remaps any family name. `poteto-mode/references/pi-tools.md` maps each Claude tool, model, and skill reference to its Pi equivalent, and `poteto-mode/SKILL.md` points at it once, so no other skill file carries a Pi line. The extension's system prompt carries the same pointer in every session, child agents included. The generator stamps the mapping's Model names table, writes the package version, validates the package manifest, and fails when a row of the mapping's Per-skill notes table names a skill that does not exist. `reflect/scripts/find-transcript.mjs` and `worktree-audit.mjs` read Pi session files, and `worktree-audit.mjs` names every transcripts directory that is missing, not only the first. `find-transcript.mjs` also splits lines on newlines only. It read through Node's `readline`, which breaks at U+2028 and U+2029, so a prompt containing either character was skipped on Claude Code too.

`docs/pi-equivalence.md` lists the 62 Claude Code mechanisms pstack depends on and how Pi provides each one, and a test fails when a row cites a test that does not exist. Offline tests drive the extension against a fake `pi`, `tests/pi/catalog.test.mjs` checks the default model IDs against the installed Pi's catalog, which CI's `Pi extension types` job runs against the pinned release, and `PSTACK_PI_LIVE=1` runs `tests/pi/live.test.mjs` against real Pi. Every row that needs a live check passed it. The root `package.json` declares `typebox` and the optional `@earendil-works/pi-coding-agent` as peer dependencies, a root `bun.lock` pins `typebox`, and the CI job that runs `bun test tests/` first runs `bun install --frozen-lockfile`.

## 0.9.57 - project playbooks on top of the bundled ones

A repository can add playbooks under `.agents/playbooks/`. Each names the bundled playbooks it `extends` and a `when` sentence, and anchors each change on a quoted run of a bundled step's own words, so a project adds its lifecycle without forking pstack or hiding it in a skill only the user can invoke. poteto-mode's Playbooks section tells the agent to open a matching project playbook beside the bundled one, copy the bundled steps verbatim, apply each change at the step it quotes, and stop where the project playbook says. `skills/poteto-mode/scripts/check-playbooks.mjs` fails when a project playbook extends a playbook this version lacks, quotes step text this version no longer has, or writes a change with no straight-quoted anchor, so a pstack upgrade that rewrites a step surfaces instead of silently dropping the project's change. The agent runs it before applying a project playbook, so nobody has to remember it after an upgrade. It checks bulleted and numbered changes, reads CRLF files, and runs when the script is reached through a symlinked install path. `tests/check-playbooks.test.mjs` covers a passing anchor, an unknown base, a stale quote, an unquoted change, a numbered change, a CRLF file and a symlinked script. The `poteto-mode/SKILL.md` fork declaration names the new paragraph.

## 0.9.56 - a watch-pr verdict for a PR with no checks configured

`watch-pr` retried without end on a mergeable PR in a repository with no CI. `resolveChecks` threw `ChecksUnavailable` whenever both check reads were empty, so "no checks exist" and "the checks could not be read" were one failure, and `--status-only` never finished its single pass ([#151](https://github.com/michael-denyer/pstack-claude/issues/151), [#152](https://github.com/michael-denyer/pstack-claude/issues/152)).

Absence of checks is now its own reading. `resolveChecks` returns `no-checks` only when both reads say so: `gh pr checks` exits 1 with `no checks reported on the '<branch>' branch`, and a successful GraphQL query returns `statusCheckRollup: null` for the head commit. `readSnapshot` then accepts it only once GitHub has settled, which means no commit on the PR has a rollup and `mergeable` is not `UNKNOWN`. The snapshot carries the new `ci-none` state, the status table shows `➖ no checks`, and `READY` adds `checks=none reported on the head commit`.

Every other empty result still fails closed as `ChecksUnavailable`: a failed or unauthorized `gh pr checks` beside a null rollup, a rollup that exists but lists no check this reader knows, a head with no rollup on a PR whose earlier commits reported checks, and mergeability GitHub has not computed. A failed GraphQL query still surfaces as its own query error. Conflicts, unresolved review threads, review decisions, drafts, and `mergeStateStatus=BLOCKED` gate a PR with no checks the same way they gate one with clean CI, so a required check that never reported stops at `merge-blocked`.

`transport.test.ts` replays the `gh` output of a no-CI repository through the real reader, and `github.test.ts`, `policy.test.ts`, and `cli.test.ts` cover each one-sided reading, each gate, and the rendering.

## 0.9.55 - effort agent frontmatter that strict YAML reads

The five `poteto-agent-<level>` effort agents wrote their `description` unquoted and opening with a backtick, which a YAML plain scalar cannot start with. Claude Code's loader tolerated it, but `Bun.YAML.parse` and PyYAML reject the block, so a strict reader could not read those agents' frontmatter. The description now opens with `Runs`, and `tests/generate.test.mjs` parses every generated effort agent's frontmatter.

`bun tools/generate.mjs --check` now parses the frontmatter of every file under `agents/` and `effort-agents/` and fails naming each one that is not readable YAML or lacks a `name` or `description`, so CI catches a hand-written agent with the same fault. A new `.pre-commit-config.yaml` runs that check before each commit after `prek install`.

## 0.9.54 - find the transcript a cleared session opened with

After `/clear`, another local command, or a `!` shell command, a transcript's first user records are the command's wrapper (`<command-name>` or `<bash-input>`), its output (`<local-command-stdout>`) and an `isMeta` caveat, not the prompt the user typed. `reflect/scripts/find-transcript.mjs` compared the opening-prompt fragment against the first of those, so it could miss the session it was asked for and return an older one that matched. `openingPrompt` now skips `isMeta` records and those wrappers and returns the first prompt the user typed. A skill invocation, which leads with `<command-message>`, still counts as the typed prompt. `tests/find-transcript.test.mjs` covers a cleared session and a skill-opened one, and the `reflect` skill describes the new stopping point.

## 0.9.53 - name the port's copyright holder

`LICENSE` adds a `Copyright (c) 2026 Michael Denyer` line beside Lauren Tan's, so the port's modifications and additions have a named holder under the same MIT terms. `NOTICE.md`, `NOTICE-skills.md`, and both READMEs name the holder, and the skills-only copies under `poteto-mode/references/licenses/` carry the new line.

## 0.9.52 - name a missing transcripts directory in the audit warning

`worktree-audit.mjs` warns `<dir> not found; LAST_CHAT column will be empty` when the transcripts directory is missing, and keeps the `transcript scan failed` warning for a directory it cannot read. The sync test for a fork that upstream absorbs now runs each dry-run and declaration combination as its own named case.

## 0.9.51 - preserve audit results, skill descriptions, and sync ownership

`worktree-audit.mjs` now catches errors when checking the transcript directory itself. An inaccessible parent directory leaves transcript usage unknown, prints a warning, and keeps otherwise safe worktrees at `review` instead of aborting the table.

The upstream frontmatter normalizer removes every paragraph of a Cursor-only field, including paragraphs separated by empty lines. A multiline `reminder` can no longer append its remaining text to the preceding skill description.

The sync reports a clean merge as `updated` when its final bytes and mode match new upstream. A fork declaration then becomes stale in the same run, and removing it no longer blocks the update. A remaining port mode change still requires its declaration.

## 0.9.50 - the review's open items and the sync's symlink and binary seams

This release closes the items that the code-quality review and its reviewers left open, and it fixes four sync seams that predate the review. The sync no longer writes through a port symlink at or above an upstream path, no longer hands a binary port copy to `git merge-file`, keeps a port file whose only edit is its mode when upstream deletes it, and counts a fork's changed lines from the bytes it compared. Five changes are visible to a user or maintainer. The sync reports the port symlink cases as `symlink` conflicts and a binary port copy under an upstream text edit as a binary conflict (#138). Fourteen Codex prompt stubs drop a sentence that repeated their skill's Codex preamble (#139). `watch-pr` prints shorter status-query detail text when an open PR has no head or base commit (#140). `CHANGES.md` no longer carries the `## Codex port` section (#136). The forked count at upstream pin 12d587d falls from 45 to 44 (#137).

The `## Codex port` section at the end of `CHANGES.md` was a design note, not a release entry, and most of its claims had gone stale, so this release deletes it. Its one current rationale with no other home moves to the Build entry in `CONTEXT.md`. Skills keep upstream's Claude-native wording, and the Codex build resolves tool names through `codex-tools.md`, because a tool-neutral rewrite would fork every upstream skill. The section's reminder to recheck the skill names in `hooks/session-start-context.md` after a rename is now a test, which fails on any `pstack:<name>` or `` `/<name>` `` in the hook context that names no skill. The one link to the section, in `NOTICE.md`, points to `docs/reference.md#codex`. The README's Data handling section lists `watch-pr/live-merge-safety.mjs`, which runs only when started by hand with `--live-disposable` and creates and deletes a private repository on the caller's `gh` account. (#136)

Upstream's `how/SKILL.md` says "Spawn one Task subagent", and no rule or denylist entry caught the phrase, so the port shipped it. `tools/substitutions.json` gains a `Task subagent` rule, and `how` now says to spawn one `` `Agent` `` subagent. A paired denylist regex fails a sync that would write back an unbackticked `Task subagent`, `Task tool`, `Task schema`, or `` Task `model` ``, phrases upstream uses in files the port forks. `databricks.md` takes upstream's deletion of a sentence that pointed at a `databricks-use-dbt-models` skill neither tree carries, so it leaves the forked list and `tools/forks.json`, and the forked count at pin 12d587d falls from 45 to 44. Four Per-skill notes rows in `codex-tools.md` now match their skills. The `arena` row substitutes Codex models for the runners and the cross-judge pool. The `reflect` row points at the session digest that step 1 allows when the transcript finder exits 1. The `swarm` row names a worktree or output directory and the `swarm workers` model. The `why` row names model substitution and marks its `.mcp.json` and `claude mcp list` fallbacks as Claude Code's. (#137)

`tools/sync.mjs` reads a port symlink as a link, the way it reads an upstream one. `portCopy` used `existsSync` and `statSync`, which follow links, so a real run could write upstream's text through a dangling port link and create its target, or merge into a live link's target. A port link at an upstream path is now a `symlink` conflict. A port link at a directory that holds upstream paths is a `symlink` conflict at the link, and the sync reads and writes nothing under it. Before, a real run updated files in the link's target outside the port tree, or threw `EEXIST` after earlier writes had landed. A port link at a port-only path stays port-only. A binary port copy under an upstream text edit fails the run as a binary conflict that names the file, where `git merge-file` used to abort the run with a temp path. A port copy that is not valid UTF-8 now fails the same way. When upstream deletes a file whose port copy changed only its mode, the sync keeps the file as `removed-upstream` instead of deleting it. A fork's changed-line count comes from the bytes `classify` compared, not a second read of the disk, which for a link had diffed the link's path text. `CONTRIBUTING.md` and the `sync.mjs` header describe each case, and both component dry runs print the same report as before. (#138)

The `plan()` producers in `tools/generate.mjs` read each path through one accessor, so two producers that stamp one file compose. A whole-file write throws `<path> is planned twice with different text` when another producer already planned different text for that path, where the later producer used to win silently. `main()` loads `models.json` once and passes it to `plan` and `problems`. Three locals that shadowed exported functions are renamed, and the header comment lists the current sources of truth and no longer names `poteto-agent.md`. The Codex prompt stubs of the 14 skills that carry a stamped Codex preamble drop their `codex-tools.md` sentence, because the preamble under the skill's first heading says the same thing, and a Codex user who ran `/how` read the instruction twice. The other 17 stubs keep it, and every other generated file is byte-identical. (#139)

In `watch-pr`, `landing.ts` holds the port's one set of shape validators, and they throw a retryable `missing-key` `WatcherQueryError` themselves. `github.ts` calls `parseLandingRevision` directly and drops the wrapper that caught a plain `Error` and rethrew it, which takes 13 lines off that fork. `shipping.ts` uses `oneOf`, `nullableText`, and `flag` from `landing.ts` in place of its own copies, and every `ship-pr` message is unchanged. One `watch-pr` output changes. When an open PR has no head or base commit, the status-query failure's `detail` reads `headRefOid must be a non-empty string` in place of `invalid landing revision: "headRefOid must be a non-empty string"`, and the failure drops a `rawValue` that repeated the message. The kind, retryability, verdict, and exit code 7 are unchanged. A ladder test pins blocker priority. `classifyPr` must report each blocker kind over every lower one, and the stack decider must report it before any lower tier in an earlier PR. `policy.ts` is unchanged. `--timeout` threading also stays as it is, because a deadline built in `main` for a supplied runtime would bound the poll loop but not the reader's subprocess kills. (#140)

## 0.9.49 - a planning generator, a fork-burden report, and translation as data

This release carries the structural items from the code-quality review that 0.9.48 began. The generator plans every generated file once and then writes or checks the plan, so CI runs `bun tools/generate.mjs --check` and writes nothing. The sync classifies each path in one function, and its dry-run report shows the fork burden as each fork's changed lines and a list of every port-only file. The port's Cursor translation is data, held as substitution rules and denylist tokens in `tools/substitutions.json` and as lines the generator stamps, so the forked count at upstream pin 12d587d falls from 65 to 45. Every remaining fork is declared in `tools/forks.json`, and the sync fails on an undeclared one. Three changes are visible to users. `watch-pr` exits 7 instead of 5 at one deadline edge, a merged or conflicted sync write keeps a file mode the port set, and the skills-only install no longer carries a `poteto-agent` copy that no skill read.

`CHANGES.md` ended in a 140-line substitution ledger that no tool read and that contradicted the rules the sync runs. It mapped Cursor models to full `claude-*` IDs that `models.json` no longer uses, listed `commands/*.md` stubs that CI rejects, and told a maintainer to re-add `commands/babysit.md`. The ledger is gone, and this file is the release log only. Each rule in `tools/substitutions.json` gives its reason in a `rationale` field, and `CONTRIBUTING.md`, `NOTICE.md`, and `docs/reference.md` point there. (#117)

Upstream formats the `poteto-mode/scripts` TypeScript with Prettier, and the port had no formatter config, so hand formatting in forked files added trailing commas and rewraps that every sync had to merge beside the real changes. `.prettierrc.json` sets `trailingComma: "es5"`, which with Prettier 3.6.2 reproduces every upstream `watch-pr` file at 12d587d. One formatting-only pass covers six forked and nine port-only `watch-pr` files, and `.prettierignore` skips the files upstream does not format with Prettier, two forks that formatting would grow, and `*.mjs`. The vendored-tooling CI job runs `bunx prettier@3.6.2 --check .`. Across the 13 forked `.ts` files the diff against upstream falls from 973 to 786 lines, and sampled one-line upstream edits that conflict fall from 128 to 73. The pin is 3.6.2 because every release from 3.7.0 on rewraps upstream's `types.ts`. Runtime behavior, `package.json`, and `bun.lock` are unchanged, so installs do not reinstall. (#118)

The sync dry run at the pin is the port's ownership map, and it printed bare paths, so a one-line fork and a 319-line fork looked the same and the files the port wrote itself did not appear. Each fork now prints with its changed lines against the derived upstream text, largest first, or `mode` for a fork that differs only in file mode, above a total. A `port-only` list follows, naming every local file that no component carries upstream at its pin, excluded paths aside. The two components nest, so each sync reads the other component's pin with `git ls-tree`, and an unreachable pin for one fails a sync of the other. `changedLines` throws git's stderr when `git diff` fails, so an unreadable file cannot count as zero changed lines. (#119)

`tests/check-plan.test.mjs` sets a 30-second default timeout for its five tests that spawn `node check-plan.mjs`. A starved CI runner had killed the child at bun's 5-second default and failed the `Generated files current` job with no regression behind it. (#120)

`tools/generate.mjs` plans every generated file once, then applies or checks the plan. `plan` returns the exact text of each generated file and the directories the generator owns, and it throws before any write when a source cannot be planned: `VERSION`, the `CHANGES.md` heading, `models.json`, skill frontmatter, the slash-command table, or a region anchor. `apply` writes only files whose text differs, so an unchanged file keeps its mtime, and it refuses a symlink anywhere below the repo root, a guard the manifests, region files, and prompt stubs lacked. `problems` runs the tree checks and returns every failure, not only the first. `bun tools/generate.mjs --check` writes nothing and exits 1 naming each path that would change, and the `Generated files current` CI job runs it in place of regenerating and diffing. Generated output is byte-identical. Three edges differ on purpose: a non-`.md` file in `.codex-plugin/prompts/` is an orphan and is removed, a plan failure writes nothing, and a tree-check failure reports after every output is written. (#121)

The live merge-safety check for `ship-pr` moves from `tools/verify-merge-safety.mjs` to `poteto-mode/scripts/watch-pr/live-merge-safety.mjs`, beside the command it checks. It shared nothing with the generator or the sync, and nothing pointed at it. Its usage line names `bun`, which it spawns. `CONTRIBUTING.md` says what it creates and deletes on the caller's `gh` account and asks for a run before any release that changes `watch-pr/`. The script now ships in every install, because installs copy the whole `scripts/` tree, and it does nothing without `--live-disposable`. (#122)

Five Cursor tokens that the forks translate by hand had neither a substitution rule nor a denylist entry, so a new upstream file that used one would sync clean and ship the Cursor wording. The denylist gains `create-skill`, the unbackticked `generalPurpose`, `agent-transcripts`, `environment: "cloud"`, and `is_background`, each with a hint that names the Claude Code form. None occurs under `plugins/pstack`, so nothing is flagged today, and a sync that writes one fails and names the file and line. (#123)

`watch-pr` models its merge gate, landing revision, and deadline as types. The merge-gate hint in `render.ts` ends in a `satisfies never` check, so a new gate reason fails `tsc` until it has its own hint, where it used to print the changes-requested text. An open PR's facts carry their landing revision from `parsePullRequest`, which removes a second head-and-base check in `readSnapshot`, and the test fake builds PRs through the same parser. One required `WatchDeadline` bounds both the reader and the poll loop, and the loop condition is the only clock check. The exit code changes at the deadline edge. A read that fails past the deadline on its last allowed failure (`--max-query-errors`) reports `BLOCKER status-query` with exit 7 instead of `TIMEOUT` with exit 5, which is upstream's order. Any other read that fails past the deadline emits one `RETRY` line with `retryInSeconds: 0` before the same `TIMEOUT`, whose `sequence` is one higher. Across 67 CLI cases against a fake `gh`, the output is otherwise unchanged. (#124)

The skills-only install no longer carries `poteto-mode/references/agents/poteto-agent.md`, and the generator removes the existing copy. No skill named that path, and `codex-tools.md` tells Codex to spawn an agent that reads `poteto-mode/SKILL.md` directly. The `comment-sicko` copy stays, because `codex-tools.md` tells Codex to read it by path. `NOTICE-skills.md` drops the `poteto-agent` definition to match, and a test fails when a portable agent copy is named by no skill. The comment on `effortAgents` now says the routing contract lives in `poteto-agent`'s description, which the five `poteto-agent-<level>` variants leave out so that none of them reads as a routing target for `/poteto-mode`. (#125)

The Claude and Codex `plugin.json` files and the two marketplace catalogs repeat the plugin's name, author, homepage, repository, license, keywords, category, and source path. A test in `tests/generate.test.mjs` fails when one copy changes without the others, and when a field is missing from both. Versions are left to the generator's check, and the three `description` fields differ by design. (#126)

`tools/sync.mjs` decides each path's outcome in one exported function, `classify`, which returns a tagged result such as `updated`, `forked`, `merged`, `conflicted`, `symlink`, or `deleted`. One loop fills the report, scans for denylist tokens, and applies writes from those outcomes, in place of eleven branches across two loops that each placed their own scan and write. The printed report is unchanged. One behavior changes. A merged or conflicted file keeps the port's file mode when upstream left the mode alone, so a script the port made executable stays executable when upstream edits its text. When both sides change the mode, upstream's mode wins. (#127)

The generator declares the directories it owns in `OWNED_DIRS` (the Codex prompts, the effort agents, `poteto-mode/references/agents`, and `poteto-mode/references/licenses`). Deriving them from each portable copy's parent directory meant a new portable file directly under `references/` would claim that directory and delete the hand-written references beside it. `plan` refuses a portable copy outside the declared directories and a declared directory nested in another. `changes` keeps an owned-directory entry that a planned path runs through, so a nested generated file converges instead of alternating between written and removed. `--check` reports a symlink or non-file refusal alongside every other failure, and a malformed Codex manifest is one reported failure instead of an exception. `CONTRIBUTING.md` notes that `--check` reads the working tree, not the commit. (#128)

The generator tests assert behavior instead of implementation. The locator tests check which lines each locator selects rather than its index tuple. The regions test stamps a marker model into every skill named in `models.json` and looks for it in the committed files. The effort-section test checks the facts a reader acts on rather than seven pinned sentences, and the linked-install test no longer pins headings in upstream-owned files. Tests that repeated what the plan comparison already proves are deleted, and `the working tree breaks no cross-file contract` asserts that `problems` finds nothing, in place of two narrower live-tree checks. (#129)

The forks translated the same upstream phrase by hand in several files, and the translations disagreed. `create-skill` read two different ways, and Cursor's `/loop` became a `loop` command in one playbook and a `loop` skill in another. `tools/substitutions.json` gains 22 rules for the Cursor phrases that recur across upstream files, so each phrase has one port form. They cover `` `Task` ``, the `pstack-models.mdc` rule phrasings, model-default slugs in skill bodies, the transcript and plugin paths under `~/.cursor/`, `create-skill` in three forms, `/loop`, Cursor's built-in babysit skill, cloud agents per PR, `/goal`, and Bugbot triage. Seven shipped sentences move to the rule's form, and "the Task tool" reads "the `Agent` tool" everywhere. The sync parses the table at load and fails naming the rule's index on an unknown field, on a rule with both or neither of `pattern` and `regex`, on a missing `replacement` or `rationale`, and on a literal pattern placed below a shorter one it contains, which the shorter rule would consume first. A misspelled `patern` had compiled to `new RegExp(undefined)` and inserted its replacement between every character. Six files leave the forked list. (#130)

Thirty-two more rules translate Cursor sentences that occur in one upstream file each. They include the transcripts sentence in `automate-me`, the Comment Sicko dispatch in `no-comments`, the model fallbacks in `arena`, `architect`, and `swarm`, five sentences in `worktree-cleanup.md`, the cloud-worker sentences in `swarm`, and the `deslop` lines. A sentence rule pins only its sentence, where a fork pins the whole file against every unrelated upstream edit. Where the upstream sentence carries a Cursor-only parameter or path, a paired denylist token (`cloud_base_branch`, `environment: "local"`, `mcps/`, `Application Support/Cursor`, `cloud-sleeper`) makes an upstream rewording fail the sync instead of passing through untranslated. A test runs every replacement through the whole table and fails when a later rule would rewrite it. No shipped file changes, and two more files leave the forked list. Hunks where the port also rewrote a sentence for policy stay in the forks, because a rule there would encode policy as translation. (#131)

`tools/sync.mjs` reads each version of a path lazily, once, on first access, so `classify`'s early returns skip reads by construction. An upstream symlink over a local directory reports as a `symlink` conflict instead of throwing `EISDIR`, and the old upstream revision is derived only when the comparison needs it, so a malformed old `SKILL.md` cannot abort a sync whose outcome does not depend on it. Excluded and port-only paths are decided from the path listings and never read. `mergeFile` throws when git reports a conflict but prints no markers, where it would have written an empty file that the generator's marker check cannot catch. A per-path failure names its path, and the report loop throws on an outcome kind it has no entry for. The mode rule holds for conflicted writes too, and a file new on both sides has no common ancestor and takes upstream's mode. (#132)

Nineteen files carried a hand-inserted line under their first heading, fourteen the Codex preamble and five the driver-skill line, and both upstream agents carried hand-edited frontmatter. With the rules in place, those lines were the whole fork for twelve files. The generator owns them. The Codex preamble goes on every skill with a row in the Per-skill notes table of `codex-tools.md`, the driver-skill line goes on the playbooks in `DRIVER_PLAYBOOKS`, and either line anywhere else fails the generator. `deriveSkill` stamps the same lines into derived upstream text and derives the port's frontmatter, setting `name` from the directory or file name and dropping Cursor's `mode`, `icon`, `color`, `reminder`, and `is_background` keys. It takes `models` as an argument, which the sync loads once. `codex-tools.md` gains notes rows for `architect`, `arena`, `how`, `reflect`, `swarm`, and `why`, which already carried the preamble with no row behind it. Twelve files leave the forked list, which ends at 45. They are 29 Markdown files and 16 scripts, each with a hunk no rule reproduces. (#133)

The port keeps its policy forks and declares them. `tools/forks.json` has one entry per forked path, 45 under `pstack` and 1 under `cursor-team-kit`. Of the 46, 39 are of kind `policy` and 7 of kind `port-feature`. Each entry carries a `why`, the `since` version, and an `upstream` field that reads `not-proposed` or links an upstream pull request or issue. `tools/sync.mjs` validates the registry on load and throws naming the component and path on an unknown component, a path outside the component, an unknown or missing field, an unknown kind, a malformed `since`, or a bad `upstream`. A forked, mode-only, merged, or conflicted path with no entry fails the sync with exit 1 in both dry and real runs and names each path, and a real run then writes nothing and leaves the pin alone. A merged or conflicted path counts because it still carries port edits. A declared path that is no longer forked or no longer exists prints a warning to delete the entry, and the run still exits 0. The ownership report prints each fork's kind, or `undeclared`, between its changed-line count and its path. `README.md`, `CONTRIBUTING.md`, and `CONTEXT.md` say the port carries named policy forks declared in the registry, and `CONTRIBUTING.md` explains how to add and retire an entry. `NOTICE-skills.md` says the change log records each release and links the registry for the forked files. To give a fork back, land it upstream, sync, and delete its entry when the sync warns that the path is no longer forked. (#134)

## 0.9.48 - parse at the boundary, marked sync conflicts, and store.ts in upstream's shape

A code-quality review of the whole port found three themes: the fork burden was invisible to tooling, two vendored scripts had been rewritten as new code, and shortcuts at the generator and sync boundaries produced defects. This release closes the defects and the largest fork. The structural items follow in later releases.

`watch-pr` reported a complete READY observation as TIMEOUT when its read finished at the deadline, and a `sleep` result returned at the deadline lost its `pending-checks` or `queued-stack` reason. `pollUntilTerminal` in `policy.ts` no longer checks expiry after a step. The terminal result returns first and the loop-top check is the only expiry check, which is upstream's order. Three regression tests in `integrity.test.ts` pin it. (#110)

The generator parsed skill frontmatter with line regexes and trusted the shape of `models.json`. A folded `description: >-` read as the literal `>-`, a CRLF file had no name, and a typo'd tier resolved to `[undefined]` and was stamped into skills with exit 0. `parseFrontmatter` now reads the block with `Bun.YAML`, and `parseModels` checks every key, tier, role, effort, and Codex example before resolving, naming the offending value on failure. The shape checks that lived only in `tests/models.test.mjs` moved into the generator, and the tests now prove each rejection on a fixture. `deriveSkill` rewrites the `disable-model-invocation` flag only inside the frontmatter span. (#111)

The SessionStart hook guessed its runtime from `PLUGIN_ROOT`, so a Claude Code session that inherited that variable read the Codex sheet. Each runtime's hooks file now passes its name: `hooks/hooks.json` runs `session-start.sh claude`, and the new `hooks/codex-hooks.json`, named by `.codex-plugin/plugin.json`, runs `session-start.sh codex`. Any other argument exits 2. The generator validates both hooks files. `setup-pstack` is the one home for the sheet path on every runtime and names the Codex directory `<codex-home>` the way 0.9.45 named `<config>`. Its step 7 had told Codex users to write the sheet under `~/.codex` even when `CODEX_HOME` moved it, the Codex twin of #102. `codex-tools.md` and `docs/reference.md` link to that table instead of repeating a path. Codex asks to trust the hook again after this update because its definition changed. (#112)

`tools/sync.mjs` advanced the upstream pin past unresolved conflicts, so on the next run the conflicted file read as a fork and the upstream change was never offered again. A text conflict is now written into the tree with git's markers (`<<<<<<< local`, `=======`, `>>>>>>> upstream`) and the pin advances. `bun tools/generate.mjs` fails on any marker line under `plugins/pstack` and names the file and line, so CI cannot pass until the conflict is resolved. A three-way binary conflict cannot carry markers and fails the sync with the pin untouched. A port change to a file's mode alone stays forked instead of being reverted and reported as an update, and a file upstream deleted that the port had edited prints as `now port-only`. (#113)

`orch/store.ts` had been split into four files and reformatted in 0.9.24, so a one-line upstream edit conflicted on 72% of its lines and the local file exported 16 of upstream's 33 names. An upstream `orch.ts` that imported a missing type would sync cleanly and then fail typecheck. `store.ts` is upstream's file again plus the port's four one-line guards: `atomicWrite` cleanup, a nested-paren `gt` status, dash-leading branch names, and single-line `status.md` cells. `orch.test.ts` is upstream's file plus one appended `port guards` block. `types.ts`, `frontier.ts`, and `status.ts` are deleted, and the `scheduleMutation` queue with them, since every `runStore` call site runs one operation per handle and the lock file guards between processes. The 0.9.24 note that the split preserved the public imports no longer applies. (#114)

`worktree-audit.sh` needed `jq` and `rg` and mixed discovery with classification across 275 lines of shell. `worktree-audit.mjs` replaces it. Git and `gh` are called from a thin shell, every transcript under the projects directory is read once, and a `classify` function over eight facts decides each row, with a table test per combination and fixture tests for trunk resolution. On a real clone with seven worktrees the output was byte-identical to the shell script's. Only `.jsonl` transcripts are scanned, `gh` stderr no longer lands in the parsed JSON, a detached worktree prints `unknown` in the REMOTE column, and a `git worktree list` failure exits non-zero instead of printing an empty table. The script imports the transcript walker from `reflect/scripts/find-transcript.mjs`, so a skills-only install needs both `poteto-mode` and `reflect`. `jq` and `rg` are no longer prerequisites, and the 0.9.33 and earlier entries that name `worktree-audit.sh` describe the old script. (#116)

## 0.9.47 - directory listing metadata and a plugin-root README

The Claude plugin directory reads four listing URLs from `plugin.json` that the manifest did not carry: `documentationUrl`, `supportUrl`, `privacyPolicyUrl`, and `termsOfServiceUrl`. They now point at `docs/reference.md`, the issue tracker, the README's Data handling section, and the MIT license. Claude Code ignores the keys at load time, as it does `icon`.

The directory shows the README in the plugin folder as the listing description, and `plugins/pstack/` had none; the repository README sat one level up with relative links that do not resolve from the plugin folder. `plugins/pstack/README.md` now describes the plugin, what it contains, and what it touches, with absolute links.

The repository README's Data handling section names each part that reads or calls anything: the hook reads one sheet from the runtime's config directory, the PR scripts call `gh` with the user's own login and install one pinned dependency on first use, and the audit script and two playbooks read local transcripts. The directory's security scan compares disclosed behavior with the source, and the earlier one-sentence version disclosed none of it.

## 0.9.46 - plugin directory submission holds

The Claude plugin directory validator held the submission on two files it could not read statically. The SessionStart hook resolved its mandate file through `$(dirname "$0")`, which a static reader of `hooks.json` cannot follow; it now names `${CLAUDE_PLUGIN_ROOT}/hooks/session-start-context.md` literally and carries a `.sh` extension so CI's shellcheck job lints it too. `hooks.json` points at the renamed file. Both runtimes export `CLAUDE_PLUGIN_ROOT`, so the behavior is unchanged and `tests/session-hook.test.mjs` still runs the shipped command under each.

The eval playbook listed the blinding keywords in backticks, and the validator read the backticked `eval` as a shell execute pattern and flagged the file as a download-and-run risk. The list is now plain words with the same meaning.

Two holds need a note in the submission rather than a change. The plugin's PR-watching scripts call the user's own `gh` login to act on the user's own pull requests, which is the plugin's purpose, not an unrelated credential. The name `pstack` is upstream's name (`cursor/plugins/pstack`), and the installed `pstack:` namespace depends on it.

## 0.9.45 - respect CLAUDE_CONFIG_DIR for the override sheet

The Claude Code SessionStart hook read `$HOME/.claude/pstack-models.md` even when `CLAUDE_CONFIG_DIR` pointed Claude Code at another directory, so a `session hook: off` line in the active configuration had no effect. The skills named the same fixed path, so an agent that read the sheet directly fell back to the defaults. Reported in #102.

The hook now reads `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/pstack-models.md`, the same fallback the Codex branch uses for `CODEX_HOME`. `setup-pstack` calls the directory `<config>` and writes the sheet and its `CLAUDE.md` include there.

The shared skills no longer name a runtime's path. They are shared by Claude Code, Codex, opencode, and Gemini CLI, so `~/.claude/pstack-models.md` was wrong on three of them, and a shell expression would have needed a gated shell step before `Read`. The skills that use the sheet (`arena`, `architect`, `how`, `interrogate`, `poteto-mode`, `reflect`, `swarm`, `why`) now call it `pstack-models.md`. The stamped Models section in `tools/generate.mjs` says `/setup-pstack` lists its path per runtime, and the `tools/substitutions.json` rewrite for Cursor's `~/.cursor/rules/pstack-models.mdc` produces the same name. The path lives only in `setup-pstack`'s runtime table and the hook. The eight skills are forked from upstream, so a sync at the pinned SHA does not rewrite them, and this change edits them directly.

This is a port-local change. The sheet name is the port's translation of Cursor's rule file, and the Claude Code hook exists only in this port.

**Verified.** `tests/session-hook.test.mjs` gains a `claude with CLAUDE_CONFIG_DIR` runtime. Its `session hook: off` case fails on 0.9.44 and passes here.

## 0.9.44 - reasoning effort per role through effort agents

A role value in `~/.claude/pstack-models.md` may name a reasoning effort after its model, as in `arena runners: opus @xhigh, fable @max`. Each panel entry takes its own level. The Claude Code `Agent` call has no effort parameter, but a custom subagent's `effort` frontmatter overrides the session's effort while it runs. The generator therefore writes two agents per level in the new `models.json` `efforts` list: `effort-agents/effort-<level>.md`, a full-tool pstack subagent with its own one-line prompt, and `effort-agents/poteto-agent-<level>.md`, which carries poteto-agent's body. Neither sets `model`, so the caller still passes the role's model. Codex and the skills-only harnesses ignore the agents, and a sheet without `@` behaves as before. Contributed by @marcelormendes in #90.

A role value without a level keeps the parent session's effort, because `defaultEffort` in `models.json` is `session`. The sheet's `default effort` line sets a level for every such role, as in `default effort: medium`. `setup-pstack` asks for the default and writes the line.

Every skill that owns a role gets a stamped `## Reasoning effort` section, which `deriveSkill` appends on sync like the Models section. The section picks the agent from the `subagent_type` the caller would otherwise use. `pstack:poteto-agent` becomes `pstack:poteto-agent-<level>`, and `general-purpose` or no type becomes `pstack:effort-<level>`. That covers `arena` and `architect`, which name no type, whether they run alone or under poteto-mode. `inherit-parent @high` and `auto @high` still omit `model`. On Codex, the section and `codex-tools.md` pass the level as `spawn_agent`'s `reasoning_effort`, and `setup-pstack` pastes the `default effort` line into `AGENTS.md` with the model rows. `setup-pstack` asks for an optional level per role and validates it, and the override-sheet preamble documents the suffix.

The generated agents live in `plugins/pstack/effort-agents/`, which the generator owns outright. It removes any other entry there and refuses to write through a symlink, so it never touches the hand-written agents in `agents/`, and a deleted directory regenerates. The `agents` list in `.claude-plugin/plugin.json` names every file in both directories, because a custom list replaces the default `agents/` directory. `claude plugin validate` accepts file paths there but not directories. The generator stamps the list, and a test fails when it misses a file.

**Verified.** `bun test tests/` and `bun tools/generate.mjs` results are in the PR. Live effort per turn on Claude Code 2.1.280 was read from session transcripts in #90 for `swarm`, `interrogate`, and direct spawns. With the built-in default briefly set to `medium`, a `swarm` run on `opus` in a `--effort low` session dispatched `pstack:effort-medium`, and the worker's turns ran at `medium`. The same run on `haiku` dispatched `general-purpose`, so a configured default depends on the parent model following the stamped rule. `arena` and `architect` were not run live.

## 0.9.43 - watch-pr stops at the review gate

`watch-pr` reported READY with exit 0 for a PR that GitHub would not merge. Its readiness proof checked conflicts, review threads, CI, draft state, and `CHANGES_REQUESTED`, but not `REVIEW_REQUIRED`. `assessGitHubMerge` also accepts `mergeStateStatus: BLOCKED` when the head rollup is not failing, so a PR held only by a required approval passed every check. The Review column printed ✅ because it looked only at threads and review automation.

Such a PR now ends in the terminal `merge-gate` blocker with exit 6, the path `CHANGES_REQUESTED` already takes. The reason is `review-required` when `reviewDecision` is `REVIEW_REQUIRED`, and `merge-blocked` when `mergeStateStatus` is `BLOCKED` for another branch protection rule, such as signed commits or a required check that never reported. Both reasons wait while checks are still pending, as `draft-pr` does. This applies in single, `--stack`, and `--queued-stack` mode. The watcher hands off at the gate instead of waiting on it, because the shipping playbook routes human approval gates to a wait of its own. `ReadyPr`'s `reviewDecision` type excludes `REVIEW_REQUIRED`. The status table shows 👀 review required and ⛔ blocked.

This is a port-local edit to upstream's vendored `watch-pr`. It belongs upstream as well, and the next sync that touches `policy.ts` must keep it.

**Verified.** `bun test orch watch-pr` gives 118 pass, 0 fail, including four `review gate` cases in `policy.test.ts`. `bun run typecheck` is clean. For a PR with `REVIEW_REQUIRED` and `BLOCKED`, the 0.9.42 policy classifies it as ready and this build reports the `review-required` blocker.

## 0.9.42 - watcher check states and script edge cases

`watch-pr` fails a check whose state is a completed conclusion that gh puts in its pending bucket, such as `STARTUP_FAILURE` or `STALE`. Before, the watcher waited on such a check until its timeout, and forever under the default `--timeout 0`. When `--pr` is omitted, it refuses to pair the checkout's PR number with a different `--owner` or `--repo`. It also refuses stack discovery when `gh pr list` returns a full page of 300 open PRs, because a full page may have cut the bottom of the stack.

`worktree-audit.sh` searches transcripts with `rg --no-config -uu`, so an ignore file or a user rg config can no longer hide a live chat. A missing transcripts directory prints a warning and moves a worktree from `safe` to `review`. `check-plan.mjs` treats a fence indented inside a list item as a fence. `find-transcript.mjs` runs under node when it is invoked through a symlinked path. `log.sh` prefixes a cell that starts with `"`, which a quote-aware TSV reader would otherwise unwrap. This release forks `find-transcript.mjs` and `log.sh` from upstream.

`tools/sync.mjs` gives a written file the upstream file's mode, detects binaries by content, and reports an upstream symlink as a conflict without following it. It rethrows git errors instead of counting them as conflict hunks. `tools/upstream.json` excludes the eleven `cursor-team-kit` skills the port does not carry.

## 0.9.41 - model tiers and shape-based sync rules

`plugins/pstack/models.json` names three tiers, `default`, `strongest`, and `panel`, and each role names the tier it runs on. The Codex mapping reads the same keys from the `codex` block, so it no longer infers the strongest roles from which single-model roles differ from the default. Under that inference, moving a role to `haiku` listed it as a strongest-model role. `available` is a plain list of the family names the `Agent` tool accepts. Stamped output is unchanged.

The generator's stray-model scan builds its pattern from `available`. It still rejects a full `claude-*` ID and now also rejects a backticked family name such as `` `fable` `` outside a stamped region, which the old `claude-*` pattern let through. `poteto-mode`, `setup-pstack`, and `codex-tools.md` point at the Models sections instead of listing the names.

`tools/substitutions.json` rules can match a `regex` and be limited to paths matching `files`. Two rules rewrite any vendor's ``(default `<slug>`)``, pointing playbooks at poteto-mode's Models section and a skill body at its own. The denylist catches any Cursor slug with an effort suffix, such as `gpt-6-sol-max`, in place of the `gpt-5.6-` prefix. A dry run at `12d587d` reports 64 forked and 59 unchanged files, the same as 0.9.40, with no denylist hits.

`check-plan.mjs` accepts one lanes phrasing again, the one the port's plan skeleton writes.

The `setup-pstack` step that rewrites full model IDs in an old override sheet comes out in 0.10.0.

## 0.9.40 - name models the way the Agent tool accepts them

The Claude Code `Agent` tool takes `opus`, `fable`, `sonnet`, or `haiku` as `model` and rejects full IDs such as `claude-opus-5-5`, checked against the tool schema on Claude Code 2.1.281. Every default in `models.json` was a full ID, so each subagent's first dispatch failed and the skills recovered through their rejection fallback. `models.json` now names the four family names, and the generator restamped the `## Models` sections, the interrogate reviewer table, and setup-pstack's override sheet and available-model line. `tests/models.test.mjs` fails if `available` names anything the tool does not accept.

A family name runs that family's current model, so a role can no longer pick between Opus versions. `/setup-pstack` rewrites full IDs in an existing sheet to their family names and lists the rewrites. Until it is rerun, an old sheet still costs one rejected dispatch per subagent before the fallback.

## 0.9.39 - sync to upstream 12d587d (v0.15.5)

The upstream pin moves from `e8d856f` to `12d587d`, upstream v0.15.5. The range carries upstream's punctuation pass (semicolons, long dashes, and connector colons become periods or commas), operator-neutral pronouns, cuts of instructions that current models no longer need, code-ready rounds and multiple audit lanes in the autopilot and multi-phase playbooks, a patch-id noise rule in shipping, and role-line reads for the panel skills with an alias and rejection fallback. `how` and `why` name the override-sheet role line each spawn reads. Measured with `bun tools/sync.mjs pstack 12d587d`: 37 files written clean, 13 merged three-way, 22 unchanged, 35 excluded, 23 forked with upstream untouched, and 28 conflicted files resolved by hand.

Port policy is unchanged where it diverges from upstream. The autopilots stop at merge-ready for the operator's click, `shipping` keeps the watcher-owned blocker classification, and `feature` keeps the per-delegate worktree. Model defaults stay in `models.json`, so upstream's move to Opus 5.5 and Grok 4.7 does not change any role. The reasoning-budget step upstream added to `setup-pstack` is not ported, because Claude Code model slugs carry no effort token.

`tools/substitutions.json` rewrites ``(default `grok-4.7-xhigh-fast`)`` to the Models-section pointer, as it already did for the Fable default. Without it the clean sync wrote the Grok slug into `hillclimb.md` and `perf-issue.md`. The denylist now rejects `grok-`, `gpt-5.6-`, and `pstack-models.mdc`, so a Cursor model slug or rule path that no substitution covers fails the sync.

## 0.9.38 - use GPT-6 models for Codex

Codex model examples use GPT-6 Sol for single-model roles and GPT-6 Astra, Sol, and Luna for panels. The Codex panel configuration is named `panel` instead of `panelQuad` because it now has three models. Claude model defaults are unchanged.

## 0.9.37 - move the Opus roles to Opus 5.5

`plugins/pstack/models.json` names `claude-opus-5-5` where it named `claude-opus-5`: the single-role default, the panel, and every single-model role that ran Opus 5 (`feature, refactoring`, `judgment and prose`, `how explorer`, `how explainer`, `why investigators`, `why synthesizer`, `reflect tooling`, `reflect judgment, divergent, synthesizer`, `swarm workers`). The generator restamped the `## Models` sections, the interrogate reviewer table, and setup-pstack's override sheet and available-model line. Opus 5.5 joins the available-model list as `Opus 5.5`; Opus 5 stays there for `/setup-pstack` overrides. The Fable roles are unchanged. The pin remains at `e8d856f`.

## 0.9.36 - Babysit confirms the first status read

This is a deliberate local fork. Preserve it during upstream sync.

The Babysit playbook took a PR number or a status from the request and never said to check that the first status read was about that PR or stack. Step 2 makes the merge frontier the only PR that matters, but no step said to name it before acting. Step 6 now says to confirm that the PR or stack the first status read reports matches the request, and to name the current merge frontier. The sentence adds no command. On GitHub the watcher already answers both: `--stack` follows the connected open stack from one `--pr`, and its verdict carries `frontier`. A request may name a stack by any PR in it, so the requested PR does not have to be the frontier. Step 1 stays identical to upstream.

## 0.9.35 - route Codex sessions through pstack

The bundled `SessionStart` hook now runs on both Claude Code and Codex. A runtime-aware executable reads `session hook` from `~/.claude/pstack-models.md` or `~/.codex/pstack-models.md`, while the Codex manifest explicitly declares the shared hook and includes resume events. The setup skill, Codex mapping, README, and reference explain Codex's `/hooks` trust step and the difference between native-plugin and skills-only installs. Tests execute the shipped command under both runtime environments and cover missing, on, and off settings. The README now leads with installation, a first task, and a workflow diagram; the slash-command table, runtime notes, dependencies, and maintenance documentation move to `docs/reference.md`, which the generator reads for the Codex prompt stubs. The upstream pin remains at `e8d856f`.

## 0.9.34 - improve agent workflow reliability

These workflow changes are deliberate local forks. Preserve them during upstream sync.

- Testing guidance evaluates the defects a test detects. Required absence, explicit default-value contracts, useful comparisons, and shared setup remain valid. Weak assertions need stronger expectations when correctness requires a particular result.
- Debugging guidance challenges the assumption shared by failed fixes. Per-actor measurements apply when the hypothesis concerns uneven allocation; an even distribution does not rule out a shared defect.
- Shipping binds immediate merges to the verified head and requires durable verification gates for future merges. The watcher and `ship-pr` share a landing revision containing the repository, PR, head, base branch, and base commit. `ship-pr` owns pending-merge inspection, cancellation, and readback; changed or unreadable state refuses a rewrite. Explicit remote leases protect concurrent changes, and child rebases exclude a squashed parent's old commits. Local state-transition and Git tests cover these contracts; a disposable GitHub verifier exercises the service boundary.
- Decision records distinguish attributable human instructions from agent interpretations. Missing originals leave exact scope uncertain, and copied summaries remain one evidence chain. Component ownership narrows irrelevant investigations without blocking relevant cross-component work.
- Pause checkpoints use one locator under the Git common directory across runtimes and worktrees. `resume.mjs` validates notes and artifacts before atomically publishing the latest pointer; pickup reads it from project identity alone and checks content hashes and links. Continuing work does not trigger a pause.
- Architecture guidance reconciles accepted deviations with the saved design before the next implementation unit. Local changes can leave the shared contract intact; unaccepted behavior cannot rewrite the agreement.

## 0.9.33 - worktree-audit resolves the trunk from the remote

`worktree-audit.sh` read the trunk as a literal `main` in both its fetch and its `git merge-base --is-ancestor` check. On a repo that trunks anywhere else the fetch failed, the run warned once, and every worktree came back `MERGED=?`, which never reaches the `safe` bucket, so a merged worktree read as unresolved and the prune audit stopped pruning. The script now asks the remote with `git ls-remote --symref origin HEAD`, which is plumbing and needs no locale pin or placeholder matching, and uses `main` only when the remote publishes no usable HEAD. An explicit fetch refspec updates the trunk's remote-tracking ref even in a single-branch clone. Regression tests use local Git remotes to cover non-main trunks, missing cached HEADs, single-branch clones, and unknown remote HEADs. The pin remains at `e8d856f`.

## 0.9.32 - setup-pstack toggles the session hook and names the sheet per runtime

`setup-pstack` asks whether the SessionStart hook should route tasks, default on, and records the answer as a `session hook: on` or `off` line in `~/.claude/pstack-models.md`; the generator emits that line in the sheet block. `hooks.json` greps for `session hook: off` before injecting the mandate, so the choice survives plugin updates, replacing the README advice to delete `hooks.json`. `tests/session-hook.test.mjs` runs the shipped command under a temp HOME for no sheet, on, and off. The skill gains an Other runtimes table naming the sheet path, load mechanism, and model listing for Codex, opencode, Gemini CLI, and Prime Agent; the opencode and Gemini rows come from published docs with no live session recorded, and the table is the one place that names the sheet path per runtime. The generator locates the sheet block by the step's title rather than its number, so inserting a step no longer moves the anchor. The pin remains at `e8d856f`.

## 0.9.31 - tighten the SessionStart mandate gate

`hooks/session-start-context.md` names three criteria for entering `poteto-mode`: more than one file or a signature other files call, a design or architecture choice, a bug with an unknown cause or a performance issue. Below the bar the agent works directly and verifies on the real artifact. Before, anything beyond a one-line edit routed in, and the skill has no small-task path, so a contained one-file change paid for `how`, `architect`, and a delegate. The direct-entry list now carries skill names only, and the subagent clause is gone: SessionStart does not fire for Agent-tool subagents, which start from their own system prompt, the task, CLAUDE.md, git status, and preloaded skills. The hook is 147 words, down from 176. The README describes the bar. The pin remains at `e8d856f`.

## 0.9.30 - move the Fable roles to Fable 5.1

`plugins/pstack/models.json` names `claude-fable-5-1` where it named `claude-fable-5`: the panel, the available-model list (label `Fable 5.1`), and the four single-model roles `bug-fix`, `perf-issue`, `hillclimb`, and `strongest judgment`. The generator restamped the `## Models` sections of `poteto-mode`, `arena`, `architect`, and `interrogate`, the interrogate reviewer table, and setup-pstack's override sheet and available-model line. The README panel row states the new default. Fable 5 leaves the available-model list. The pin remains at `e8d856f`.

## 0.9.29 - the verify driver and the todolist resolve on Claude Code

Two reports from @Graham3324 (#71, #72), with the isolating experiments that fixed the wording.

The playbooks previously directed UI verification to bundled `/verify`, which only the user can invoke. Driver selection now lives in `poteto-mode` Non-negotiables, and playbooks link there. The sync substitution translates `control skill` to `driver skill`; diagnostics point to the same policy. `create-verification-skill` writes `.claude/skills/verify/`, and maintenance accepts that directory and older `verify-*` skills. A root project skill replaces bundled `/verify` on [Claude Code 2.1.200 or later](https://code.claude.com/docs/en/skills#run-and-verify-your-app).

The todolist policy uses the session's task-tracking tools or an uncommitted `todo.md` checklist that retains skipped steps. Claude Code's [documented task-tool opt-in](https://code.claude.com/docs/en/tools-reference#task-tool-availability), `CLAUDE_CODE_ENABLE_TODO_TOOLS=1`, can be scoped through a project's `.claude/settings.local.json`. Defaults depend on the model. Issue-linked rule pins and a scan of current skill prose protect both fixes during later syncs. The pin remains at `e8d856f`.

## 0.9.28 - discovery keywords on both plugin manifests

The two plugin manifests carried seven keywords, all of which name the project or its own vocabulary: `pstack`, `poteto-mode`, `workflow`, `principles`, `agent-style`, `subagents`, `unslop`. A reader who searches any of them already knows the plugin exists. Nine terms describing what the skills do and where they run join them: `claude-code`, `skills`, `tdd`, `code-review`, `parallel-agents`, `codex`, `opencode`, `gemini-cli`, `prime-agent`. The four non-Claude runtimes are each named where the previous list named none. Metadata only: no skill text, tool behavior, or upstream pin changes. The pin remains at `e8d856f`.

## 0.9.27 - the sync tool runs the three-way merge itself

`tools/sync.mjs` classified every file it could not write cleanly as `manual`, one word covering three unrelated facts: upstream never touched the file and the port forked it, upstream changed it and the fork does not overlap, or upstream changed it and the fork does. The operator recovered the fact by diffing the two upstream trees by hand, once per file, on every sync. At the `e8d856f` sync the tool listed 57 manual files. 24 of them were untouched upstream, 9 were mergeable by machine, and 24 were real conflicts.

Each fact is now its own state. A file upstream left alone is reported as a forked count and left alone. Non-overlapping edits go through `git merge-file` and are written with kind `merged`. Only a real conflict reaches the operator, carrying its hunk count. Binaries that differ three ways and files upstream deleted that the port had edited join the same `conflicts` list under a typed reason. A file that is new upstream but already present locally has no common ancestor, so it merges against an empty base and surfaces as a conflict. `report.manual` is gone with no compatibility alias. The all-or-nothing invariant holds: merged buffers are denylist-scanned like any other write, and a hit or a dry run still leaves the tree untouched. Rerunning the previous pin through the new tool prints 24 forked, 9 merged, and 24 conflicts in place of the 57 bare filenames.

Two cleanups in the same rewrite. An `exclude` entry's trailing slash never changed the match, since walked paths never end in one, so the entry is normalized once and the comment no longer claims two rules. One `carried(dir)` helper walks, relativizes, and filters both trees, replacing the duplicated pair in each loop. `plugins/pstack/models.json` returns to one row per entry, 38 lines rather than the 161 a `JSON.stringify` rewrite produced, and `tests/models.test.mjs` now fails on any exploded rewrite. The `generalPurpose` substitution gains the rationale every other rule already carried. The upstream pin remains at `e8d856f`.

## 0.9.26 - sync to upstream e8d856f, the September density pass

The upstream pin moves from `7314f72` to `e8d856f`, upstream's deletion-only density and mannered-prose pass across the skill tree, still versioned v0.14.8 upstream. Two new principle leaves arrive, `principle-attack-the-premise` and `principle-test-behavior-not-implementation`, indexed in `poteto-mode`. The `how` skill loses its Critique Mode along with `references/critic-prompt.md` and `references/critique-rubric.md`; the `how critics` role leaves `models.json`, the override-sheet example, and the README panel row. `opening-a-pr` and `technical-writing` carry upstream's PR-body briefing rules. Port-side policy is unchanged where it diverges from upstream: the autopilot playbooks still stop at merge-ready for the operator's click, `shipping` keeps the watcher-owned blocker classification, and `feature` keeps the per-delegate worktree rule.

`tools/upstream.json` gains an `exclude` list per component for the paths the port deliberately does not carry (`.cursor-plugin/`, `assets/`, `automations/`, `docs/`, `skills/make-bot-ui/`, upstream's `README.md`, `LICENSE`, and `.gitignore`). `tools/sync.mjs` skips them on both walks, so a real run at the pinned SHA now exits 0 instead of failing on Benny's `.cursor/` paths. One new substitution rewrites `generalPurpose` to `general-purpose`. Measured with `bun tools/sync.mjs pstack e8d856f`: 34 files written clean, 2 deleted, 35 excluded; 33 forked files that upstream also touched were merged three-way against the port's derivation of both upstream trees, 9 clean and 24 by hand.

## 0.9.25 - fix Codex entry points, sync validation, and stack discovery

Duplicate-head rejection is limited to branches traversed in the requested PR stack. The two autopilot playbooks keep the standing-objective instruction without naming the unsupported command, so their installed text passes the expanded sync denylist. Fourteen skill entry points again link to the Codex mapping, preserving direct invocation on skills-only installs.

These are deliberate port-side corrections. The upstream pin remains at `7314f72`.

## 0.9.24 - close the full-code review findings

The PR watcher reads every review-thread page, rejects non-advancing cursors, and checks that the PR head stayed unchanged while collecting evidence. Ready verdicts include that head SHA; a missing commit no longer looks like an explicitly absent rollup. Stack discovery keeps fork branches separate from repository-local branches and rejects cycles. One monotonic deadline covers discovery, subprocesses, polling, and retry delays; an expired command is killed and reaped before the watcher exits.

Upstream sync validates the planned installed text before writing or deleting anything. Unchanged files and manual local contents are scanned too, so retrying a rejected sync cannot bypass validation. Worktree audit parses complete NUL-delimited Git records, preserves spaces in paths, and requires ancestry or an exact merged PR head before suggesting removal. Closed PRs, commits added after a merge, and failed probes do not establish safety.

The orchestration store serializes complete mutations per handle. Concurrent additions and updates no longer overwrite each other; a failed mutation does not poison the queue. Closing rejects new operations, drains accepted writes, and releases the process lock once. Frontier discovery, status rendering, and shared types leave the oversized store module, with existing public imports and file formats preserved.

These are deliberate port-side corrections to vendored runtime behavior. The upstream pin remains at `7314f72`.

## 0.9.23 - sync boundary in code, generator region model, dead layers removed

Fixes from a whole-repo code quality review. The upstream pin stays at `7314f72`. Prose in upstream-owned skills changes only where a port addition is removed.

The sync tool now compares a local file against the port's full derivation of the upstream file, not just the string substitutions. `deriveSkill` in `tools/generate.mjs` drops `disable-model-invocation` on a public skill, swaps it for `user-invocable: false` on a `principle-*` leaf, appends the `## Models` section as the last H2 where upstream has none, and stamps the generator's regions; `tools/sync.mjs` applies it before comparing. The `menu-description` key leaves all 31 public `SKILL.md` files: the README slash-command table is now the source of the Codex slash-menu text and order, and `readmeCommands` checks its row set against the public skills by name. The fourteen hand-written Platform notes leave the skills; the generated Codex stub carries the generic sentence and `codex-tools.md` gains a Per-skill notes table. Eight substitution rules encode rewrites the port applied by hand on every sync, and the `.cursor/rules/` rule no longer mangles the override-sheet path. Measured with `bun tools/sync.mjs pstack 7314f72 --dry-run`: the pstack component goes from 43 clean and 87 manual-merge files to 76 clean and 47; cursor-team-kit from 0 and 7 to 6 and 1. The sync also deletes files upstream removed when the port never edited them, reports structured entries instead of prefixed strings, and offers `--dry-run`.

`tools/generate.mjs` locates every stamped region once. `regions(models)` lists each owned span as file, locator, and renderer; `applyRegions` stamps from it and the stray-slug scan exempts from it, so a `claude-*` slug under a `## Models` heading in a file the generator does not own is now a stray. The four static layout invariants (no `commands/`, no `disable-model-invocation`, hidden principle leaves, namespaced agent dispatch) throw from `agentSkills` and `validatePluginLayout` inside the generator; `tests/skill-collision-repro.sh` keeps only its behavioral leg and the `invariants` CI job is gone. `validateProsePaths` resolves each backticked path against its file and the plugin root and fails on a real file outside the skills tree, replacing a verb regex and a prefix list that matched no live token. One directory walker in `tools/validate-skills.mjs` serves all three tools and skips `node_modules`, which had made `bun test tests/` and the generator fail on any machine that ran the vendored tooling's install. `models.json` writes the panel once (`"models": "panel"`).

Layers built for conditions that no longer hold are removed. The SessionStart hook is one `cat` command in `hooks.json` with `shell: bash`; `run-hook.cmd`, `session-start`, and `LICENSE-superpowers` are gone. `bootstrap.ts` no longer re-executes the process after installing (both CLIs already defer the `commander` import) and installs production dependencies only, 244 KB instead of 37 MB. The `commander` pin follows upstream again; Dependabot's npm entry and `dependabot-lockfile.yml` are gone. The `scripts` typecheck covers `orch/` and `bootstrap.ts` through a root `tsconfig.json`. The skills-only CI job installs for one agent and stops at the diff; the `actions-pinned` grep that restated zizmor's audit is gone. `worktree-audit.sh` reports prunable worktrees as such instead of as `review` rows with blank columns, and runs on GNU coreutils. `babysit` links the upstream `bugbot-triage.md` instead of a drifted copy, delegates to `fix-ci`, `fix-merge-conflicts`, and `get-pr-comments`, and no longer claims poteto-mode opens it on PR open.

New tests: `tests/generate.test.mjs` (locators, regions, `deriveSkill`, `readmeCommands`, `stampVersion`, `assertChangesHeading`, `validateCodexMarketplace`, `validateHooks`), `tests/models.test.mjs` (schema, panel by reference, every role label named by its skill), `tests/readme-facts.test.mjs` (the counts and upstream SHA the README states), `tests/skill-references.test.mjs` (prose skill names resolve, Principles index equals the leaves), and fixture cases in `tests/sync.test.mjs` and `tests/invariants.test.mjs` for deletion propagation, dry run, derivation, and each invariant.

Findings left to upstream rather than forked: the `orch/store.ts` decomposition and its hardwired Graphite adapter, the duplicated `countLine`, conflict predicate, and URL check, and `classifyPr` as a one-row special case of the stack decision.

## 0.9.22 - Codex counterpart for the Fable roles

Lands #53 (contributed by @tlmader) on top of #54. `models.json` gains `codex.strongestRoleExample`, and `codexModelNamesSection` in `tools/generate.mjs` renders a bullet for every role whose single Claude model is not the single-role default (today `bug-fix`, `perf-issue`, `hillclimb`, and `strongest judgment`), pointing them at `gpt-6-astra`. The list is derived from the role table, so a role moving on or off Fable restamps the Codex guidance with it. The single-role example returns to `gpt-5.6-sol` as the Opus counterpart; the Astra, Sol, Terra, Luna quad from #54 is unchanged. `tests/agent-skills.test.mjs` renders the section from the real `models.json` and asserts the bullet names all four roles.

## 0.9.21 - agent mechanics and production-session gaps

Fixes from #58 and the seven judgment gaps in #59 (both by @synergenix19), reported from a poteto-mode session that ran a real backend change through review, merge, deploy, and `reflect`. The upstream pin stays at `7314f72`.

Every dispatch of a plugin agent names it `pstack:poteto-agent` or `pstack:comment-sicko`. A plugin's agents register under the plugin namespace and the bare name errors on install. #58 covered the poteto-mode site; this release covers the other three, and `tests/skill-collision-repro.sh` now fails on any bare `subagent_type` that matches a file in `plugins/pstack/agents/`.

`reflect` step 1 runs `skills/reflect/scripts/find-transcript.mjs` instead of a scan re-derived each session. The finder covers the flat, nested, and subagent layouts newest first, streams each candidate, and stops at its first `user` record; the first line of a transcript is session metadata, which is why the old first-line check never matched. `tests/find-transcript.test.mjs` covers the layouts, string and block content, a truncated trailing line, and the CLI exit codes.

poteto-mode's Subagents section says to stop an abandoned agent and confirm the stop before re-delegating, because `completed` in the agent listing means notified rather than exited. `feature.md` gives every file-writing delegate its own worktree. `opening-a-pr.md` drains the live agent roster, grandchildren included, before any commit, merge, or deploy from a worktree. `principle-prove-it-works` verifies the process behind an outcome and requires the failure content of a red check, not the assertion line; `tdd` step 4 says the same. `recall` sweeps every location the project's rules name before reporting anything as unrecorded. `blast-radius` triggers on a brief that asserts something about existing code, before design. poteto-mode's triggers add loading a managed platform's skill before its CLI, and choosing a finding's artifact by severity rather than by where it turned up. `tests/skill-rules.test.mjs` pins each of these sentences so a manual upstream merge cannot drop one unnoticed.

## 0.9.20 - plan and shipping fixes

Follow-up fixes for the PR 55 review. These change upstream-derived behavior and are deliberate local corrections pending a future upstream sync. The upstream pin stays at `7314f72`.

`multi-phase-plan.md` delegates base preparation and topology ownership to the selected execution playbook. Its shared skeleton no longer tells every stacked child to rebase onto trunk.

`shipping.md` preserves the GitHub watcher's blocker classification, including review gates and unresolved threads. Shipping waits through `WAITING`, handles blockers through Babysit, and confirms the merge after `COMPLETE` before advancing the stack. It no longer maintains a second failure classifier in prose.

`check-plan.mjs` requires checkboxes in every program subsection and in Close the program. It tracks fenced code by delimiter and length so tilde fences and nested Markdown examples stay exempt from prose punctuation checks. CLI regression tests exercise the shipped skeleton, missing checklists, fenced examples, and prose after closing fences.

## 0.9.19 - sync to upstream v0.14.8

Catches the port up with upstream `cursor/plugins/pstack` from `4612556` (v0.14.2) to `7314f72` (v0.14.8). Seven upstream commits; three carry content the port ships. Skill count stays at 52.

**Forge-neutral stack playbooks (`23a56e2`).** Upstream removed Graphite (`gt`) from `shipping`, `babysit`, `autopilot-full`, `autopilot-stack`, and `opening-a-pr`, and lands stacks as base-branch chains through the GitHub CLI, or Origin's CLI when `command -v origin` succeeds. The port takes that rewrite in full. Shipping now prepares and lands one bottom PR at a time, records a stable `git patch-id` per verdict, and treats GitHub `autoMergeRequest` as one PR's state rather than stack readiness. Babysit gains forge-specific stop conditions and a fixed `gh api --method POST ... --input <payload.json>` shape for thread replies. Both autopilots open every PR ready within about 15 minutes with a `decisions.tsv` trail, and Autopilot-full adds a regression lane against trunk to its swarm verdict. Origin is a forge CLI gated on its own presence, not a Cursor IDE primitive, so its branches stay verbatim. The port's own translations stay on top: background subagents in their own worktrees for Cursor cloud agents, `verify` / `run` for `control-ui` / `control-cli`, the watcher path under the installed plugin, and the operator's merge click on every Autopilot-full PR (#27). `gt` remains only in `orchestrate` and the `orch` script, both unchanged upstream; the README dependency note narrows to match.

**Multi-phase plan as a checked skeleton (`bdf7aa3`).** `playbooks/multi-phase-plan.md` replaces the pointer to `references/plan.md`, which is deleted, with a seven-step procedure and a fenced plan skeleton, and the new `scripts/check-plan.mjs` enforces the skeleton's shape. Translations in the playbook: the ten live lanes run on the configured `swarm workers` model instead of `grok-4.6-fast-xhigh`; `control-ui` / `control-cli` become `verify` / `run`; the `/goal` becomes the standing orders plus the todolist; `git show origin/main:pstack/skills/...` re-reads become reads from the installed plugin; a cloud VM per lane becomes a worktree per lane; the agent store is `~/.claude/orchestrate/<slug>/`. `check-plan.mjs` carries the two matching constant edits, the lane sentence and the program markers (`standing orders`, `installed plugin`). The skeleton passes its own checker (`node scripts/check-plan.mjs` over the fenced block, 27 boxes, 0 problems).

**`typescript-best-practices`.** Takes upstream's `paths: ["**/*.ts", "**/*.tsx"]` frontmatter, a Claude Code key that scopes automatic loading to matching files, the `Schemas before guards` row, and the branded-types wording "validate once at the boundary". `references/patterns.md` gains 22 lines upstream and is copied clean.

**Deliberately not ported.** `make-bot-ui` (`799151d`, `6fecddb`) drives a Grok Bot webhook routine through Cursor's `update_state` tool and Tailscale, the same category as Benny. `assets/logo.png` (`efa2a53`, `7314f72`) is the Cursor marketplace logo. `disable-model-invocation: true` on `how`, `why`, `unslop`, and `typescript-best-practices` (`73f8be4`) is rejected by the 0.9.8 invariant, which the README now records. Upstream's Fable 5.1 slug bumps (`23a56e2`) stay out of skill prose; model defaults are stamped from `models.json`. `docs/guide/` edits are out with the guide. The single `cursor-team-kit` commit since the pin (`c5b04a5`) touches none of the seven imported skills, so that pin does not move.

**Sync tooling note.** `tools/sync.mjs` writes the whole upstream tree before the denylist scan, so a run against a pin that adds excluded paths (`automations/`, `docs/`, `.cursor-plugin/`, `assets/`, the upstream `README.md` and `LICENSE`) exits 1 on hits inside those paths and leaves the pin unadvanced. This sync removed them by hand and set the pin directly. An exclusion list in `upstream.json` would let the tool finish on its own; not done here.

## 0.9.18 - plugin author names the port maintainer

`plugin.json` and the marketplace entry listed Lauren Tan as `author`, so the Claude Code plugin UI credited the upstream author for the port. The `author` and `owner` fields now name Michael Denyer with an email and GitHub URL. Lauren Tan's authorship of the original pstack stays in every description, the README, and the vendored license texts.

## 0.9.17 - a self-contained skills-only install

`plugins/pstack/skills/` is a supported installation boundary. The [`skills` CLI](https://github.com/vercel-labs/skills) resolves it as a subtree URL, so a skills-only install needs no clone and no second maintained copy of the tree.

Two dependencies previously escaped that boundary. The `poteto-agent` and `comment-sicko` subagent definitions live in `plugins/pstack/agents/`, which Claude Code loads as a plugin directory and no other runtime installs; `no-comments` and every `poteto-mode` playbook delegate dispatch them by name. The MIT terms covering the vendored upstream prose lived only at the repository root. One `PORTABLE_ASSETS` manifest now stamps both agents, two license texts, and the scoped `NOTICE-skills.md` into `poteto-mode/references/`. The generator removes stale files from those output directories. The copies sit inside a skill directory because the CLI installs skill directories and drops loose files at the tree root.

`codex-tools.md` pointed at `agents/comment-sicko.md`, a path that does not exist in a skills-only install. It now names the vendored copy.

A skill can also name an unreachable path in prose rather than in a Markdown link, which is how `codex-tools.md` came to tell the reader to open `agents/comment-sicko.md`. The link check does not see backticked paths, so `validateProsePaths` normalizes and scans them separately. It rejects direct instructions to consult a plugin-only path or any parent-relative `../` path, including instructions wrapped onto the previous line. Describing a runtime path without directing the reader to open it stays legal.

Two checks keep the boundary honest. `tools/validate-skills.mjs` resolves bare, dotted, and reference-style local Markdown targets and rejects missing files, lexical escapes, and symlink escapes. The placeholder link in `why/references/synthesizer-prompt.md` now uses an explicit example URL so it cannot masquerade as a local file. A `Skills-only install` CI job installs the tree with the `skills` CLI on every pull request, compares every copied file with the source tree, and runs the same validator against the installed artifact.

The `SessionStart` auto-fire hook, the Codex prompt stubs, and Claude Code's native subagent registration remain runtime-specific and outside the boundary by design. The README records what a skills-only install does not carry.

## 0.9.16 - native Agent Skills paths for opencode and Gemini CLI

opencode and Gemini CLI both discover the shared `plugins/pstack/skills/` tree natively. They support the same `~/.agents/skills/` user directory already used by the Codex and Prime installs, so one symlink loop now installs all four Agent Skills runtimes. Neither new runtime gets generated command files. The generator keeps its single Codex-only prompt adapter.

The shared install links all 52 directories. Thirty-one are public workflows and 21 `principle-*` leaves are internal references used by `poteto-mode`. opencode ignores the pstack-specific `user-invocable: false` key and lists the leaves; the README records that tradeoff. The opencode path is verified on a live 1.18.25 session. The Gemini CLI path follows its published Agent Skills discovery contract and has not been run live.

The generator now validates the portable `name` and `description` frontmatter on every shared skill before deriving public Codex prompts and the README command table. `tests/agent-skills.test.mjs` exercises that boundary instead of testing a runtime-specific serializer. Importing `tools/generate.mjs` no longer regenerates the repository as a side effect.

`codex-tools.md` remains a Codex-only adapter. Platform notes no longer send arbitrary non-Claude runtimes through Codex tool names, model slugs, or configuration paths. Gemini CLI, opencode, and Prime Agent get native discovery, but their Claude-specific execution equivalents and delegation-heavy workflows remain runtime-owned and unverified. Model policy is unchanged.

## 0.9.15 - retire Opus 4.8 from the model defaults

`plugins/pstack/models.json` no longer names `claude-opus-4-8` as a default. Every single-model role that used it (`feature, refactoring`, `judgment and prose`, `how explorer`, `how explainer`, `why investigators`, `why synthesizer`, `reflect tooling`, `reflect judgment, divergent, synthesizer`, `swarm workers`, and the single-role default) now runs `claude-opus-5`. The three roles that carry the hardest code changes (`bug-fix`, `perf-issue`, `hillclimb`) move to `claude-fable-5`, matching the existing `strongest judgment` row. `claude-haiku-4-5` leaves the four panels (`how critics`, `arena runners`, `architect runners`, `interrogate reviewers`), so each runs the three-model panel `claude-opus-5`, `claude-fable-5`, `claude-sonnet-5`; the `models.json` key is now `panel`, not `panelQuad`. The generator restamped the `## Models` sections, the interrogate reviewer table, and the interrogate menu row; the README substitution table rows for the Cursor `claude-opus-4-X-thinking-xhigh` variant and the panel quad now state the current defaults. Opus 4.8 stays in the available-model list for `/setup-pstack` overrides.

## 0.9.14 - single-source the duplicated facts behind a generator

Four PRs (#36, #37, #40, #39) moved every convention-held duplication behind `tools/generate.mjs`, which stamps each fact from one source and fails CI on any diff after regeneration.

- **Version**: the root `VERSION` file stamps the three manifests. The generator refuses to run without a matching `CHANGES.md` heading, so a bump without release notes (or notes without a bump) fails CI. The invariant script's parity check retired.
- **Codex prompt stubs and the README command table**: generated from each public skill's new `menu-description:` frontmatter one-liner. 7 of 31 stub descriptions had already drifted from their README rows; both now render the same string. Orphan stubs are removed; a skill missing a `menu-description` or a `README_COMMAND_ORDER` entry fails by name. The invariant script's one-way orphan check retired.
- **Model policy**: `plugins/pstack/models.json` holds the role vocabulary, per-role defaults, the panel quad, and the Codex equivalents. The generator stamps each model-consuming skill's `## Models` section, setup-pstack's override sheet, interrogate's reviewer table, and codex-tools' Model names section, and fails with file and line on any `claude-*` slug in skill prose outside a stamped region. Skill prose now names roles, not slugs. The override sheet gains a `strongest judgment` row (`claude-fable-5`), previously an unnamed fact in poteto-mode prose. The invariant script's sampled quad check retired.
- **Upstream sync**: `tools/sync.mjs` syncs a component to a new upstream SHA using pins in `tools/upstream.json` and the substitution table plus Cursor-ism denylist in `tools/substitutions.json`, reporting clean updates, new files, and port-edited files needing manual merge. Five fixture tests run in CI. `README-UPSTREAM.md` deleted; NOTICE.md and the pins answer "which upstream, which SHA".

No skill workflow changes; the skill-body edits replace inline model slugs with role references resolved one section down in the same file. This bump exists to ship those prose changes to installed copies.

## 0.9.13 - drop the Claude Code command trampolines

Claude Code renders a plugin's commands and its user-invocable skills in the same slash menu, so every one of the 31 trampolines showed `/pstack:<name>` twice (#22, reported by @razvangirgiz). The trampolines existed for Codex, which has no skill picker of its own; on Claude Code they only shadowed the skill, which is what 0.9.7 and 0.9.8 spent two releases working around.

`plugins/pstack/commands/` moves to `plugins/pstack/.codex-plugin/prompts/`, next to the Codex manifest that is the only thing reading it. Claude Code now ships no commands at all, and `/pstack:<name>` resolves straight to the skill. Verified on CLI 2.1.245: a plugin with only `skills/foo/SKILL.md` serves the user-typed `/testplug:foo` and runs the skill.

The 0.9.7 collision machinery retires with the collision. `tests/skill-collision-repro.sh` drops the three trampoline-precedence legs and the command-flag invariant, and gains two static checks: `plugins/pstack/commands/` must not exist (an upstream sync reintroducing it fails here rather than silently restoring the duplicates), and every Codex prompt must have a matching skill. The 0.9.8 flag invariant widens from command-paired skills to every skill, since none may carry `disable-model-invocation`. The remaining behavioral leg proves the assumption this all rests on: a command-less plugin still serves `/plugin:name`.

## 0.9.12 - pin the thermo-nuclear report format

The 0.9.11 swarm routing flattened thermo-nuclear reviews into one consolidated report, dropping the summary-plus-per-subsystem-file layout earlier reviews produced. `thermo-nuclear-code-quality-review` now carries a Report Format section that pins the layered deliverable (a ~200-line narrative summary plus one detail file per subsystem reviewer) and overrides swarm's aggregation rules for this review (#28).

## 0.9.11 - sync to upstream v0.14.2

Catches the port up with upstream `cursor/plugins/pstack` from `3fe2823` (v0.11.3) to `4612556` (v0.14.2). Skills 48 → 52, commands 27 → 31, subagents 1 → 2, plus a vendored `scripts/` tree under `poteto-mode/`.

**New skills.**

- `swarm` (upstream `b79f8ca`, `91dd7b7`): fan out N parallel workers over slices or races, drain them, return one report. Upstream spawns Cursor cloud agents; Claude Code has no remote worker environment, so the port spawns local background subagents and takes isolation from a worktree or a per-worker output directory. The worker default follows the port's single-role default (`claude-opus-4-8`) and reads `swarm workers` from `~/.claude/pstack-models.md`.
- `no-comments` plus the `comment-sicko` subagent (#185): a comment-stripping review pass. `Task` → `Agent`, and upstream's agent name `Comment Sicko` becomes `comment-sicko` because a `subagent_type` with a space is not addressable.
- `technical-writing` (#185): the layered Diátaxis / Google developer style / STE / Global English standard. No Cursor primitives, copied as-is.
- `bro` (#187): restate the last message in plain language. Copied as-is.

Per the 0.9.8 invariant, all four drop upstream's skill-side `disable-model-invocation: true` and get command trampolines that carry it instead.

**New playbooks** (#185, #187), under `poteto-mode/playbooks/`: `babysit` (drive a PR or stack to merge-ready), `shipping` (verify each PR independently, then land the contiguous verified run), `orchestrate` (a standing multi-day program under one coordinator), `autopilot-full` and `autopilot-stack` (one owner per PR, swarm-verified), and `worktree-cleanup` (safety-gated disk reclamation). They share the new `references/bugbot-triage.md` rubric, which the poteto-mode review-bot trigger now points at.

Substitutions in the six: Cursor cloud agents become local background subagents isolated by worktree; `control-cli` / `control-ui` become the `run` / `verify` built-ins; `Task` becomes `Agent`; `AskQuestion` becomes `AskUserQuestion`; the Cursor agent store becomes `~/.claude/orchestrate/<slug>/`, which outlives the session the way a multi-day program's store has to; a Cursor restart becomes a session restart; the Cursor dashboard becomes the background task list. Cursor's `/goal` has no Claude Code equivalent, so the autopilots keep the program objective in the standing orders and the todolist, and their audit tick re-reads the playbook from the installed plugin instead of `git show origin/main:pstack/...`. Graphite (`gt`) is not Cursor-specific and stays.

**Babysit, skill versus playbook.** Upstream v0.14.0 stopped routing PR-status requests to Cursor's built-in babysit and gave poteto-mode its own playbook. The port's bundled `babysit` skill (the 0.9.2 analog of that built-in) stays as the standalone `/babysit` entry point; inside poteto-mode the playbook supersedes it, and both files say so.

**Vendored scripts.** `poteto-mode/scripts/` carries upstream's `watch-pr` (the PR watcher the Babysit and Shipping playbooks poll), `orch` (the orchestrate store CLI), `worktree-audit.sh`, and the bun bootstrap. Three edits: `worktree-audit.sh` reads `~/.claude/projects/` — scanning the whole projects tree, since a session run inside a worktree gets its own encoded directory — instead of `~/.cursor/projects/<slug>/agent-transcripts`; it warns when `jq` or `rg` is missing, because their absence silently blanks the PR and LAST_CHAT columns and downgrades an in-use worktree to `safe` in the one playbook that deletes user state; and the private workspace package is renamed `@pstack-claude/poteto-mode-tools` in `package.json` and `bun.lock`. `bun` joins `gh` as a documented system dependency, `gt` only for the stack playbooks and `jq`/`rg` only for the worktree audit. `node_modules/` under the scripts dir is gitignored.

**Content refinements over the port's existing translation.** `architect` gains design-it-twice, the `design-red-flags.md` screen, and the interface-depth comparison (#175), with the matching rationale-template and runner-prompt edits. Nine `principle-*` leaves, `unslop`, `typescript-best-practices` (plus 69 new lines of `references/patterns.md`), and `lead-judgment.md` take upstream's HEAD bodies verbatim; their bodies were byte-identical to upstream `3fe2823` beforehand, so the port keeps only its own frontmatter. `interrogate` moves its reviewer defaults into a labelled A/B/C/D table (#167). `create-verification-skill` points at the new `feature-map-example/` and names the four required H2s (#178). `automate-me` learns that mode skills can live in a personal category directory (#187). `opening-a-pr` takes upstream's title, description, readiness, and babysit rewrite (#185, #238), and `autonomous-run` takes mid-run-discovery ownership (#170).

**Model configuration.** Upstream's slug bumps (#165, #166, #169, #210: fable / sol / grok / Opus 5) are not ported — the port keeps its own Claude quad (`claude-opus-5`, `claude-fable-5`, `claude-opus-4-6`, `claude-sonnet-5`) and its `claude-opus-4-8` single-role default. What is ported is the structure: the `inherit-parent` / `auto` aliases (#163), which on Claude Code mean omitting `model` on the `Agent` call so the role runs on the parent session's model, and the config-source-first phrasing (#167) in `arena`, `interrogate`, and `swarm`. `setup-pstack` gains the aliases, the `swarm workers` row, and the alias-aware validation rules.

**Deliberately not ported.** `docs/guide/` (the ten-chapter tutorial and its six screenshots, 2.3 MB) teaches pstack through Cursor's UI, sticky mode, and cloud agents, and ships no skill content; README links it upstream. `is_background: true` on `poteto-agent` is Cursor agent frontmatter with no Claude Code key. Sticky mode and Benny remain out, unchanged from the earlier reviews.

**Test fix.** The quad invariant in `tests/skill-collision-repro.sh` had been searching the panel skills for `claude-sonnet-4-6`, a slug the 0.9.10 panel swap removed, so the check failed on `main` for every skill. It now derives the anchor slug from the canonical `arena runners` row and reads `interrogate`'s quad from its new reviewer table.

**Verified.** 52 skills / 31 commands / 2 subagents; three manifests parse at 0.9.11. Static invariants pass, including the repaired quad check. The vendored scripts pass `bun install --frozen-lockfile`, `bun test orch watch-pr` (52 tests), and `bun run typecheck` from their ported location. Not yet live-verified in a Claude Code or Codex session.

## 0.9.10 - sync to upstream v0.11.3

Catches the port up with upstream `cursor/plugins/pstack` from `0452e08` (v0.10.0) to `3fe2823` (v0.11.3). Skill count 44 → 48, commands 24 → 27.

**New skills.**

- `teach` (#153): composes the `how` and `why` skills into one plain explanation. Command-paired public skill; platform note for the parallel dispatch and image-gen tool.
- `principle-model-the-domain` (#147): encode the domain in a structure instead of scattered conditionals. Verbatim upstream prose, `user-invocable: false` per the 0.9.9 principle convention, woven into `poteto-mode`'s data-shape trigger and Architecture index, and into the `feature` and `refactoring` playbooks.
- `create-verification-skill` and `maintain-verification-skill` (#150, #151): generate and maintain a persistent, repo-tailored project verification skill plus feature map. A different layer from Claude's built-in `run`/`verify` per-session drivers, which they complement. Translation: `.cursor/skills/` → `.claude/skills/`, drop `disable-model-invocation` (command-paired), add command trampolines and platform notes.

**Content refinements (#155, #156), applied over the port's existing Cursor→Claude translation.** The perf playbook's eight strategy families; `interrogate` "four-model" → "multi-model"; the `hillclimb` ground-the-workload-first rewrite; rationale one-liners across five playbooks; `typescript-best-practices` real-tests and structured-telemetry rows; the `why` databricks source `SHOW TABLES` note.

**Model strategy (#143, #156).** `poteto-mode` now tiers code delegates by difficulty — hardest changes to the strongest judgment model (`claude-fable-5`) or the strongest instruction follower, trivial edits to a fast code model, everything else `claude-opus-4-8`. `setup-pstack` gains the configurable `arena cross-judge pool` row. The upstream `grok`/`gpt` slugs stay substituted with `claude-*`.

**Deliberately not ported.** Sticky mode (#144) is Cursor-only frontmatter (`mode`/`icon`/`color`/`reminder`) with no Claude Code equivalent; the port's 0.9.5 SessionStart hook already auto-fires `poteto-mode` with the same non-trivial/trivial/opt-out logic. Benny (#137) remains out, per the earlier review.

## 0.9.9 - principle leaves hide from the slash menu

0.9.8 kept `disable-model-invocation: true` on the 20 `principle-*` leaves, on the reasoning that they have no command and are read by path from `poteto-mode`. But that flag only blocks *model* invocation. It does not hide a skill from the user `/` menu, so all 20 surfaced as bare `/principle-*` slash commands in every session (confirmed across projects on the desktop app). They are internal references; users should never invoke them.

Fix: swap the flag for `user-invocable: false` on all 20 leaves. Per the [Claude Code skills docs](https://code.claude.com/docs/en/skills.md), `user-invocable: false` hides a skill from the `/` menu and controls menu visibility only, not Skill-tool or file access — so `poteto-mode` reading each leaf by path (`../principle-<name>/SKILL.md`, the mechanism the leaves have always used) is untouched. The two flags are mutually exclusive: setting both leaves a skill neither user- nor model-invocable, so this is a swap, not an addition. The visible consequence is that the leaves become model-auto-invocable on description match — the same standing the 12 command-paired skills took in 0.9.8, and immaterial to the by-path reference the leaves actually rely on. The invariant is now: every command carries `disable-model-invocation: true`, no command-paired skill carries it, and every `principle-*` leaf carries `user-invocable: false`.

## 0.9.8 - command-paired skills drop `disable-model-invocation`

The 0.9.7 fix put `disable-model-invocation: true` on all 24 command trampolines so the Skill tool resolves a colliding name to the skill. But 12 of those skills carried the same flag in their own frontmatter (present since the initial port), and the flag on a **skill** makes the Skill tool refuse the invocation outright. Net effect: the 0.9.5 SessionStart mandate ("invoke `pstack:poteto-mode` with the Skill tool") was refused every session, five of the six direct-entry skills it lists (`poteto-mode`, `tdd`, `architect`, `arena`, `interrogate`; only `how` and `why` were unflagged) were model-unreachable, and every user-typed `/pstack:<name>` for a flagged skill expanded to a trampoline body the model then couldn't follow. 0.9.7 didn't cause the skill-side flags, but it surfaced them: before it, the same calls died in the trampoline loop instead.

Fix: remove the flag from the 12 command-paired skills that carried it (`architect`, `arena`, `automate-me`, `blast-radius`, `figure-it-out`, `interrogate`, `poteto-mode`, `recall`, `reflect`, `show-me-your-work`, `tdd`, `thermo-nuclear-code-quality-review`). The resulting invariant is symmetric: every command carries the flag, no command-paired skill does. The `principle-*` leaves keep it — they have no commands and are deliberately read by path from `poteto-mode`. Model auto-invocation on description match is now possible for the 12; that is the 0.9.5 design intent, and the same standing the other 12 always-unflagged skills (`how`, `why`, `babysit`, `deslop`, …) already had.

`tests/skill-collision-repro.sh` gains the mirrored static invariant (no skill with a same-named command may carry the flag) and a fourth behavioral leg preserving the repro: with the flag on the skill, the Skill tool refuses the invocation even though the command no longer shadows it.

## 0.9.7 - command trampolines no longer shadow their skills

Every user-facing skill ships with a same-named `commands/<name>.md` trampoline whose body is "Invoke the `<name>` skill and follow it." On Claude Code, the Skill tool resolves a colliding name to the **command**, not the skill — so a model-initiated invoke of `pstack:<name>` got the trampoline back, which told it to invoke the skill, which resolved to the trampoline again. Mutual recursion; the real `SKILL.md` never loaded. This hit every model-side entry path, including the 0.9.5 SessionStart mandate (whose whole job is telling the model to invoke `pstack:poteto-mode`), and it made each name appear twice in the model's skill list. Observed in desktop-app sessions (inline `--plugin-dir` loading, same path as the 0.9.3 entry); reproduced on CLI 2.1.195 with a minimal two-artifact plugin.

Fix: all 24 command files now carry `disable-model-invocation: true` — the flag the `principle-*` leaf skills already use. Verified on 2.1.195 with the same minimal plugin: the Skill tool then resolves the colliding name to the skill (its `SKILL.md` is what gets injected), while a user-typed `/plugin:<name>` still runs the command trampoline, whose "invoke the skill" body now lands on the skill instead of looping. Command bodies are unchanged, so the Codex prompts path (which reads `description` frontmatter and the filename, and ignores keys it doesn't know — the established `name`-key precedent) is untouched. Whether a full Codex plugin install still surfaces the stubs in its picker with the flag present is unverified; if it hides them, the skills themselves remain the primary Codex surface and are invocable by name. Incidental finding from the same repro, recorded for future use: `${CLAUDE_PLUGIN_ROOT}` **is** substituted inside command markdown bodies on 2.1.195, not just in hooks and MCP configs.

The repro is preserved as `tests/skill-collision-repro.sh` (manual; needs the `claude` CLI, makes three haiku calls). It checks the static invariant (every command carries the flag) and the three behavioral legs: command wins the collision without the flag, skill wins with it, user-typed `/command` still runs. The first leg is a precedence detector — if it ever fails, upstream changed the undocumented resolution order and the flag should be re-evaluated, not the fix declared broken.

## 0.9.6 - hook hardening and duplication trims (thermo-nuclear review)

A strict maintainability review of the 0.9.3–0.9.5 range drove these:

- `hooks/session-start` collapsed from 43 lines to 3: SessionStart hook stdout reaches context directly (per the hooks docs; verified end-to-end on 2.1.197), so the JSON envelope, the `escape_for_json` pass, and the Cursor/Copilot platform branches — dead code here, since `hooks.json` is the only registration — are gone. This also removes a verified failure-path bug: the old `cat ... 2>&1 || echo` fallback was additive, silently injecting raw `cat` stderr plus the fallback string into session context when the context file was unreadable; now a missing file fails the hook cleanly and injects nothing. The script is no longer adapted from superpowers (NOTICE updated; `run-hook.cmd` remains near-verbatim and attributed).
- Panel-quad enumeration trimmed from the `poteto-mode` meta-files (`SKILL.md`, `references/plan.md`, `references/codex-tools.md`) — the slugs now live only in the four panel skills and the `setup-pstack` sheet, with a grep-identical rule added to Maintenance. This drift class already bit once (0.9.4 fixed a three-reviewers-vs-"four different models" mismatch).
- README's desktop-app `dependency-unsatisfied` narrative deduplicated to a two-sentence summary linking the CHANGES 0.9.3 entry.

## Upstream review through `0452e08` (v0.10.0), 2026-07-01

One upstream pstack commit landed after the `e46364b` sync: `0452e08` adds the dormant `automations/benny/` pack (Slack issue triage plus reproduce-and-fix, built on Cursor's event-triggered automations) and bumps upstream to 0.10.0. Deliberately not ported — rationale and revisit criteria in README → What's deliberately not ported. `cursor-team-kit` has no commits since the sync point (its latest, `679fdaf`, 2026-05-28, predates `e46364b`). The port's skill tree was current with upstream HEAD as of this note; the later 0.9.10 sync carries it forward to v0.11.3 (see above).

## 0.9.5 - poteto-mode auto-fires via SessionStart hook

`plugins/pstack/hooks/` is new. `hooks.json` registers a `SessionStart` hook (matcher `startup|clear|compact`) that injects `hooks/session-start-context.md` (~0.3k tokens) as additional context — the same mechanism superpowers uses to auto-load its skill-use mandate. The injected block routes any non-trivial engineering task into `pstack:poteto-mode` before the first response, lists the direct-entry skills, tells dispatched subagents to ignore it, and defers to explicit user instructions. The full poteto-mode skill still loads only on invoke. `run-hook.cmd` (cross-platform polyglot) and the JSON-emission pattern in `session-start` are adapted from superpowers (MIT; see NOTICE.md and LICENSE-superpowers). Codex is unaffected — it has no plugin hook runtime; invoke poteto-mode by name there.

## 0.9.4 - Sonnet 5 joins the default panels

The multi-model panels (`arena` runners, `architect` runners, `interrogate` reviewers, `how` critics) grow from a triple to a quad: `claude-opus-4-8`, `claude-sonnet-5`, `claude-opus-4-6`, `claude-sonnet-4-6` — both generations in each of two tiers. This also restores upstream's four-way `interrogate` split; the port had been running three reviewers under a "four different models" description. `setup-pstack` adds Sonnet 5 (`claude-sonnet-5`) to the available-family enumeration and to the four panel rows of its default sheet. Single-model delegation defaults stay `claude-opus-4-8`. Touched: `arena`, `architect`, `interrogate`, `how`, `setup-pstack`, `poteto-mode` (`SKILL.md`, `references/plan.md`, `references/codex-tools.md`), and the README substitution-table panel row. The historical Cursor→Claude mapping rows (`composer-2.5-fast`, `gpt-5.x`) are unchanged — they record what the 0.9.2 sync substituted, not current defaults.

## 0.9.3 - dependency declaration removed

`plugin.json` no longer declares `dependencies: [{ "name": "plugin-dev", "marketplace": "claude-plugins-official" }]`, and `marketplace.json` drops the matching `allowCrossMarketplaceDependenciesOn`. The Claude Code desktop app passes every enabled plugin to the CLI as a session-only `--plugin-dir`, which strips marketplace identity (`pstack@inline`); a cross-marketplace dependency can never resolve in that mode, and the loader disables the entire plugin with `dependency-unsatisfied`. Result: pstack loaded in the CLI and the VS Code extension but silently vanished from desktop-app sessions. `optional: true` on a dependency entry passes `claude plugin validate` but is not honored by the loader (tested on 2.1.197). `plugin-dev` is now a documented manual install (README → Dependencies); skill bodies still route skill-authoring to `plugin-dev:skill-development` when it is present.

## 0.9.2 - sync against upstream `e46364b`

Upstream pstack jumped from `0.1.0` → `0.9.2` between syncs. 30+ commits, including 11 new files.

**New pstack-native skills/playbooks pulled in (Cursor refs in them re-substituted on the way in):**

- `skills/blast-radius/` — find what a change could break beyond the diff.
- `skills/recall/` — reconstruct recent working context. Cursor transcript path (`~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl`) rewritten to Claude Code path (`~/.claude/projects/<encoded-cwd>/<uuid>.jsonl`).
- `skills/setup-pstack/` — model-per-role configuration. Substantially rewritten: original wrote `~/.cursor/rules/pstack-models.mdc` (Cursor's `.mdc` always-applied-rule feature, no Claude Code analog). Replacement writes `~/.claude/pstack-models.md` and instructs the user to add an `@~/.claude/pstack-models.md` include to `~/.claude/CLAUDE.md` so the override sheet loads each session.
- `skills/principle-build-the-lever/`, `skills/principle-sequence-verifiable-units/` — new principles.
- `skills/poteto-mode/playbooks/{hillclimb,pause-safely,refactoring,session-pickup,trace-forensics}.md` — new playbooks.
- `skills/interrogate/references/code-quality-review.md` — new interrogate reference.

**Re-applied substitutions across changed + new content:**

- Bulk pass through 28 files via Python regex covering every Cursor-to-Claude substitution rule of the time. The current rules are in `tools/substitutions.json`.
- Targeted fixes for variants the bulk pass missed:
  - `recall/SKILL.md` line 15 — Cursor transcript path rewrite.
  - `why/SKILL.md` line 100 — MCP discovery wording variant.
  - `poteto-mode/SKILL.md` lines 22–25 — `cursor-team-kit` qualifiers removed; Bugbot triage refs to `babysit`.
  - `reflect/SKILL.md` lines 37, 45, 49 — readonly/agent-mode language; `Task` → `Agent`.
  - `poteto-mode/playbooks/session-pickup.md` line 7 — `agent-transcripts/` path.
  - `poteto-agent.md` description — `generalPurpose` → `general-purpose`.
- Bumped Opus references from `claude-opus-4-7` to `claude-opus-4-8` (current Claude family head).
- Multi-model panels (`arena`, `architect`, `interrogate`, `how` critics, and the `setup-pstack` defaults) had a duplicate `claude-sonnet-4-6` in the third slot. Replaced one with `claude-opus-4-6` so the panel runs three distinct models (`claude-opus-4-8`, `claude-opus-4-6`, `claude-sonnet-4-6`) instead of two — cross-generation diversity inside the opus tier where cross-vendor diversity isn't available.
- All single-subagent delegation defaults bumped from `claude-sonnet-4-6` to `claude-opus-4-8`: `bug-fix`, `feature`, `perf-issue`, `refactoring`, `hillclimb` (the five poteto-mode code-writing playbooks); `how-explorer`, `why-investigators`, `reflect-tooling` (the three multi-subagent dispatches that run the same model in parallel rather than a diverse panel). Setup-pstack override sheet updated to match. Meta-defaults in `poteto-mode/SKILL.md` and `plan.md` rephrased: "default `claude-opus-4-8` for code-writing delegations" replaces the old "claude-sonnet-4-6 for code" wording. Sonnet now appears only in the diverse 3-model panels.

**Command stubs added:** `commands/blast-radius.md`, `commands/recall.md`, `commands/setup-pstack.md`.

**Manifest changes:**

- `plugins/pstack/.claude-plugin/plugin.json` — version `0.1.0` → `0.9.2`; added `displayName: "pstack (Claude Code port)"`.
- `.claude-plugin/marketplace.json` — plugin entry version bumped to `0.9.2`.

**Team-kit imports:** unchanged. The upstream diff showed only `verify-this` (which we didn't import) changed in `cursor-team-kit/skills/`.

**`babysit` skill:** unchanged. Locally authored; not affected by upstream sync.
