// /how-it-works — the journey from first message to finished course, a "which course is for me" guide,
// every course's duration at a glance, and process FAQs (with FAQPage markup — these questions are not
// the homepage FAQ's, so each Q&A is marked up on one URL only).
// Rule: only facts the institute has published. Durations and module counts come from src/lib/brand.ts.
import Link from "next/link";
import {
  IconBrandWhatsapp,
  IconBriefcase,
  IconCalendarEvent,
  IconFileText,
  IconMessageCircle,
  IconPresentation,
  IconRocket,
  type Icon,
} from "@tabler/icons-react";
import { SiteNavbar } from "@/components/site/site-navbar";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { BrochureButton } from "@/components/site/brochure-dialog";
import { CtaBand } from "@/components/site/home-sections";
import { Mark, PageHeader, Section, SectionHeader, Tag, btn, textLink } from "@/components/site/ui";
import { brand, contact, courses, reach } from "@/lib/brand";
import { courseDetails } from "@/lib/course-details";
import { abs, ldHtml, orgId, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const { area, city } = reach.lab;
const demoText = "Hi NovaNxt Lab, I'd like to book a free demo class.";

export const metadata = pageMetadata({
  title: "How It Works — Demo Class, Admission & Durations",
  description: `How joining ${brand.name} works: message us, get the course brochure, try a free demo class, join a batch at our ${area} lab and learn by building.`,
  path: "/how-it-works",
  keywords: [
    `computer course admission ${area}`,
    "free demo computer class Mumbai",
    "computer course duration Kandivali",
    "which computer course should I do",
    `how to join ${brand.name}`,
  ],
});

const bySlug = (slug: string) => courses.find((c) => c.slug === slug)!;

const steps: { title: string; text: string; icon: Icon; bg: string }[] = [
  {
    title: "Tell us what you want to learn",
    text: `Message us on WhatsApp, call ${contact.phone} or fill the contact form. Tell us your goal — a job, college, your business or your child's first computer class — and we'll suggest the course that fits and share the fees and batch timings.`,
    icon: IconMessageCircle,
    bg: "bg-spark-300",
  },
  {
    title: "Get the brochure",
    text: "Every course has a brochure with the module-by-module syllabus and the projects you'll build. Fill the short form on any course page and it's emailed to you.",
    icon: IconFileText,
    bg: "bg-aqua-200",
  },
  {
    title: "Try a free demo class",
    text: `Visit our ${area} lab, see the classroom and meet your trainer before you decide. Book your demo slot on WhatsApp.`,
    icon: IconPresentation,
    bg: "bg-brand-200",
  },
  {
    title: "Join a batch",
    text: "Pick the batch timing that suits your college, work or school day, and complete your admission at the lab.",
    icon: IconCalendarEvent,
    bg: "bg-white",
  },
  {
    title: "Learn by building",
    text: "Each module is taught at a computer and ends with a practical. Longer courses finish with a capstone project — a live web app, an AI assistant, a robot built in simulation or a showreel.",
    icon: IconRocket,
    bg: "bg-spark-200",
  },
  {
    title: "Put it to use",
    text: "Every course page shows a skills line for your resume and a way to use the course at work or in your own business. Your projects become your portfolio.",
    icon: IconBriefcase,
    bg: "bg-aqua-100",
  },
];

const goals: { goal: string; text: string; slugs: string[] }[] = [
  { goal: "I'm new to computers", text: "Start with the basics: Windows, Word, Excel, PowerPoint, the internet and everyday AI tools.", slugs: ["office-automation-with-ai"] },
  { goal: "I want an office or accounts job", text: "MIS reports and dashboards in Excel, or complete books with GST and payroll in Tally Prime.", slugs: ["advanced-excel-with-ai", "tally-gst-payroll"] },
  { goal: "I want to learn coding", text: "Python for automation and apps, Java for college and placements, or Full Stack Web Development to build complete web apps.", slugs: ["python-with-ai", "core-java", "full-stack-web-development"] },
  { goal: "I want to work with AI", text: "Generative AI to use and build with AI tools; AI & Machine Learning with Robotics to train models and program robots in simulation.", slugs: ["generative-ai", "ai-ml-robotics"] },
  { goal: "I create content or run a brand", text: "Start with Canva, Photoshop and reels; move up to Illustrator, Premiere Pro and After Effects.", slugs: ["graphic-design-video-editing", "graphic-design-video-editing-advanced"] },
  { goal: "It's for my child (5–10)", text: "Typing, MS Office, Canva, safe internet use and AI tools — the fun way.", slugs: ["kids-computer-course"] },
];

const fullStack = bySlug("full-stack-web-development");

const minMax = (() => {
  const named = courses.filter((c) => c.duration);
  return { shortest: named.find((c) => c.slug === "kids-computer-course"), longest: named.find((c) => c.slug === "ai-ml-robotics") };
})();

const processFaqs: { q: string; a: string }[] = [
  {
    q: "How do I book a free demo class?",
    a: `Message us on WhatsApp or call ${contact.phone}. We'll fix a slot at our lab at ${contact.address}.`,
  },
  {
    q: "How do I find out the fees?",
    a: `Just reach out — call or WhatsApp ${contact.phone}, or visit the lab. We'll share the fees, batch timings and any current offers for the course you're interested in.`,
  },
  {
    q: "How long are the courses?",
    a: `It depends on the course: from ${minMax.shortest?.duration} for the ${minMax.shortest?.title} to ${minMax.longest?.duration} for ${minMax.longest?.title}. Most programming and office courses take 2 to 4 months. The table on this page lists every course.`,
  },
  {
    q: "Which Full Stack track should I choose?",
    a: "Pick Python if you also want automation, data or AI later; JavaScript / TypeScript if you want one language from browser to server with React and Node.js; Java if your college or target employers use Java and Spring Boot. All three share the same web foundations, databases, APIs, AI and deployment modules.",
  },
  {
    q: "Can I learn online?",
    a: reach.online.live
      ? "Yes. Live online batches are available — message us for timings."
      : `Classes are currently held at our ${area} lab. Live online batches are coming soon — message us to be told when they open.`,
  },
  {
    q: "What will I have at the end of a course?",
    a: "The skills from every module, the projects you built along the way for your portfolio, and a clear skills line for your resume. Many students also use what they learn straight away at work or in their own business.",
  },
];

function pageLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${abs("/how-it-works")}#webpage`,
      url: abs("/how-it-works"),
      name: `How it works — ${brand.name}`,
      inLanguage: "en-IN",
      about: { "@id": orgId },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: processFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

export default function HowItWorksPage() {
  return (
    <>
      <SiteNavbar />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={ldHtml(pageLd())} />
        <PageHeader
          crumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]}
          tag={<Tag tone="white">How it works</Tag>}
          title={<>From your first message to your <Mark>first project</Mark></>}
          intro={`Joining ${brand.name} is simple: tell us your goal, get the brochure, try a free demo class at our ${area}, ${city} lab, and start learning by building.`}
          tone="orange"
        >
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href={contact.whatsappHref(demoText)} target="_blank" rel="noopener noreferrer" className={btn()}>
              <IconBrandWhatsapp className="size-5" aria-hidden />
              Start with step 1
            </a>
            <BrochureButton className={btn({ variant: "secondary" })}>
              <IconFileText className="size-5" aria-hidden />
              Get the syllabus
            </BrochureButton>
          </div>
        </PageHeader>

        {/* ---------- Steps ---------- */}
        <Section aria-labelledby="steps">
          <SectionHeader id="steps" tag="Step by step" tone="indigo" title="Six steps, start to finish" />
          <ol className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(({ title, text, icon: I, bg }, i) => (
              <li key={title} className="relative border-2 border-ink-900 bg-white p-6 pt-9 shadow-hard">
                <span className={cn("absolute -top-6 left-6 grid size-12 place-items-center border-2 border-ink-900 font-display text-2xl font-extrabold text-ink-900", bg)}>
                  {i + 1}
                </span>
                <I className="absolute right-6 top-6 size-6 text-ink-400" aria-hidden />
                <h3 className="font-display text-xl font-extrabold leading-tight text-ink-900">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-800">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------- Which course ---------- */}
        <Section tone="sky" aria-labelledby="choose">
          <SectionHeader
            id="choose"
            tag="Which course is for me?"
            tone="white"
            title="Start from your goal"
            intro="Not sure where to begin? Find your goal below — or ask us on WhatsApp and we'll suggest a starting point."
          />
          <ul className="mt-12 grid gap-px border-2 border-ink-900 bg-ink-900 shadow-hard-lg md:grid-cols-2">
            {goals.map(({ goal, text, slugs }) => (
              <li key={goal} className="flex flex-col bg-white p-6">
                <h3 className="font-display text-xl font-extrabold text-ink-900">{goal}</h3>
                <p className="mt-2 leading-relaxed text-ink-800">{text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                  {slugs.map(bySlug).map((c) => (
                    <li key={c.slug}>
                      <Link href={`/courses/${c.slug}`} className="inline-flex min-h-10 items-center border-2 border-ink-900 bg-spark-200 px-3 py-1.5 text-sm font-extrabold text-ink-900 hover:bg-spark-300">
                        {c.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          {fullStack.tracks && (
            <div className="mt-12 border-2 border-ink-900 bg-white p-6 shadow-hard sm:p-8">
              <h3 className="font-display text-2xl font-extrabold text-ink-900">Choosing a Full Stack track</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-ink-800">
                {fullStack.title} is one {fullStack.duration} course with {fullStack.tracks.length} tracks. Everyone learns the same web
                foundations, databases, APIs, AI for developers and deployment; the track decides your language and frameworks.
              </p>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {fullStack.tracks.map((t) => (
                  <li key={t.id} className="border-2 border-ink-900 bg-cream p-4">
                    <p className="font-display text-lg font-extrabold text-ink-900">{t.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-700">{t.stack.join(" · ")}</p>
                  </li>
                ))}
              </ul>
              <Link href={`/courses/${fullStack.slug}`} className={cn(textLink, "mt-4")}>See the Full Stack course</Link>
            </div>
          )}
        </Section>

        {/* ---------- Durations ---------- */}
        <Section aria-labelledby="durations">
          <SectionHeader
            id="durations"
            tag="At a glance"
            tone="orange"
            title="Course durations"
            intro="Module counts are from each course's syllabus. For fees and batch timings, reach out to us."
          />
          <div className="mt-10 overflow-x-auto border-2 border-ink-900 bg-white shadow-hard">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Duration, modules and level of every {brand.name} course</caption>
              <thead className="border-b-2 border-ink-900 bg-spark-200 text-xs font-extrabold uppercase tracking-wider text-ink-800">
                <tr>
                  <th scope="col" className="px-4 py-3">Course</th>
                  <th scope="col" className="px-4 py-3">Area</th>
                  <th scope="col" className="px-4 py-3">Duration</th>
                  <th scope="col" className="px-4 py-3">Modules</th>
                  <th scope="col" className="px-4 py-3">Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200">
                {courses.map((c) => (
                  <tr key={c.slug} className="hover:bg-cream">
                    <th scope="row" className="px-4 py-3 font-bold text-ink-900">
                      <Link href={`/courses/${c.slug}`} className="hover:underline">{c.title}</Link>
                    </th>
                    <td className="px-4 py-3 text-ink-700">{c.category}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">{c.duration ?? "Ask us"}</td>
                    <td className="px-4 py-3 text-ink-700">{c.modules.length}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-ink-700">{courseDetails[c.slug]?.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ---------- Process FAQ ---------- */}
        <Section tone="indigo" aria-labelledby="process-faq" inner="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <div>
            <SectionHeader id="process-faq" tag="Questions" tone="white" title="Joining, answered" />
            <p className="mt-5 text-ink-700">
              More questions? See the <Link href="/#faq-title" className="font-bold underline">FAQ on our homepage</Link> or{" "}
              <Link href="/contact" className="font-bold underline">contact us</Link>.
            </p>
          </div>
          <div className="divide-y-2 divide-ink-900 border-2 border-ink-900 bg-white shadow-hard">
            {processFaqs.map((f) => (
              <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-extrabold text-ink-900">
                  <h3>{f.q}</h3>
                  <span aria-hidden className="mt-0.5 text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-800">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <CtaBand title="Ready for step 1?" />
      </main>
      <MobileActionBar whatsappText={demoText} label="Book a free demo" />
    </>
  );
}
