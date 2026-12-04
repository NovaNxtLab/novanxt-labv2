// /about — who NovaNxt Lab is, what it teaches and how. Text-heavy on purpose: this is the page that answers
// "computer institute in Kandivali West" searches with real content, and it links to every course page.
// Rule: only facts the institute has published (brochures, old site, Google reviews). No founding year,
// student counts, placement % or certificates.
import type { ReactNode } from "react";
import Link from "next/link";
import {
  IconBrain,
  IconBrandWhatsapp,
  IconBriefcase,
  IconBuildingStore,
  IconCircleCheckFilled,
  IconDeviceLaptop,
  IconFileText,
  IconMapPin,
  IconMoodKid,
  IconPresentation,
  IconRocket,
  IconSchool,
  IconTarget,
  type Icon,
} from "@tabler/icons-react";
import { SiteNavbar } from "@/components/site/site-navbar";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { CtaBand } from "@/components/site/home-sections";
import { LabGallery } from "@/components/site/lab-photos";
import { Testimonials } from "@/components/site/testimonials";
import { CourseIcon } from "@/components/site/course-meta";
import { Mark, PageHeader, Section, SectionHeader, Tag, btn, textLink } from "@/components/site/ui";
import { brand, contact, courses, reach, type Course, type CourseCategory } from "@/lib/brand";
import { abs, ldHtml, orgId, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const { area, city } = reach.lab;

export const metadata = pageMetadata({
  title: `About Us — Computer Institute in ${area}`,
  description: `${brand.name}: job-oriented computer institute in Mahavir Nagar, ${area}, ${city}. Practical AI, Python, web, Excel, Tally, design and kids courses.`,
  path: "/about",
  keywords: [
    `computer institute in ${area}`,
    `best computer classes in ${area}`,
    "job-oriented computer courses Mumbai",
    "computer training institute Mahavir Nagar Kandivali",
    `about ${brand.name}`,
  ],
});

const bySlug = (slug: string) => courses.find((c) => c.slug === slug)!;

const categories: { name: CourseCategory; blurb: string }[] = [
  { name: "AI & Data", blurb: "Use today's AI tools productively, then build with them — from chatbots and AI agents to machine-learning models and robots." },
  { name: "Programming", blurb: "Strong logic first, then real applications: Python automation, Java for college and placements, and full stack web apps you deploy live." },
  { name: "Office & Accounts", blurb: "The computer skills offices actually hire for — MS Office, Advanced Excel with MIS reports and dashboards, and Tally Prime with GST and payroll." },
  { name: "Creative", blurb: "Design posters, brand kits and print work, and edit reels and videos — from Canva and Photoshop basics to After Effects and a showreel." },
  { name: "Kids", blurb: "A fun first computer course for children aged 5–10: typing, MS Office, Canva, safe internet use and AI tools." },
];

const audiences: { title: string; text: string; slugs: string[]; icon: Icon; bg: string }[] = [
  {
    title: "School & college students",
    text: "Start a tech skill from zero, prepare for college practicals and placements, or build a portfolio before your first job.",
    slugs: ["python-with-ai", "core-java", "full-stack-web-development", "generative-ai"],
    icon: IconSchool,
    bg: "bg-spark-300",
  },
  {
    title: "Freshers & job seekers",
    text: "Learn the computer, Excel and accounting skills that back-office, MIS and accounts roles ask for.",
    slugs: ["office-automation-with-ai", "advanced-excel-with-ai", "tally-gst-payroll"],
    icon: IconBriefcase,
    bg: "bg-aqua-200",
  },
  {
    title: "Working professionals",
    text: "Work faster with Excel and Copilot, automate routine tasks with Python, or move into AI and development.",
    slugs: ["advanced-excel-with-ai", "python-with-ai", "generative-ai", "ai-ml-robotics"],
    icon: IconDeviceLaptop,
    bg: "bg-brand-200",
  },
  {
    title: "Business owners & creators",
    text: "Keep your own books and GST, make your own posts and reels, or put your business online.",
    slugs: ["tally-gst-payroll", "graphic-design-video-editing", "full-stack-web-development"],
    icon: IconBuildingStore,
    bg: "bg-white",
  },
  {
    title: "Parents of children aged 5–10",
    text: "Screen time that builds typing, creativity and digital confidence — with safe internet and AI habits from the start.",
    slugs: ["kids-computer-course"],
    icon: IconMoodKid,
    bg: "bg-spark-200",
  },
];

const aiCourses = ["advanced-excel-with-ai", "python-with-ai", "core-java", "full-stack-web-development", "office-automation-with-ai", "graphic-design-video-editing-advanced", "kids-computer-course"].map(bySlug);

const principles: { title: string; text: ReactNode; icon: Icon }[] = [
  {
    title: "Learn at a computer",
    text: `Classes run at our own lab in ${area}. You practise every concept on a computer instead of copying notes off a board.`,
    icon: IconDeviceLaptop,
  },
  {
    title: "A practical in every module",
    text: "Each module ends with something you make — a story in WordPad, an MIS pack in Excel, a REST API, a reel. Skills stick when you use them straight away.",
    icon: IconRocket,
  },
  {
    title: "AI where it actually helps",
    text: (
      <>
        Two full AI courses,{" "}
        <Link href="/courses/generative-ai" className="font-bold underline">Generative AI</Link> and{" "}
        <Link href="/courses/ai-ml-robotics" className="font-bold underline">AI & Machine Learning with Robotics</Link>. Most
        of our other courses also teach the AI tools used in that field.
      </>
    ),
    icon: IconBrain,
  },
  {
    title: "A clear syllabus up front",
    text: "Every course has a brochure with the module-by-module syllabus, so you know exactly what you'll learn. For fees and batch timings, just reach out.",
    icon: IconFileText,
  },
  {
    title: "Try before you join",
    text: "Book a free demo class, see the lab and meet your trainer before you decide.",
    icon: IconPresentation,
  },
  {
    title: "Skills you can show",
    text: "Finish with projects for your portfolio and a clear line of skills for your resume — or put them straight to work in your own business.",
    icon: IconTarget,
  },
];

const facts: { title: string; icon: Icon; bg: string; items: ReactNode[]; footer?: ReactNode }[] = [
  {
    title: "How you learn",
    icon: IconDeviceLaptop,
    bg: "bg-aqua-200",
    items: [
      "At a computer in our own lab, not from notes on a board",
      "A hands-on practical at the end of every module",
      "A trainer beside you while you work",
      "A free demo class before you decide",
    ],
    footer: <Link href="/how-it-works" className={textLink}>How joining works</Link>,
  },
  {
    title: "What you'll build",
    icon: IconRocket,
    bg: "bg-brand-200",
    items: [
      "An MIS dashboard in Excel",
      "A full set of books with GST in Tally Prime",
      "A desktop app in Python",
      "A live web app with login",
      "A reel you edited yourself",
    ],
    footer: <Link href="/courses" className={textLink}>See every course</Link>,
  },
  {
    title: "Where to find us",
    icon: IconMapPin,
    bg: "bg-spark-200",
    items: [
      contact.address,
      `Easy to reach from ${reach.nearby.slice(0, -1).join(", ")} and ${reach.nearby.at(-1)}`,
      ...(contact.hours ? [contact.hours] : []),
    ],
    footer: <Link href={`/locations/${reach.lab.slug}`} className={textLink}>Plan your visit</Link>,
  },
];

function aboutLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${abs("/about")}#webpage`,
    url: abs("/about"),
    name: `About ${brand.name}`,
    inLanguage: "en-IN",
    about: { "@id": orgId },
    mainEntity: { "@id": orgId },
  };
}

