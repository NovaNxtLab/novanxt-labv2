// Shared course presentation bits (icons, tints, badges, enrol message) used by the homepage grid,
// the /courses catalogue and the /courses/[slug] detail pages. Server- and client-safe.
import {
  IconBrandPython,
  IconBriefcase,
  IconCode,
  IconCoffee,
  IconFileText,
  IconMapPin,
  IconPhone,
  IconMoodKid,
  IconPalette,
  IconReceiptTax,
  IconRobot,
  IconRocket,
  IconSchool,
  IconSparkles,
  IconTable,
  IconVideo,
  type Icon,
} from "@tabler/icons-react";
import { createElement } from "react";
import type { Course } from "@/lib/brand";
import type { CourseDetails } from "@/lib/course-details";

const icons: Record<string, Icon> = {
  "generative-ai": IconSparkles,
  "ai-ml-robotics": IconRobot,
  "python-with-ai": IconBrandPython,
  "full-stack-web-development": IconCode,
  "core-java": IconCoffee,
  "advanced-excel-with-ai": IconTable,
  "tally-gst-payroll": IconReceiptTax,
  "office-automation-with-ai": IconBriefcase,
  "graphic-design-video-editing": IconPalette,
  "graphic-design-video-editing-advanced": IconVideo,
  "kids-computer-course": IconMoodKid,
};
export const courseIcon = (slug: string): Icon => icons[slug] ?? IconSchool;

export const courseHref = (slug: string) => `/courses/${slug}`;

// Logo tints only (100–200 fills, dark text on top)
export const tile: Record<Course["accent"], string> = {
  spark: "bg-spark-100 text-spark-800",
  brand: "bg-brand-100 text-brand-700",
  ink: "bg-aqua-100 text-aqua-800",
};

export const badgeStyle: Record<NonNullable<CourseDetails["badge"]>, string> = {
  "Job-oriented": "bg-brand-100 text-brand-800",
  "For kids": "bg-spark-100 text-spark-800",
  "Level 2": "bg-aqua-200 text-aqua-900",
};

export const enrollText = (c: Course) =>
  `Hi NovaNxt Lab, I'm interested in the ${c.title} course. Please share the fees, batch timings and a free demo slot.`;

export const demoText = (c: Course) => `Hi NovaNxt Lab, I'd like to book a free demo class for ${c.title}.`;

export const includes = [
  { icon: IconRocket, label: "Free demo class" },
  { icon: IconMapPin, label: "Classroom batches in Kandivali West" },
  { icon: IconFileText, label: "Full syllabus in the brochure" },
  { icon: IconPhone, label: "Call or WhatsApp us for fees & batches" },
];

/** The course's icon. Rendered via createElement so the lookup isn't treated as a component created during render. */
export function CourseIcon({ slug, className }: { slug: string; className?: string }) {
  return createElement(courseIcon(slug), { className, "aria-hidden": true });
}
