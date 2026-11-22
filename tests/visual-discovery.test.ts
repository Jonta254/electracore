import assert from "node:assert/strict";
import test from "node:test";
import { VISUAL_LESSONS, VISUAL_COURSES } from "../app/data/visualLessons.ts";
import { LESSON_VISUALS } from "../app/learn/visuals/registry.ts";
import { findVisualLessons, visualLessonHref, VISUAL_PATHS } from "../app/learn/visuals/library.ts";

test("lightweight discovery metadata matches all registered drawings", () => {
  assert.equal(VISUAL_LESSONS.length, Object.keys(LESSON_VISUALS).length);
  assert.equal(new Set(VISUAL_LESSONS.map(row => `${row.courseSlug}:${row.lessonId}`)).size, 45);
  for (const row of VISUAL_LESSONS) {
    const spec = LESSON_VISUALS[`${row.courseSlug}:${row.lessonId}`];
    assert.equal(row.title, spec.title);
    assert.equal(row.kind, spec.kind);
    assert.ok(VISUAL_COURSES[row.courseSlug]);
    assert.equal(visualLessonHref(row), `/learn/${row.courseSlug}/${row.lessonId}#visual-${row.lessonId}`);
  }
});

test("visual search combines course filters, technical synonyms and all query words", () => {
  assert.equal(findVisualLessons("  ").length, 45);
  assert.equal(new Set(findVisualLessons("").slice(0, 9).map(row => row.courseSlug)).size, 9);
  assert.equal(findVisualLessons("", "electrical-fundamentals").length, 31);
  assert.equal(findVisualLessons("", "solar-pv").length, 2);
  assert.equal(findVisualLessons(" OSCILLOSCOPE ")[0].lessonId, "l36");
  assert.equal(findVisualLessons("kirchhoff voltage")[0].kind, "kvl");
  assert.equal(findVisualLessons("capacitor current")[0].kind, "xc");
  assert.equal(findVisualLessons("oscilloscope", "solar-pv").length, 0);
  assert.equal(findVisualLessons("nothing-matches-this").length, 0);
});

test("suggested visual journeys link to existing guides with no duplicated stops", () => {
  assert.equal(VISUAL_PATHS.length, 3);
  for (const path of VISUAL_PATHS) {
    assert.equal(new Set(path.keys).size, 3);
    for (const key of path.keys) assert.ok(LESSON_VISUALS[key], key);
  }
});
