// TDD-lite: kit requirements for One-Line Tech Roast (entry.txt 1-160 chars, UTF-8, deterministic, stdlib-only).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const dir = new URL(".", import.meta.url).pathname;
const outA = join(dir, ".test-out-a", "entry.txt");
const outB = join(dir, ".test-out-b", "entry.txt");
let failures = 0;
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);
  if (!ok) failures++;
};

rmSync(join(dir, ".test-out-a"), { recursive: true, force: true });
rmSync(join(dir, ".test-out-b"), { recursive: true, force: true });
execFileSync("node", ["main.ts", outA], { cwd: dir, stdio: "pipe" });
execFileSync("node", ["main.ts", outB], { cwd: dir, stdio: "pipe" });

check("main.ts exits 0 and writes entry.txt", existsSync(outA) && existsSync(outB));
const a = readFileSync(outA);
const b = readFileSync(outB);
const text = a.toString("utf8");
check("deterministic: two runs byte-identical", a.equals(b));
check("UTF-8 round-trip", Buffer.from(text, "utf8").equals(a));
check("1-160 chars", text.length >= 1 && text.length <= 160, `${text.length} chars`);
check("not only whitespace", text.trim().length > 0);
check("single line", !text.includes("\n"));
const src = readFileSync(join(dir, "main.ts"), "utf8");
check("stdlib-only imports", [...src.matchAll(/from\s+["']([^"']+)["']/g)].every((m) => m[1].startsWith("node:")));
console.log(`LINE: ${JSON.stringify(text)}`);
rmSync(join(dir, ".test-out-a"), { recursive: true, force: true });
rmSync(join(dir, ".test-out-b"), { recursive: true, force: true });
if (failures) { console.error(`${failures} failure(s)`); process.exit(1); }
console.log("ALL TESTS PASS");
