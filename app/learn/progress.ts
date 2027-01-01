export const LEARNING_STATE_KEY = "electracore.learning.v2";
export const LEARNING_STATE_VERSION = 2;

export interface AssessmentRecord {
  attempts: number;
  bestScore: number;
  lastAttemptAt: string;
}
export interface CourseLearningState {
  completedLessons: string[];
  lastLessonId?: string;
  assessments: Record<string, AssessmentRecord>;
  completedExercises: string[];
}
export interface LearningState {
  version: 2;
  courses: Record<string, CourseLearningState>;
}
interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const emptyCourse = (): CourseLearningState => ({
  completedLessons: [], assessments: {}, completedExercises: [],
});
const emptyState = (): LearningState => ({ version: LEARNING_STATE_VERSION, courses: {} });
const unsafeKey = (key: string) => ["__proto__", "constructor", "prototype"].includes(key);

function uniqueStrings(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === "string"))] : [];
}
function parseJson(raw: string | null): unknown {
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}
function validAssessments(value: unknown): Record<string, AssessmentRecord> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: Record<string, AssessmentRecord> = {};
  for (const [lessonId, candidate] of Object.entries(value)) {
    if (unsafeKey(lessonId)) continue;
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) continue;
    const record = candidate as Partial<AssessmentRecord>;
    if (!Number.isInteger(record.attempts) || (record.attempts ?? 0) < 0) continue;
    if (!Number.isFinite(record.bestScore) || (record.bestScore ?? -1) < 0 || (record.bestScore ?? 101) > 100) continue;
    if (typeof record.lastAttemptAt !== "string" || Number.isNaN(Date.parse(record.lastAttemptAt))) continue;
    result[lessonId] = { attempts: record.attempts!, bestScore: record.bestScore!, lastAttemptAt: record.lastAttemptAt };
  }
  return result;
}

export class LearningStorageRecoveryError extends Error {
  constructor() {
    super("Existing learning progress could not be read safely. The original records were preserved.");
    this.name = "LearningStorageRecoveryError";
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

export function assertWritableLearningState(storage: StorageLike) {
  const raw = storage.getItem(LEARNING_STATE_KEY);
  if (raw === null) return;
  const parsed = parseJson(raw);
  if (!isRecord(parsed) || parsed.version !== LEARNING_STATE_VERSION || !isRecord(parsed.courses)) {
    throw new LearningStorageRecoveryError();
  }
  for (const [slug, course] of Object.entries(parsed.courses)) {
    if (!isRecord(course) || unsafeKey(slug)
      || !Array.isArray(course.completedLessons) || !course.completedLessons.every(item => typeof item === "string")
      || !Array.isArray(course.completedExercises) || !course.completedExercises.every(item => typeof item === "string")
      || (course.lastLessonId !== undefined && typeof course.lastLessonId !== "string")
      || !isRecord(course.assessments)
      || Object.keys(validAssessments(course.assessments)).length !== Object.keys(course.assessments).length) {
      throw new LearningStorageRecoveryError();
    }
  }
}

function readWritableLegacyProgress(storage: StorageLike, slug: string): Record<string, number> {
  const completedRaw = storage.getItem(`ec-completed-${slug}`);
  if (completedRaw !== null) {
    const completed = parseJson(completedRaw);
    if (!Array.isArray(completed) || !completed.every(item => typeof item === "string")) throw new LearningStorageRecoveryError();
  }
  const progressRaw = storage.getItem("ec-progress");
  if (progressRaw === null) return {};
  const parsed = parseJson(progressRaw);
  if (!isRecord(parsed) || !Object.entries(parsed).every(([key, value]) => !unsafeKey(key) && typeof value === "number" && Number.isFinite(value))) {
    throw new LearningStorageRecoveryError();
  }
  return parsed as Record<string, number>;
}
export function loadLearningState(storage: StorageLike): LearningState {
  const parsed = parseJson(storage.getItem(LEARNING_STATE_KEY));
  if (!parsed || typeof parsed !== "object" || (parsed as { version?: unknown }).version !== 2) return emptyState();
  const candidate = parsed as Partial<LearningState>;
  const courses: Record<string, CourseLearningState> = {};
  for (const [slug, raw] of Object.entries(candidate.courses ?? {})) {
    if (!raw || typeof raw !== "object" || unsafeKey(slug)) continue;
    const course = raw as Partial<CourseLearningState>;
    courses[slug] = {
      completedLessons: uniqueStrings(course.completedLessons),
      lastLessonId: typeof course.lastLessonId === "string" ? course.lastLessonId : undefined,
      assessments: validAssessments(course.assessments),
      completedExercises: uniqueStrings(course.completedExercises),
    };
  }
  return { version: 2, courses };
}
export function loadCourseLearning(storage: StorageLike, slug: string): CourseLearningState {
  const state = loadLearningState(storage);
  const v2 = state.courses[slug] ?? emptyCourse();
  const legacy = uniqueStrings(parseJson(storage.getItem(`ec-completed-${slug}`)));
  return { ...v2, completedLessons: [...new Set([...legacy, ...v2.completedLessons])] };
}
function updateCourse(storage: StorageLike, slug: string, update: (course: CourseLearningState) => CourseLearningState) {
  assertWritableLearningState(storage);
  const state = loadLearningState(storage);
  state.courses[slug] = update(state.courses[slug] ?? emptyCourse());
  storage.setItem(LEARNING_STATE_KEY, JSON.stringify(state));
  return state.courses[slug];
}
export function saveLessonCompletion(storage: StorageLike, slug: string, completedLessons: string[], totalLessons: number) {
  const unique = uniqueStrings(completedLessons);
  const progress = readWritableLegacyProgress(storage, slug);
  updateCourse(storage, slug, course => ({ ...course, completedLessons: unique }));
  storage.setItem(`ec-completed-${slug}`, JSON.stringify(unique));
  progress[slug] = totalLessons > 0 ? Math.min(100, Math.round((unique.length / totalLessons) * 100)) : 0;
  storage.setItem("ec-progress", JSON.stringify(progress));
}
export function saveLastLesson(storage: StorageLike, slug: string, lessonId: string) {
  updateCourse(storage, slug, course => ({ ...course, lastLessonId: lessonId }));
}
export function recordAssessment(storage: StorageLike, slug: string, lessonId: string, score: number) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    throw new RangeError("Assessment score must be a finite number from 0 to 100.");
  }
  updateCourse(storage, slug, course => {
    const previous = course.assessments[lessonId];
    return {
      ...course,
      assessments: {
        ...course.assessments,
        [lessonId]: {
          attempts: (previous?.attempts ?? 0) + 1,
          bestScore: Math.max(previous?.bestScore ?? 0, score),
          lastAttemptAt: new Date().toISOString(),
        },
      },
    };
  });
}
export function recordExercise(storage: StorageLike, slug: string, lessonId: string) {
  updateCourse(storage, slug, course => ({
    ...course,
    completedExercises: [...new Set([...course.completedExercises, lessonId])],
  }));
}
export function resetCourseLearning(storage: StorageLike, slug: string) {
  assertWritableLearningState(storage);
  const legacy = readWritableLegacyProgress(storage, slug);
  const state = loadLearningState(storage);
  delete state.courses[slug];
  storage.setItem(LEARNING_STATE_KEY, JSON.stringify(state));
  storage.removeItem(`ec-completed-${slug}`);
  delete legacy[slug];
  storage.setItem("ec-progress", JSON.stringify(legacy));
}
