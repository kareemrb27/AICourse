import { courses } from "@/content/courses";
import { skillSlides, type SkillSlide } from "@/content/skills-2027";

export type SkillSlideEntry = Omit<SkillSlide, "learn"> & {
  learn?: { href: string; label: string };
};

// Resolves each "learn it here" pointer to a real course or lesson; a missing
// one fails the build instead of shipping a dead link.
export function getSkillSlides(): SkillSlideEntry[] {
  return skillSlides.map(({ learn, ...slide }) => {
    if (!learn) return slide;
    const course = courses.find((c) => c.slug === learn.course);
    const lesson = learn.lesson ? course?.lessons.find((l) => l.slug === learn.lesson) : undefined;
    if (!course || (learn.lesson && !lesson)) {
      throw new Error(`Skills slide "${slide.stat}" points at a missing course or lesson: ${learn.course}/${learn.lesson ?? ""}`);
    }
    return lesson
      ? { ...slide, learn: { href: `/courses/${course.slug}/${lesson.slug}`, label: lesson.title } }
      : { ...slide, learn: { href: `/courses/${course.slug}`, label: course.title } };
  });
}
