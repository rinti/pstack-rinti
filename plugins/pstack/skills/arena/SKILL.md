---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
---

# Arena

On Codex, read the [platform mapping](../poteto-mode/references/codex-tools.md), including its per-skill notes, before following this skill.

On GitHub Copilot, read the [platform mapping](../poteto-mode/references/copilot-tools.md), including its per-skill notes, before following this skill.

On Muse, read the [platform mapping](../poteto-mode/references/muse-tools.md), including its per-skill notes, before following this skill.

On Antigravity, read the [platform mapping](../poteto-mode/references/agy-tools.md), including its per-skill notes, before following this skill.

On DeepSeek Harness, read the [platform mapping](../poteto-mode/references/dsh-tools.md), including its per-skill notes, before following this skill. If the relative link is missing, find `poteto-mode` in the skill catalog and open `references/dsh-tools.md` from its directory.

Open a todolist with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Pick the runners from the `arena runners` line in `pstack-models.md`, or from [Models](#models) when the sheet has no such line. An `auto` or `inherit-parent` entry is the parent model, so omit `model` and spawn `general-purpose`. On Claude Code, a `codex:<model>` entry runs through the Codex CLI per [Codex seats](#codex-seats), and an `agy:<model>` entry runs through the Antigravity CLI per [Antigravity seats](#antigravity-seats). If the `Agent` tool rejects a slug, use the nearest valid slug of the same family or drop the seat, keep at least two runners, and say so. Families go by model name, such as Opus, Fable, or Sonnet. Spawn more for multiple design directions, and repeat one model when the work is generation-bound, not judgment-sensitive. Pick each subagent's reasoning level per the Subagents section of the **poteto-mode** skill.
4. Give each candidate its own output location (a git worktree where possible, otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Spawn all N subagents in one message with `run_in_background: true`, each with the task, the path to the shared grounding, its own output path, and instructions to produce the artifact and a short rationale naming the alternatives it considered and what it rejected.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After all Phase B candidates complete, spawn one readonly judge from the `arena cross-judge pool` line in `pstack-models.md`, or from [Models](#models) when the sheet has no such line. The judge is never from the parent's family, as Phase A step 3 defines families, so use the first entry from another family. An `auto` or `inherit-parent` entry is the parent model. If you do not know the parent's model, use the first real slug and say that the family check did not run. If the `Agent` tool rejects a slug, use the nearest valid slug of the same family, then the next such entry, or skip the judge, and say so. While you read in Phase D, the judge scores each candidate, by path label, on each rubric criterion and recommends a base.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.

## Codex seats

On Claude Code, an entry of the form `codex:<model>` in the `arena runners` line or the `arena cross-judge pool` line runs that seat through the Codex CLI instead of the `Agent` tool, as in `arena runners: opus, fable, codex:gpt-6.1-sol, codex:gpt-6-astra`. Write the seat's prompt to `<seat>.prompt.md` beside its output location, then launch it with the Bash tool and `run_in_background: true`, in the same message as the `Agent` calls:

```sh
codex exec -m <model> -C <output-location> -s workspace-write --skip-git-repo-check -o <seat>.last.md - < <seat>.prompt.md
```

The exit notification marks the seat done, and `<seat>.last.md` holds its rationale or, for a judge, its verdict. A cross-judge seat, or any seat that only reads, uses `-s read-only` instead. An `@<level>` suffix adds `-c model_reasoning_effort=<level>`. If `codex` is not on `PATH`, run the seat on the first `arena runners` default in [Models](#models) and say so. A nonzero exit is a dropout.

## Antigravity seats

On Claude Code, an entry of the form `agy:<model>` in the same lines runs that seat through the Antigravity CLI, as in `arena runners: opus, fable, codex:gpt-6.3-astra, agy:neon`. `<model>` is the name after "Gemini" in the `agy models` list, such as `neon`, or a model ID from that list with or without its effort suffix. Write the seat's prompt to `<seat>.prompt.md` as for a Codex seat, then launch this skill's `scripts/agy-seat.sh` with the Bash tool and `run_in_background: true`, in the same message as the other seats:

```sh
<this skill's folder>/scripts/agy-seat.sh <model> <output-location> <seat>.prompt.md > <seat>.last.md
```

A cross-judge seat, or any seat that only reads, adds `-r` before the model, which denies file writes and shell commands. An `@<level>` suffix adds `-e <level>`. The exit notification, `<seat>.last.md`, and a nonzero exit mean what they do for a Codex seat, and a seat without `agy` on `PATH` falls back the same way. Unlike a Codex seat, a runner's shell commands are not sandboxed, so name its output location in the prompt and tell it to write nowhere else.

## Models

Role defaults, stamped from `plugins/pstack/models.json` (edit there, rerun `tools/generate.mjs`). A matching role line in the `pstack-models.md` override sheet overrides each at runtime; `/setup-pstack` writes it and lists its path per runtime.

- arena runners: `opus`, `fable`, `sonnet`, `haiku`
- arena cross-judge pool: `opus`, `fable`, `sonnet`, `haiku`

## Reasoning effort

A role value in the override sheet may name a reasoning effort after its model, as in `opus @xhigh`. Levels on Claude Code: `low`, `medium`, `high`, `xhigh`, `max`. Which ones apply depends on the model. A value without `@` takes the sheet's `default effort` line, a level or `session`, and `session` when the sheet has no such line. On Claude Code, `session` sets no effort. On other runtimes, follow the platform mapping for `session`. Strip the suffix before reading the model: `inherit-parent` or `auto` still omits `model` at every level, and a model name is passed as `model`. Pass the level as the dispatch's effort field and keep the `subagent_type` you would otherwise use. That is `effort` on the Claude Code `Agent` call and `reasoning_effort` on Codex's `spawn_agent`. On Codex, pass `model` and `reasoning_effort` only as the platform mapping's schema check allows. On Muse it is `effort` on a Workflow child; a `subagent_spawn` dispatch keeps the session's effort.
