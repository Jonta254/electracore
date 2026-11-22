import assert from "node:assert/strict";
import test from "node:test";
import { decodeResistorBands, formatResistance } from "../app/learn/simulations/resistorBands.ts";

test("4/5/6 bands decode reference resistance, tolerance and model-specific TCR", () => {
  for (const bands of [["yellow", "violet", "red", "gold"], ["yellow", "violet", "black", "brown", "gold"], ["yellow", "violet", "black", "brown", "gold", "red"]]) {
    const r = decodeResistorBands(bands);
    assert.ok(r.valid);
    if (!r.valid) return;
    assert.equal(r.nominalOhm, 4700);
    assert.equal(r.minOhm, 4465);
    assert.equal(r.maxOhm, 4935);
    assert.equal(r.coefficientPpm, bands.length === 6 ? 50 : undefined);
  }
});
test("fractional multipliers and large values remain unrounded in model", () => {
  const r = decodeResistorBands(["brown", "black", "silver", "brown"]);
  assert.ok(r.valid && Math.abs(r.nominalOhm - 0.1) < 1e-12);
  assert.equal(formatResistance(4700), "4.7 kΩ");
  assert.equal(formatResistance(99000000000), "99 GΩ");
});
test("invalid roles, counts, leading zero and prototype names never yield a plausible value", () => {
  for (const bands of [[], ["black", "black", "red", "gold"], ["gold", "red", "red", "gold"], ["red", "red", "nope", "gold"], ["red", "red", "red", "black"], ["red", "red", "red", "constructor"], ["red", "red", "red", "red", "gold", "green"]]) assert.equal(decodeResistorBands(bands).valid, false);
});
