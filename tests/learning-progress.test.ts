import assert from "node:assert/strict";
import test from "node:test";
import {
  LEARNING_STATE_KEY, LearningStorageRecoveryError, loadCourseLearning, loadLearningState, recordAssessment,
  recordExercise, resetCourseLearning, saveLastLesson, saveLessonCompletion,
} from "../app/learn/progress.ts";

class MemoryStorage {
  data = new Map<string, string>();
  getItem(key: string) { return this.data.get(key) ?? null; }
  setItem(key: string, value: string) { this.data.set(key, value); }
  removeItem(key: string) { this.data.delete(key); }
}

test("merges legacy completion into versioned progress without deleting it", () => {
  const storage = new MemoryStorage();
  storage.setItem("ec-completed-electrical-fundamentals", JSON.stringify(["l1", "l2"]));
  storage.setItem(LEARNING_STATE_KEY, JSON.stringify({ version: 2, courses: {
    "electrical-fundamentals": { completedLessons: ["l2", "l3"], assessments: {}, completedExercises: [] },
  }}));
  assert.deepEqual(loadCourseLearning(storage, "electrical-fundamentals").completedLessons, ["l1", "l2", "l3"]);
});

test("dual-writes completion and legacy percentage", () => {
  const storage = new MemoryStorage();
  saveLessonCompletion(storage, "course", ["l1", "l2"], 4);
  assert.equal(JSON.parse(storage.getItem("ec-progress") ?? "{}").course, 50);
  assert.deepEqual(JSON.parse(storage.getItem("ec-completed-course") ?? "[]"), ["l1", "l2"]);
  assert.deepEqual(loadLearningState(storage).courses.course.completedLessons, ["l1", "l2"]);
});

test("stores position, best assessment score, attempts, and exercises", () => {
  const storage = new MemoryStorage();
  saveLastLesson(storage, "course", "l4");
  recordAssessment(storage, "course", "l5", 0);
  recordAssessment(storage, "course", "l5", 100);
  recordExercise(storage, "course", "l6");
  const course = loadLearningState(storage).courses.course;
  assert.equal(course.lastLessonId, "l4");
  assert.equal(course.assessments.l5.attempts, 2);
  assert.equal(course.assessments.l5.bestScore, 100);
  assert.deepEqual(course.completedExercises, ["l6"]);
});

test("preserves malformed or newer learning storage and only resets the requested valid course", () => {
  const storage = new MemoryStorage();
  for (const raw of ["{bad json", '{"version":3,"courses":{}}', '{"version":2,"courses":{"one":{"assessments":null}}}']) {
    storage.setItem(LEARNING_STATE_KEY, raw);
    assert.throws(() => saveLastLesson(storage, "one", "l1"), LearningStorageRecoveryError);
    assert.throws(() => resetCourseLearning(storage, "one"), LearningStorageRecoveryError);
    assert.equal(storage.getItem(LEARNING_STATE_KEY), raw);
  }
  storage.removeItem(LEARNING_STATE_KEY);
  saveLessonCompletion(storage, "one", ["l1"], 1);
  saveLessonCompletion(storage, "two", ["l1"], 1);
  resetCourseLearning(storage, "one");
  assert.equal(loadLearningState(storage).courses.one, undefined);
  assert.ok(loadLearningState(storage).courses.two);
});

test("drops malformed assessment records without damaging valid progress", () => {
  const storage = new MemoryStorage();
  storage.setItem(LEARNING_STATE_KEY, JSON.stringify({ version: 2, courses: { course: {
    completedLessons: ["l1"],
    completedExercises: [],
    assessments: {
      valid: { attempts: 2, bestScore: 75, lastAttemptAt: "2026-08-30T10:00:00.000Z" },
      textAttempts: { attempts: "2", bestScore: 50, lastAttemptAt: "2026-08-30T10:00:00.000Z" },
      excessScore: { attempts: 1, bestScore: 140, lastAttemptAt: "2026-08-30T10:00:00.000Z" },
      badDate: { attempts: 1, bestScore: 50, lastAttemptAt: "not-a-date" },
    },
  } } }));
  const course = loadLearningState(storage).courses.course;
  assert.deepEqual(Object.keys(course.assessments), ["valid"]);
  assert.deepEqual(course.completedLessons, ["l1"]);
  const original = storage.getItem(LEARNING_STATE_KEY);
  assert.throws(() => recordExercise(storage, "course", "l2"), LearningStorageRecoveryError);
  assert.equal(storage.getItem(LEARNING_STATE_KEY), original);
});

test("rejects invalid assessment scores and caps legacy progress", () => {
  const storage = new MemoryStorage();
  for (const score of [-1, 101, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => recordAssessment(storage, "course", "l1", score), RangeError);
  }
  saveLessonCompletion(storage, "course", ["l1", "l2", "l3"], 2);
  assert.equal(JSON.parse(storage.getItem("ec-progress") ?? "{}").course, 100);
});

test("preserves malformed legacy progress instead of rewriting other courses", () => {
  const storage = new MemoryStorage();
  storage.setItem("ec-progress", "{broken");
  assert.throws(() => saveLessonCompletion(storage, "course", ["l1"], 2), LearningStorageRecoveryError);
  assert.equal(storage.getItem(LEARNING_STATE_KEY), null);
  assert.equal(storage.getItem("ec-progress"), "{broken");
  assert.throws(() => resetCourseLearning(storage, "course"), LearningStorageRecoveryError);
});