export default function AboutPage() {
  return (
    <>
      <SiteNavbar />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={ldHtml(aboutLd())} />
        <PageHeader
          crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
          tag={<Tag tone="white">About {brand.name}</Tag>}
          title={<>A practical computer institute in <Mark tone="sky">{area}</Mark></>}
          intro={`${brand.name} teaches job-oriented computer courses in ${area}, ${city} — for students, freshers, working professionals, business owners and children. Our motto says it all: ${brand.tagline}`}
        >
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href={contact.whatsappHref("Hi NovaNxt Lab, I'd like to book a free demo class.")} target="_blank" rel="noopener noreferrer" className={btn()}>
              <IconBrandWhatsapp className="size-5" aria-hidden />
              Book a free demo class
            </a>
            <Link href="/courses" className={btn({ variant: "secondary" })}>
              Explore all {courses.length} courses
            </Link>
          </div>
        </PageHeader>

        {/* ---------- Who we are: short lead, then scannable fact cards (same facts, easier to read) ---------- */}
        <Section aria-labelledby="who">
          <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:items-start lg:gap-16">
            <div className="min-w-0">
              <SectionHeader id="who" tag="Who we are" tone="orange" title="Learn. Build. Get hired." />
              <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-ink-800 md:text-xl">
                <p>
                  {brand.name} is a job-oriented computer training institute in Mahavir Nagar, {area}, {city}. We teach
                  practical courses, from a child&apos;s first computer class all the way to Generative AI, machine
                  learning and full stack web development.
                </p>
                <p className="text-base text-ink-700 md:text-lg">
                  Our learners are school and college students, freshers, working professionals, business owners and
                  children aged 5 to 10. Whatever the course, it is built around doing.
                </p>
              </div>
            </div>
            <aside className="border-2 border-ink-900 bg-spark-300 p-6 shadow-hard-lg sm:p-7">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink-800">
                <IconTarget className="size-4" aria-hidden />
                Our vision
              </p>
              <p className="mt-3 font-display text-xl font-extrabold leading-snug text-ink-900 sm:text-2xl">{brand.vision}</p>
            </aside>
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {facts.map(({ title, icon: I, bg, items, footer }) => (
              <li key={title} className="flex flex-col border-2 border-ink-900 bg-white shadow-hard">
                <div className={cn("flex items-center gap-3 border-b-2 border-ink-900 px-5 py-4", bg)}>
                  <I className="size-6 shrink-0 text-ink-900" aria-hidden />
                  <h3 className="font-display text-xl font-extrabold leading-tight text-ink-900">{title}</h3>
                </div>
                <ul className="flex-1 space-y-3 p-5">
                  {items.map((t, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-ink-800">
                      <IconCircleCheckFilled className="mt-1 size-4 shrink-0 text-success" aria-hidden />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                {footer && <div className="border-t-2 border-ink-900 px-5 py-3.5">{footer}</div>}
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------- What we teach ---------- */}
        <Section tone="sky" aria-labelledby="teach">
          <SectionHeader
            id="teach"
            tag="What we teach"
            tone="white"
            title={`${courses.length} courses across ${categories.length} areas`}
            intro="Each course has its own page with the full module list, tools, projects and duration."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {categories.map((cat) => (
              <CategoryCard key={cat.name} name={cat.name} blurb={cat.blurb} items={courses.filter((c) => c.category === cat.name)} />
            ))}
          </div>
        </Section>

        {/* ---------- Who learns with us ---------- */}
        <Section aria-labelledby="learners">
          <SectionHeader id="learners" tag="Who learns with us" tone="indigo" title="Courses for every stage" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(({ title, text, slugs, icon: I, bg }) => (
              <li key={title} className="flex flex-col border-2 border-ink-900 bg-white shadow-hard">
                <div className={cn("flex items-center gap-3 border-b-2 border-ink-900 p-5", bg)}>
                  <I className="size-6 shrink-0 text-ink-900" aria-hidden />
                  <h3 className="font-display text-xl font-extrabold leading-tight text-ink-900">{title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="leading-relaxed text-ink-800">{text}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {slugs.map(bySlug).map((c) => (
                      <li key={c.slug}>
                        <Link href={`/courses/${c.slug}`} className="inline-flex min-h-9 items-center border border-ink-900 bg-cream px-2.5 py-1 text-xs font-bold text-ink-900 hover:bg-spark-200">
                          {c.shortTitle ?? c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------- How we teach ---------- */}
        <Section tone="indigo" aria-labelledby="how-we-teach">
          <SectionHeader
            id="how-we-teach"
            tag="How we teach"
            tone="white"
            title="What makes a NovaNxt class different"
            action={
              <Link href="/how-it-works" className={btn({ variant: "secondary", size: "md" })}>
                How joining works
              </Link>
            }
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(({ title, text, icon: I }) => (
              <li key={title} className="border-2 border-ink-900 bg-white p-6 shadow-hard">
                <span className="grid size-11 place-items-center border-2 border-ink-900 bg-spark-300 text-ink-900">
                  <I className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-ink-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-800">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 border-2 border-ink-900 bg-white p-5 shadow-hard sm:p-6 lg:flex-row lg:items-center lg:gap-6">
            <p className="flex shrink-0 items-center gap-2 font-display text-lg font-extrabold text-ink-900">
              <IconBrain className="size-5" aria-hidden />
              AI tools are also taught in
            </p>
            <ul className="flex flex-wrap gap-2">
              {aiCourses.map((c) => (
                <li key={c.slug}>
                  <Link href={`/courses/${c.slug}`} className="inline-flex min-h-9 items-center border border-ink-900 bg-cream px-2.5 py-1 text-sm font-bold text-ink-900 hover:bg-spark-200">
                    {c.shortTitle ?? c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* ---------- The lab ---------- */}
        <Section aria-labelledby="lab">
          <SectionHeader
            id="lab"
            tag="Our lab"
            tone="orange"
            title={`Inside our ${area} classroom`}
            intro={
              <p className="flex items-start gap-2">
                <IconMapPin className="mt-1 size-5 shrink-0 text-spark-700" aria-hidden />
                {contact.address}
              </p>
            }
          />
          <div className="mt-12">
            <LabGallery />
          </div>
        </Section>

        <Testimonials />

        <CtaBand title="Come and meet us at the lab" />
      </main>
      <MobileActionBar whatsappText="Hi NovaNxt Lab, I'd like to book a free demo class." label="Book a free demo" />
    </>
  );
}

function CategoryCard({ name, blurb, items }: { name: string; blurb: string; items: Course[] }) {
  return (
    <section className="border-2 border-ink-900 bg-white shadow-hard" aria-labelledby={`cat-${name}`}>
      <div className="border-b-2 border-ink-900 p-6">
        <h3 id={`cat-${name}`} className="font-display text-2xl font-extrabold text-ink-900">{name}</h3>
        <p className="mt-2 leading-relaxed text-ink-800">{blurb}</p>
      </div>
      <ul className="divide-y-2 divide-ink-900">
        {items.map((c) => (
          <li key={c.slug}>
            <Link href={`/courses/${c.slug}`} className="group flex items-start gap-4 p-5 hover:bg-spark-100">
              <span className="grid size-10 shrink-0 place-items-center border-2 border-ink-900 bg-brand-100 text-ink-900">
                <CourseIcon slug={c.slug} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-lg font-extrabold text-ink-900 group-hover:underline">{c.title}</span>
                  {c.duration && <span className="text-xs font-bold uppercase tracking-wider text-ink-500">{c.duration}</span>}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-700">{c.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
