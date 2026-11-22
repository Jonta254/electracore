import assert from "node:assert/strict";
import test from "node:test";
import { solveIdealDc, meetsCurrentChallenge } from "../app/learn/simulations/idealDc.ts";

test("reference current, power and reversal preserve energy balance", () => {
  for (const v of [-24, -12, 0, 12, 24]) for (const r of [10, 100, 600, 1000]) {
    const result = solveIdealDc(v, r, true);
    assert.equal(result.status, "closed");
    if (result.status !== "closed") throw Error("Expected closed circuit");
    assert.ok(Math.abs(result.currentA * r - v) < 1e-10);
    assert.ok(Math.abs(result.powerW - result.currentA ** 2 * r) < 1e-10);
    assert.ok(result.powerW >= 0);
  }
  assert.deepEqual(solveIdealDc(12, 600, true), { status: "closed", currentA: 0.02, powerW: 0.24 });
});
test("open paths, shorts, invalid and numerical overflow have explicit states", () => {
  assert.deepEqual(solveIdealDc(12, 0, false), { status: "open", currentA: 0, powerW: 0 });
  assert.equal(solveIdealDc(12, 0, true).status, "short");
  for (const [v, r] of [[NaN, 100], [Infinity, 10], [12, -1], [12, Infinity], [Number.MAX_VALUE, Number.MIN_VALUE], [Number.MAX_VALUE, 1]]) {
    assert.equal(solveIdealDc(v, r, true).status, "invalid");
  }
});
test("challenge uses raw results, requires closed path and rejects misleading rounded values", () => {
  assert.equal(meetsCurrentChallenge(solveIdealDc(12, 600, true)), true);
  assert.equal(meetsCurrentChallenge(solveIdealDc(12, 600, false)), false);
  assert.equal(meetsCurrentChallenge(solveIdealDc(12, 590, true)), false);
  assert.equal(meetsCurrentChallenge(solveIdealDc(12, 0, true)), false);
});
