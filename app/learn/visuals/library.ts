import { VISUAL_COURSES, VISUAL_LESSONS, VISUAL_TOPIC_KEYWORDS } from "../../data/visualLessons.ts";

export function findVisualLessons(query: string, course = "all") {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = VISUAL_LESSONS.filter(item => (course === "all" || item.courseSlug === course) && terms.every(term =>
    `${item.title} ${item.kind} ${VISUAL_TOPIC_KEYWORDS[item.kind] ?? ""} ${VISUAL_COURSES[item.courseSlug]} ${item.lessonId}`.toLocaleLowerCase().includes(term)));
  if (course !== "all" || terms.length) return matches;
  const firstPerCourse = new Set<string>();
  const featured = matches.filter(item => {
    if (firstPerCourse.has(item.courseSlug)) return false;
    firstPerCourse.add(item.courseSlug);
    return true;
  });
  return [...featured, ...matches.filter(item => !featured.includes(item))];
}

export const VISUAL_PATHS = [
  { title: "Follow a circuit", description: "Start with voltage, trace the current, then balance a loop.", keys: ["electrical-fundamentals:l6", "electrical-fundamentals:l7", "electrical-fundamentals:l17"] },
  { title: "Make sense of AC", description: "Find a cycle, compare timing, then explore a capacitor.", keys: ["electrical-fundamentals:l26", "electrical-fundamentals:l27", "electrical-fundamentals:l30"] },
  { title: "Follow the energy", description: "Connect solar conversion, daily energy and useful light.", keys: ["solar-pv:l1", "solar-pv:l9", "led-lighting:l16"] },
] as const;

export function visualLessonHref(item: { courseSlug: string; lessonId: string }) {
  return `/learn/${item.courseSlug}/${item.lessonId}#visual-${item.lessonId}`;
}
