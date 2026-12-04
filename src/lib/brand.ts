// Single source of truth for NovaNxt Lab brand + business data.
// Discovered from https://www.novanxtlab.com/ on 2026-11-13.
// Items marked `null` / TODO were not published on the old site and must be supplied by the institute.

export const brand = {
  name: "NovaNxt Lab",
  tagline: "Learn. Build. Get Hired.",
  subTagline: "Your skills. Your future. Starts here.",
  positioning: "Job-oriented computer courses in Kandivali West, Mumbai.",
  vision:
    "To become a leading job-oriented computer training institute that empowers students with practical skills and digital expertise to become future-ready professionals.",
  logos: {
    wordmark: "/brand/header_transparent.png", // horizontal lockup with tagline
    wordmarkLinear: "/brand/brand-linear-logo.png", // "NovaNxt LAB" text only, 407x68, transparent
    mark: "/brand/logo_transparent.png", // "N" monogram
    favicon: "/brand/favicon.png",
  },
  legacyColors: {
    navy: "#0A1F44",
    orange: "#FF7A00",
    orangeHover: "#E56B00",
    sky: "#1DA1F2",
    surface: "#F5F7FA",
    whatsapp: "#25D366",
  },
  legacyFont: "Poppins",
} as const;

export const contact = {
  phone: "+91 72082 37876",
  phoneHref: "tel:+917208237876",
  email: "info@novanxtlab.com",
  emailHref: "mailto:info@novanxtlab.com",
  address: "F/29, Profit Center, Mahavir Nagar, Kandivali (West), Mumbai",
  mapsHref: "https://maps.google.com/?q=F/29,Profit+Center,Mahavir+Nagar,Kandivali+West,Mumbai",
  whatsappHref: (text = "Hi NovaNxt Lab, I want to know more about your courses.") =>
    `https://wa.me/917208237876?text=${encodeURIComponent(text)}`,
  socials: {
    instagram: "https://www.instagram.com/novanxtlab/",
    youtube: "https://www.youtube.com/channel/UC8WeDm4qLr8Xuqe7Rv4SRjA",
    facebook: "https://www.facebook.com/p/Novanxtlab-61574248554722/",
    linkedin: "https://in.linkedin.com/in/novanxtlab",
  },
  hours: "Open 9 AM – 9 PM" as string | null, // confirmed by the institute 2026-12-04 (days not specified)
} as const;

export type CourseCategory = "AI & Data" | "Programming" | "Office & Accounts" | "Creative" | "Kids";

/** One syllabus module as shown on the course page: a name plus a one-line summary. The full topic list stays in the brochure. */
export type CourseModule = { title: string; topics: string };

/** A language track inside one course (Full Stack). Shared modules sit in `modules`; tracks only differ in stack. */
export type CourseTrack = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  /** Phase names from the track's detailed syllabus, in order. Empty when no detailed syllabus exists yet. */
  phases: string[];
};

export type Course = {
  slug: string;
  // Earlier URLs (old site + the pre-2026-11-17 "-in-kandivali" slugs). Each 301s to /courses/<slug> — see next.config.ts.
  legacyPaths: string[];
  title: string;
  /** Short name for tight spaces (menus, footer, chips). Falls back to `title`. */
  shortTitle?: string;
  category: CourseCategory;
  tagline: string;
  summary: string;
  duration: string | null;
  modules: CourseModule[];
  tracks?: CourseTrack[];
  accent: "brand" | "spark" | "ink";
};

