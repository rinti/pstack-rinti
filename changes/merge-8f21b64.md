Nothing changes for users in this release. Skill text, hooks, and installers are the same as in 0.1.82.

For contributors: the `SkillEvaluator (advisory)` job on a pull request now reports more of what its scan did not read. It names new dependency folders that the scan skips, such as `node_modules`, and links that the scanner did not follow to the end. It also reports when more incomplete places are left out of the scanner's report than before. Each message quotes the scanner's path, line, and reason, and says that the path is relative to its skill or the plugin. The job still never fails a pull request. [CONTRIBUTING.md](../CONTRIBUTING.md) now says that SkillEvaluator leaves a skill's `evals`, `results`, and `versions` folders out of the security scan without a note, so read any file you add there yourself.

This release merges pstack-claude through `8f21b64`, four commits after his release 1.0.4. He has not released them yet, and 0.1.82 merged the first three.

- `8f21b64` Name more of what the SkillEvaluator scan did not read (#811), taken whole.

The merge had no conflicts. His commit does not touch `tools/substitutions.json`, `tools/forks.json`, or `tools/upstream.json`, and his pin is still `b87eb86`, older than this fork's, so this fork's pin stood.

The upstream pin stays at `6806285` (v0.15.51), the newest upstream commit. Measured with `bun tools/sync.mjs pstack 6806285 --dry-run`: 540 files unchanged, 65 forked and untouched, 38 excluded, 191 port-only, and nothing updated, merged, or conflicted. This run added no substitution rule and changed no `tools/forks.json` entry. This fork's own forks are untouched.
