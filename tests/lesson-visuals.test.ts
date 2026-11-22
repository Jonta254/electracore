import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { LESSON_VISUALS, hasLessonVisual } from "../app/learn/visuals/registry.ts";
import { normalizedCharge, normalizedSine, scopeReadings, loopReadings, LOOP_FIXTURE } from "../app/learn/visuals/math.ts";

test("45 visual guides map to reading lessons and cover every fundamentals reading", () => {
  const matrix = readFileSync(new URL("../docs/CURRICULUM-MATRIX.md", import.meta.url), "utf8");
  const manifest = JSON.parse(readFileSync(new URL("../docs/visual-enhancement-manifest.json", import.meta.url), "utf8"));
  assert.equal(Object.keys(LESSON_VISUALS).length, 45);
  for (const [key, spec] of Object.entries(LESSON_VISUALS)) {
    const [slug, id] = key.split(":");
    const row = matrix.split("\n").find(line => line.startsWith(`| ${slug} |`) && line.includes(`lesson id: ${id})`));
    assert.ok(row?.includes("| lesson |"), key);
    assert.equal(spec.steps.length, 3);
    assert.ok(spec.steps.every(s => s.title.length > 5 && s.body.length > 30));
    assert.ok(spec.limit.length > 30);
    if (spec.reference) assert.equal(new URL(spec.reference.url).protocol, "https:");
    const entry = manifest.lessons.find((l: {courseSlug:string;lessonId:string}) => l.courseSlug === slug && l.lessonId === id);
    assert.equal(entry.lessonVisual, spec.kind);
  }
  const readings = matrix.split("\n").filter(line => line.startsWith("| electrical-fundamentals |") && line.includes("| lesson |"));
  assert.equal(readings.length, 31);
  for (const row of readings) assert.ok(hasLessonVisual("electrical-fundamentals", row.match(/lesson id: (l\d+)/)![1]));
  assert.equal(hasLessonVisual("electrical-fundamentals", "l5"), false);
});

test("RC charging landmarks and phase direction agree with the lesson captions", () => {
  assert.equal(normalizedCharge(0), 0);
  assert.ok(Math.abs(normalizedCharge(1) - 0.6321205588) < 1e-9);
  assert.ok(normalizedCharge(5) > .99 && normalizedCharge(5) < 1);
  assert.throws(() => normalizedCharge(-1), RangeError);
  assert.throws(() => normalizedCharge(Infinity), RangeError);
  assert.equal(normalizedSine(0, Math.PI / 2), 1);
  assert.equal(normalizedSine(0, -Math.PI / 2), -1);
});

test("scope scale and series voltage balance match the drawings", () => {
  assert.deepEqual(scopeReadings(), { peakV: 6, periodS: .004, frequencyHz: 250 });
  const loop = loopReadings();
  assert.deepEqual(loop, { currentA: 3, drop1V: 6, drop2V: 9 });
  assert.equal(LOOP_FIXTURE.sourceV - loop.drop1V - loop.drop2V, 0);
});
