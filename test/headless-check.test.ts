/**
 * scripts/headless-check.mjs hard-codes the tool list it expects from the live
 * server. Nothing runs that script in CI, so keep its list tied to the verb
 * registry here; otherwise it silently prints HEADLESS_FAIL on every run.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { siteVerbs } from "../src/verbs.js";

test("headless-check expects exactly the registered tools", () => {
  const script = readFileSync("scripts/headless-check.mjs", "utf8");
  const m = script.match(/tools\.join\(\) === "([^"]+)"/);
  assert.ok(m, "headless-check.mjs no longer compares tools.join() with a literal list");
  assert.equal(m[1], Object.keys(siteVerbs).sort().join());
});
