// One PDF per course: private/brochures/<course slug>.pdf, emailed when a visitor fills the brochure form.
// Page 1 is the course brochure (exported from private/brochures/source/NN-<slug>.docx); where a detailed
// syllabus exists, its pages follow in the same file. See private/brochures/README.md to rebuild one.

import { courses } from "@/lib/brand";

export type BrochureFile = { id: string; label: string; kind: "Brochure" | "Brochure + detailed syllabus"; pages: number };

/** Total pages per course PDF (brochure + syllabus). Courses not listed are a 1-page brochure only. */
const pages: Record<string, number> = {
  "generative-ai": 10,
  "python-with-ai": 10,
  "full-stack-web-development": 23, // brochure + Python track (11) + JavaScript / TypeScript track (11)
  "advanced-excel-with-ai": 7,
};

export const brochureFiles: Record<string, BrochureFile[]> = Object.fromEntries(
  courses.map((c) => {
    const n = pages[c.slug] ?? 1;
    return [c.slug, [{ id: c.slug, label: c.title, kind: n > 1 ? "Brochure + detailed syllabus" : "Brochure", pages: n }]];
  }),
);