// SOURCE: the one-page brochures in private/brochures (exported from private/brochures/source/*.docx), checked
// 2026-12-04. Kids comes from the institute's "Curriculum for Kids Computer Course" (brochure 03 rebuilt from it).
// Fees are deliberately NOT published anywhere (site or brochures): visitors are asked to call / WhatsApp / visit.
export const courses: Course[] = [
  {
    slug: "generative-ai",
    legacyPaths: [],
    title: "Generative AI",
    category: "AI & Data",
    tagline: "Use and build with today's AI tools.",
    summary: "Get reliable results from ChatGPT, Gemini and Claude, then use Python to build your own chatbots, AI agents and automations.",
    duration: "3 months",
    modules: [
      { title: "AI foundations", topics: "What AI, machine learning and deep learning are, and how large language models work" },
      { title: "Prompt engineering", topics: "Effective prompts, roles and examples, accurate and structured output" },
      { title: "Generative AI tools", topics: "ChatGPT, Gemini and Claude for text, plus image, audio and video generation" },
      { title: "Python for AI", topics: "Python essentials, working with data, calling AI model APIs" },
      { title: "Building AI applications", topics: "Chatbots, chat-with-your-documents (RAG), AI agents and workflow automation" },
      { title: "Responsible AI", topics: "Accuracy checks, privacy, copyright and ethical use" },
      { title: "Project", topics: "An AI assistant or automation built around a real use case" },
    ],
    accent: "spark",
  },
  {
    slug: "ai-ml-robotics",
    // The old combined "AI + ML + Generative AI" page lives on here: it was the AI/ML landing page.
    legacyPaths: ["/ai-ml-course-in-mumbai/", "/courses/ai-ml-course-in-kandivali", "/courses/ai-ml-generative-ai"],
    title: "AI & Machine Learning with Robotics",
    shortTitle: "AI & Machine Learning",
    category: "AI & Data",
    tagline: "Train models. Build robots.",
    summary: "Train machine-learning models in Python, then program robots that sense, decide and move — designed and tested in simulation.",
    duration: "5 months",
    modules: [
      { title: "Python and data", topics: "Python programming, NumPy, Pandas, data cleaning and visualisation" },
      { title: "Machine learning", topics: "Regression, classification, clustering, training and evaluation with scikit-learn" },
      { title: "Deep learning", topics: "Neural networks and image recognition with TensorFlow / PyTorch" },
      { title: "Electronics basics", topics: "Circuits, sensors, motors and motor drivers" },
      { title: "Microcontrollers", topics: "Arduino and Raspberry Pi programming, reading sensors, controlling motors" },
      { title: "Robotics", topics: "Line-follower, obstacle-avoiding and Bluetooth-controlled robots in simulation" },
      { title: "AI on robots", topics: "Computer vision with OpenCV, object and face detection, voice control" },
      { title: "Capstone project", topics: "An AI-powered robot you design, simulate and demonstrate" },
    ],
    accent: "spark",
  },
  {
    slug: "python-with-ai",
    legacyPaths: ["/course-python.html", "/courses/python-with-ai-course-in-kandivali"],
    title: "Python Programming",
    category: "Programming",
    tagline: "Code, automate and build real applications.",
    summary: "Python from the first line of code to working applications: automate tasks, work with web APIs, build desktop apps and use AI to code faster.",
    duration: "3 months",
    modules: [
      { title: "Python basics", topics: "Variables, data types, conditions and loops" },
      { title: "OOP", topics: "Classes and objects, inheritance, polymorphism, exception handling" },
      { title: "APIs", topics: "JSON, calling web APIs with requests, building a simple REST API" },
      { title: "Automation", topics: "Files and folders, Excel and PDF tasks, email, web-scraping basics" },
      { title: "GUI", topics: "Desktop apps with Tkinter: forms, buttons, events and a database" },
      { title: "Project", topics: "A complete application combining GUI, database and automation" },
    ],
    accent: "spark",
  },
  {
    slug: "full-stack-web-development",
    legacyPaths: ["/course-web-development.html", "/courses/full-stack-web-development-course-in-kandivali"],
    title: "Full Stack Web Development",
    category: "Programming",
    tagline: "Design it, build it, put it live.",
    summary: "From your first web page to a live, database-driven app with login and an AI feature — in the stack you choose: Python, JavaScript / TypeScript or Java.",
    duration: "4 months",
    modules: [
      { title: "HTML & CSS", topics: "Page structure, forms, semantic HTML5, Flexbox and Grid" },
      { title: "JavaScript", topics: "Fundamentals, DOM, events and modern ES6+" },
      { title: "Backend in your track", topics: "Server-side programming, routing, sessions and MVC structure" },
      { title: "Databases", topics: "Database design, tables and relationships, SQL queries and joins" },
      { title: "APIs & authentication", topics: "REST APIs, sign-up and login, password hashing, sessions and tokens" },
      { title: "Deployment", topics: "Git and GitHub, hosting and automatic deploys" },
      { title: "AI for developers", topics: "Copilot, Claude and ChatGPT for coding, plus adding an AI chatbot to your app" },
      { title: "Capstone project", topics: "A live store, LMS, booking system or job portal for your GitHub portfolio" },
    ],
    tracks: [
      {
        id: "python",
        name: "Python ecosystem",
        summary: "Python on the server with Django and FastAPI, React on the front end.",
        stack: ["Python", "Django", "Django REST Framework", "FastAPI", "React", "SQL"],
        phases: ["Web foundations", "Python programming", "Backend with Django", "APIs & security", "Frontend with React", "Integration & deployment", "AI, capstone & career"],
      },
      {
        id: "js-ts",
        name: "JavaScript / TypeScript",
        summary: "One language from browser to server: React and Next.js up front, Node.js and Express behind.",
        stack: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express"],
        phases: ["Web foundations", "Modern JS & TypeScript", "Frontend: React & Next.js", "Backend: Node.js & Express", "Full stack integration", "Deployment & DevOps", "AI, capstone & career"],
      },
      {
        id: "java",
        name: "Java",
        summary: "Java on the server with Spring Boot and MySQL.",
        stack: ["Java", "Spring Boot", "MySQL"],
        phases: [], // TODO: no detailed Java-track syllabus yet
      },
    ],
    accent: "ink",
  },
  {
    slug: "core-java",
    legacyPaths: ["/course-core-java.html", "/courses/core-java-course-in-kandivali"],
    title: "Java Programming",
    category: "Programming",
    tagline: "A strong coding foundation for college and placements.",
    summary: "Java, the language behind most college syllabi and campus placements, plus AI coding tools used the right way: to understand, debug and speed up your own code.",
    duration: "3–4 months",
    modules: [
      { title: "Java basics", topics: "JDK setup, data types, operators, conditions" },
      { title: "OOP", topics: "Classes and objects, constructors, inheritance, polymorphism" },
      { title: "Exception handling", topics: "try-catch-finally and custom exceptions" },
      { title: "Collections", topics: "List, Set, Map and ArrayList" },
      { title: "File handling", topics: "Reading and writing text files, streams, serialization" },
      { title: "AI tools", topics: "ChatGPT and AI code assistants to explain, generate and debug code" },
      { title: "Mini project", topics: "A console application such as a student or library management system" },
    ],
    accent: "ink",
  },
  {
    slug: "advanced-excel-with-ai",
    legacyPaths: ["/advanced-excel-with-ai-course/", "/courses/advanced-excel-with-ai-course-in-kandivali"],
    title: "Advanced Excel",
    category: "Office & Accounts",
    tagline: "From raw data to dashboards, with AI Copilot.",
    summary: "For people who know the basics: clean data, summarise it and present it as the monthly reports (MIS) and dashboards offices actually ask for.",
    duration: "2 months",
    modules: [
      { title: "Formulas and functions", topics: "IF and nested IF, VLOOKUP, XLOOKUP, INDEX-MATCH" },
      { title: "Data handling", topics: "Advanced sorting and filtering, data validation, conditional formatting" },
      { title: "Pivot tables", topics: "Pivot tables and charts, grouping, slicers, calculated fields" },
      { title: "MIS reports", topics: "Daily, weekly and monthly reports for sales, stock, attendance and accounts" },
      { title: "Dashboard", topics: "Interactive dashboards with charts, slicers and key figures on one screen" },
      { title: "Macros", topics: "Recording macros, assigning buttons, an introduction to VBA" },
      { title: "AI Copilot in Excel", topics: "Copilot to write formulas, clean data, suggest charts and spot trends" },
      { title: "Other AI and data tools", topics: "ChatGPT for formulas and VBA, Power Query, Flash Fill, Analyze Data" },
    ],
    accent: "brand",
  },
  {
    slug: "tally-gst-payroll",
    legacyPaths: ["/tally-course/", "/courses/tally-gst-course-in-kandivali"],
    title: "Tally Prime with GST & Payroll",
    category: "Office & Accounts",
    tagline: "Practical accounting on Tally Prime.",
    summary: "Work on sample company data from the first voucher to the final balance sheet, including GST invoices, returns and salary processing.",
    duration: "3 months",
    modules: [
      { title: "Accounting basics", topics: "Accounting principles, golden rules, ledgers and groups" },
      { title: "Tally Prime fundamentals", topics: "Company creation, masters, sales and purchase vouchers" },
      { title: "Inventory", topics: "Stock groups and items, units, godowns, purchase and sales orders" },
      { title: "GST", topics: "CGST / SGST / IGST, HSN codes, GST invoices" },
      { title: "Payroll", topics: "Employee masters, attendance, pay heads, salary processing" },
      { title: "Banking and reports", topics: "Bank reconciliation, TDS basics, trial balance, profit and loss" },
    ],
    accent: "brand",
  },
  {
    slug: "office-automation-with-ai",
    legacyPaths: ["/course-complete-computer.html", "/courses/office-automation-with-ai-course-in-kandivali"],
    title: "Basic Computer Course (MS Office)",
    shortTitle: "Basic Computer Course",
    category: "Office & Accounts",
    tagline: "Start your computer journey with confidence.",
    summary: "A first computer course: from switching on the computer to confident use of Word, Excel, PowerPoint, the internet and everyday AI tools.",
    duration: "2 months",
    modules: [
      { title: "Computer fundamentals", topics: "Parts of a computer, Windows, files and folders, keyboard and mouse" },
      { title: "MS Word", topics: "Typing and formatting, page setup, tables and pictures" },
      { title: "MS Excel", topics: "Entering data, basic formulas (SUM, AVERAGE, IF), sorting and filtering" },
      { title: "MS PowerPoint", topics: "Slides, themes and layouts, pictures and charts, animations" },
      { title: "Internet basics", topics: "Browsing, searching, email and safe use of the internet" },
      // From the old site's course page; the brochure (basic-computer-course) has no AI module yet.
      { title: "AI tools", topics: "ChatGPT, Canva and Copilot for everyday office work" },
    ],
    accent: "brand",
  },
  {
    slug: "graphic-design-video-editing",
    legacyPaths: ["/course-graphic-videoediting.html", "/courses/graphic-design-video-editing-course-in-kandivali"],
    title: "Graphic Design & Video Editing",
    category: "Creative",
    tagline: "Design and edit content people stop to watch.",
    summary: "A creative starter course: learn Canva, Photoshop and video editing, and produce ready-to-post work for social media, shops and events.",
    duration: "2 months",
    modules: [
      { title: "Design fundamentals", topics: "Colour, typography, layout and composition" },
      { title: "Canva", topics: "Social media posts, posters, invitations and brand kits" },
      { title: "Photoshop basics", topics: "Layers, selections, photo retouching, background removal" },
      { title: "Video editing basics", topics: "Timeline, cutting and trimming, transitions, text and titles" },
      { title: "Social media content", topics: "Reels, shorts and YouTube thumbnails" },
      { title: "Projects", topics: "Posters, visiting cards, a short promo video and a reel" },
    ],
    accent: "ink",
  },
  {
    slug: "graphic-design-video-editing-advanced",
    legacyPaths: [],
    title: "Advanced Graphic Design & Video Editing",
    shortTitle: "Advanced Design & Video Editing",
    category: "Creative",
    tagline: "Professional design, editing and motion graphics.",
    summary: "For those who know the basics and aim at studio, agency or freelance work: Illustrator, Premiere Pro, After Effects and AI tools, ending in a portfolio and showreel.",
    duration: "3 months",
    modules: [
      { title: "Advanced Photoshop", topics: "Photo manipulation, compositing, mockups, advanced retouching" },
      { title: "Illustrator / CorelDRAW", topics: "Logo design, vector illustration, brand identity" },
      { title: "Print design", topics: "Brochures, flex banners, packaging, print-ready files" },
      { title: "Premiere Pro", topics: "Multi-track editing, colour correction and grading, audio clean-up" },
      { title: "After Effects", topics: "Motion graphics, animated titles and logos, green screen, basic VFX" },
      { title: "AI tools", topics: "AI-assisted image and video generation and editing" },
      { title: "Portfolio", topics: "Showreel, online portfolio and freelancing guidance" },
    ],
    accent: "ink",
  },
  {
    slug: "kids-computer-course",
    legacyPaths: ["/course-child.html", "/courses/kids-computer-course-in-kandivali", "/courses/kids-coding-and-ai"],
    title: "Computer Course for Kids (Age 5–10)",
    shortTitle: "Computer Course for Kids",
    category: "Kids",
    tagline: "Learn computers the fun way. (Age 5–10)",
    summary: "A fun, interactive first computer course for kids: typing, Word, PowerPoint, Excel, Canva, safe internet and AI tools — every module ends with a hands-on activity.",
    duration: "1.5 months",
    modules: [
      { title: "Computer basics", topics: "Parts of a computer, starting and shutting down, mouse and keyboard practice" },
      { title: "Typing skills", topics: "Finger placement, home row keys, typing games and speed tests" },
      { title: "WordPad", topics: "Typing text, font, size and colour, saving files, writing a short story" },
      { title: "MS Word", topics: "Formatting, alignment, inserting images, a school project file" },
      { title: "MS PowerPoint", topics: "Slides with text and images, simple animations, a “Myself” slide show" },
      { title: "MS Excel", topics: "Rows, columns and cells, simple addition, a marks table" },
      { title: "Creative design", topics: "Canva posters and greeting cards with colours, shapes and text" },
      { title: "Fun internet basics", topics: "Safe browsing, educational content, searching fun facts on Google" },
      { title: "Digital safety", topics: "Keeping personal info private, safe passwords, unknown links, screen time" },
      { title: "AI tools for kids", topics: "ChatGPT and Canva AI to ask questions, learn and design — used safely" },
    ],
    accent: "brand",
  },
];

