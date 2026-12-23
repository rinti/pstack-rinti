// The arena's agy-seat.sh, run for real against a stand-in `agy` that lists
// models as agy 1.5.25 does and records how it was called.
import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../plugins/pstack/skills/arena/scripts/agy-seat.sh", import.meta.url));
const root = realpathSync(mkdtempSync(join(tmpdir(), "pstack-agy-seat-")));
afterAll(() => rmSync(root, { recursive: true, force: true }));

const bin = join(root, "bin");
const seat = join(root, "seat");
const prompt = join(root, "seat.prompt.md");
const record = join(root, "call.json");
const MODELS = [
  "gemini-4-neon-high\tGemini Neon (High)",
  "gemini-4-neon-low\tGemini Neon (Low)",
  "gemini-4-carbon-high\tGemini Carbon (High)",
  "gemini-pro-orchestrator-neon\tOrchestrator (Neon)",
  "claude-opus-5-5-high\tClaude Opus 5.5 (High)",
];
mkdirSync(bin);
mkdirSync(seat);
writeFileSync(
  join(bin, "agy"),
  `#!${process.execPath}
const args = process.argv.slice(2);
if (args[0] === "models") {
  console.log("Fetching available models...\\n" + process.env.FAKE_MODELS);
} else {
  require("node:fs").writeFileSync(${JSON.stringify(record)}, JSON.stringify({ args, cwd: process.cwd() }));
  process.stdout.write(process.env.FAKE_REPLY);
  process.exit(Number(process.env.FAKE_EXIT));
}
`,
  { mode: 0o755 },
);
writeFileSync(prompt, 'Judge "a" and $b.\nSecond line.\n');
beforeEach(() => rmSync(record, { force: true }));

function run(args, { models = MODELS, reply = "the verdict\n", exit = 0 } = {}) {
  const env = { PATH: `${bin}:/usr/bin:/bin`, HOME: root, FAKE_MODELS: models.join("\n"), FAKE_REPLY: reply, FAKE_EXIT: String(exit) };
  const r = spawnSync("sh", [script, ...args], { env, encoding: "utf8" });
  const call = existsSync(record) ? JSON.parse(readFileSync(record, "utf8")) : undefined;
  const flag = (name) => (call?.args.includes(name) ? call.args[call.args.indexOf(name) + 1] : undefined);
  return { status: r.status, out: r.stdout, err: r.stderr, call, flag };
}

describe("agy-seat.sh", () => {
  test("prints the reply to the prompt file's text", () => {
    const r = run(["neon", seat, prompt]);
    expect({ status: r.status, out: r.out }).toEqual({ status: 0, out: "the verdict\n" });
    expect(r.flag("--print")).toBe('Judge "a" and $b.\nSecond line.');
  });

  test.each([
    ["neon", "gemini-4-neon"],
    ["Carbon", "gemini-4-carbon"],
    ["gemini-4-neon", "gemini-4-neon"],
    ["gemini-4-neon-low", "gemini-4-neon-low"],
    ["gemini-pro-orchestrator-neon", "gemini-pro-orchestrator-neon"],
    ["claude-opus-5-5", "claude-opus-5-5"],
  ])("runs %s as %s", (name, id) => expect(run([name, seat, prompt]).flag("--model")).toBe(id));

  test("fails on a model agy does not list, without starting a seat", () => {
    const r = run(["xenon", seat, prompt]);
    expect(r.status).toBe(1);
    expect(r.err).toContain("no model 'xenon'");
    expect(r.call).toBeUndefined();
  });

  test("fails on a short name two models share, and names both", () => {
    const r = run(["neon", seat, prompt], { models: [...MODELS, "gemini-5-neon-high\tGemini Neon (High)"] });
    expect(r.status).toBe(1);
    expect(r.err).toContain("gemini-4-neon gemini-5-neon");
    expect(r.call).toBeUndefined();
  });

  test("passes an effort only when one is given", () => {
    expect(run(["-e", "xhigh", "neon", seat, prompt]).flag("--effort")).toBe("xhigh");
    expect(run(["neon", seat, prompt]).call.args).not.toContain("--effort");
  });

  test("lets a runner use the shell, and denies a read-only seat writes and the shell", () => {
    const permissions = (args) => JSON.parse(run(args).flag("--settings")).permissions;
    const runner = permissions(["neon", seat, prompt]);
    expect(runner.allow).toContain("command(*)");
    expect(runner.deny ?? []).toEqual([]);
    const judge = permissions(["-r", "neon", seat, prompt]);
    expect(judge.allow ?? []).not.toContain("command(*)");
    expect(judge.deny.sort()).toEqual(["command(*)", "write_file(*)"]);
  });

  test("starts the seat in the real path of a symlinked folder", () => {
    const link = join(root, "link");
    symlinkSync(seat, link);
    // The runtime's own cwd is always resolved, so read the PWD the shell exports.
    const r = spawnSync("sh", ["-c", 'agy() { [ "$1" = models ] && printf "%s" "$FAKE_MODELS" || printf "%s" "$PWD"; }; . "$0"', script, "neon", link, prompt], {
      env: { PATH: `${bin}:/usr/bin:/bin`, FAKE_MODELS: MODELS.join("\n") },
      encoding: "utf8",
    });
    expect(r.stdout).toBe(`${seat}\n`);
  });

  test("fails when agy gives no reply, even with exit 0", () => {
    const r = run(["neon", seat, prompt], { reply: "" });
    expect(r.status).toBe(1);
    expect(r.err).toContain("gave no reply");
  });

  test("fails when agy fails", () => expect(run(["neon", seat, prompt], { exit: 3 }).status).toBe(3));
});
