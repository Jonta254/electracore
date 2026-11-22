import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { isLessonIdForCourse, COURSE_LESSON_COUNTS } from "../app/learn/courseTopology.ts";

test("visual manifest covers all 280 lessons once and keeps assessment IDs authoritative", () => {
  const manifest = JSON.parse(readFileSync(new URL("../docs/visual-enhancement-manifest.json", import.meta.url), "utf8"));
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.lessons.length, 280);
  const keys = new Set<string>();
  const matrix = readFileSync(new URL("../docs/CURRICULUM-MATRIX.md", import.meta.url), "utf8");
  for (const row of manifest.lessons) {
    assert.equal(row.courseLab, `/labs/${row.courseSlug}`);
    assert.ok(isLessonIdForCourse(row.courseSlug, row.lessonId));
    keys.add(`${row.courseSlug}:${row.lessonId}`);
    const sourceRow = matrix.split("\n").find(line => line.startsWith(`| ${row.courseSlug} |`) && line.includes(`lesson id: ${row.lessonId})`));
    assert.ok(sourceRow?.includes(`| ${row.title} |`));
    if (sourceRow?.includes("| quiz |") || sourceRow?.includes("| exercise |")) assert.equal(row.primaryExperience, "existing-assessment");
    if (row.status === "implemented-preview") {
      assert.ok(["l8", "l9"].includes(row.lessonId));
      assert.equal(row.experiment, row.lessonId === "l9" ? "ideal-dc-v1" : "resistor-bands-v1");
    }
  }
  assert.equal(keys.size, 280);
  for (const [slug, count] of Object.entries(COURSE_LESSON_COUNTS)) assert.equal(manifest.lessons.filter((l: {courseSlug:string})=>l.courseSlug===slug).length,count);
});