export const courseName = (c: Course) => c.shortTitle ?? c.title;

/** "Python Programming Course", but not "Basic Computer Course (MS Office) Course". */
export const courseHeadline = (c: Course) => (/\bcourse\b/i.test(c.title) ? c.title : `${c.title} Course`);

// Where students come from. The lab is in Kandivali West; these are real commute areas (western suburbs).
// Online batches are planned — flip `online.live` when they launch, and the site copy switches over.
export const reach = {
  lab: { area: "Kandivali West", city: "Mumbai", slug: "kandivali-west" },
  nearby: ["Borivali", "Malad", "Dahisar", "Goregaon", "Charkop", "Mira Road"],
  online: { live: false, label: "Live online batches — coming soon" },
} as const;

export const seo = {
  title: "Computer Courses in Kandivali West, Mumbai | NovaNxt Lab",
  description:
    "Hands-on AI, Python, web development, Excel, Tally, design and kids computer courses at NovaNxt Lab, Kandivali West, Mumbai. Book a free demo class today.",
  primaryKeywords: [
    "computer courses in Mumbai",
    "computer classes in Kandivali West",
    "computer courses in Kandivali",
    "computer institute in Kandivali",
    "computer classes near Borivali and Malad",
  ],
  courseKeywords: [
    "AI & ML course in Kandivali",
    "Generative AI course Mumbai",
    "Machine Learning course in Kandivali",
    "Python with AI course in Kandivali West",
    "Full Stack Development course in Kandivali",
    "Advanced Excel with AI course in Kandivali",
    "Tally Prime course in Kandivali West",
    "Tally classes in Kandivali",
    "Kids computer course in Kandivali West",
  ],
} as const;
