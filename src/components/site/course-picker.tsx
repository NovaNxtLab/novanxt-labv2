"use client";

// "Help me choose": two taps (who you are → what you want) give one course suggestion, with a WhatsApp message that
// already names it. Plain words on purpose, so it reads the same for a parent, a student or a first-time learner.
import Link from "next/link";
import { useState } from "react";
import { IconArrowLeft, IconArrowRight, IconBrandWhatsapp, IconChartBar, IconClock, IconRefresh } from "@tabler/icons-react";
import { CourseIcon, courseHref } from "@/components/site/course-meta";
import { btn, textLink } from "@/components/site/ui";
import { contact, courses } from "@/lib/brand";
import { courseDetails } from "@/lib/course-details";
import { trackLead } from "@/components/site/site-analytics";
import { cn } from "@/lib/utils";

type Goal = { label: string; slug: string };
type Who = { id: string; label: string; goals: Goal[] };

const people: Who[] = [
  {
    id: "new",
    label: "I'm new to computers",
    goals: [
      { label: "Learn the basics: typing, Word, Excel, internet", slug: "office-automation-with-ai" },
      { label: "Make posters and short videos", slug: "graphic-design-video-editing" },
    ],
  },
  {
    id: "student",
    label: "I'm a student",
    goals: [
      { label: "Learn coding from zero", slug: "python-with-ai" },
      { label: "Make websites and apps", slug: "full-stack-web-development" },
      { label: "Use and build with AI tools", slug: "generative-ai" },
      { label: "AI, machine learning and robots", slug: "ai-ml-robotics" },
      { label: "Java for college and placements", slug: "core-java" },
    ],
  },
  {
    id: "working",
    label: "I have a job",
    goals: [
      { label: "Get faster with Excel and reports", slug: "advanced-excel-with-ai" },
      { label: "Use AI tools like ChatGPT at work", slug: "generative-ai" },
      { label: "Automate boring work with code", slug: "python-with-ai" },
      { label: "Brush up on computer basics", slug: "office-automation-with-ai" },
    ],
  },
  {
    id: "business",
    label: "I run a business / do accounts",
    goals: [
      { label: "Accounts, GST and salaries in Tally", slug: "tally-gst-payroll" },
      { label: "Sales and stock reports in Excel", slug: "advanced-excel-with-ai" },
      { label: "Design posts and ads for my shop", slug: "graphic-design-video-editing" },
    ],
  },
  {
    id: "creator",
    label: "I like design and videos",
    goals: [
      { label: "Start from the basics", slug: "graphic-design-video-editing" },
      { label: "I know the basics, I want to go pro", slug: "graphic-design-video-editing-advanced" },
      { label: "Make content with AI tools", slug: "generative-ai" },
    ],
  },
  {
    id: "parent",
    label: "It's for my child (5–10)",
    goals: [{ label: "A fun first computer course", slug: "kids-computer-course" }],
  },
];

const choice = "flex min-h-12 w-full items-center justify-between gap-3 border-2 border-ink-900 bg-white px-4 py-3 text-left text-base font-bold text-ink-900 transition-colors hover:bg-spark-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500";

export function CoursePicker() {
  const [who, setWho] = useState<Who | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const course = slug ? courses.find((c) => c.slug === slug) : undefined;
  const step = course ? 3 : who ? 2 : 1;

  const suggest = (s: string, w: Who) => {
    setSlug(s);
    trackLead("Course picker result", { who: w.id, course: s });
  };
  const pickWho = (w: Who) => {
    setWho(w);
    // only one sensible answer (kids): skip straight to the suggestion
    if (w.goals.length === 1) suggest(w.goals[0].slug, w);
    else setSlug(null);
  };
  const restart = () => {
    setWho(null);
    setSlug(null);
  };

  return (
    <div className="border-2 border-ink-900 bg-white p-5 shadow-hard sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-extrabold text-ink-900 sm:text-3xl">Not sure which course? Let us help.</h3>
        <p className="text-sm font-bold text-ink-600" aria-live="polite">
          Step {step} of 3
        </p>
      </div>

      {step === 1 && (
        <>
          <p className="mt-2 text-base text-ink-700">Answer two quick questions. First, who is the course for?</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((w) => (
              <li key={w.id}>
                <button type="button" className={choice} onClick={() => pickWho(w)}>
                  {w.label}
                  <IconArrowRight className="size-5 shrink-0" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {step === 2 && who && (
        <>
          <p className="mt-2 text-base text-ink-700">
            <span className="font-bold text-ink-900">{who.label}.</span> What would you like to do?
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {who.goals.map((g) => (
              <li key={g.label}>
                <button type="button" className={choice} onClick={() => suggest(g.slug, who)}>
                  {g.label}
                  <IconArrowRight className="size-5 shrink-0" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={restart} className={cn(textLink, "mt-5 inline-flex items-center gap-1.5")}>
            <IconArrowLeft className="size-4" aria-hidden />
            Back
          </button>
        </>
      )}

      {step === 3 && course && (
        <div className="mt-5 grid gap-6 border-2 border-ink-900 bg-cream p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex gap-4">
            <span className="grid size-14 shrink-0 place-items-center border-2 border-ink-900 bg-white">
              <CourseIcon slug={course.slug} className="size-7 text-ink-900" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink-600">We suggest</p>
              <p className="font-display text-2xl font-extrabold leading-tight text-ink-900">{course.title}</p>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-ink-700">{course.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm font-bold text-ink-900">
                <li className="flex items-center gap-1.5 border border-ink-900 bg-white px-2.5 py-1">
                  <IconClock className="size-4" aria-hidden />
                  {course.duration ?? "Flexible"}
                </li>
                {courseDetails[course.slug] && (
                  <li className="flex items-center gap-1.5 border border-ink-900 bg-white px-2.5 py-1">
                    <IconChartBar className="size-4" aria-hidden />
                    {courseDetails[course.slug].level}
                  </li>
                )}
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={contact.whatsappHref(`Hi NovaNxt Lab, I'm interested in the ${course.title} course. Can I book a free demo class?`)}
              target="_blank"
              rel="noopener noreferrer"
              className={btn()}
            >
              <IconBrandWhatsapp className="size-5" aria-hidden />
              Ask about this course
            </a>
            <Link href={courseHref(course.slug)} className={btn({ variant: "secondary" })}>
              See what you&apos;ll learn
              <IconArrowRight className="size-5" aria-hidden />
            </Link>
          </div>
          <button type="button" onClick={restart} className={cn(textLink, "inline-flex items-center gap-1.5 justify-self-start")}>
            <IconRefresh className="size-4" aria-hidden />
            Start again
          </button>
        </div>
      )}
    </div>
  );
}
