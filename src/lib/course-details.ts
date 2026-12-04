// What each course page says beyond the syllabus: who it's for, what you can do after, projects and tools.
//
// SOURCE: the brochures in private/brochures, checked 2026-12-04 — "FOR" → idealFor, "AFTER THIS COURSE YOU CAN"
// → outcomes, projects from the "HANDS-ON PRACTICE" lines of the detailed syllabi (or the brochure where there is
// no detailed syllabus), tools as named in the brochure. Kids: the "Practical" lines of the kids curriculum.
// Rule: nothing here that the institute hasn't published (no placement %, salaries, job titles or batch sizes).

import type { Course } from "@/lib/brand";

export type CourseLevel = "Beginner" | "Beginner → Intermediate" | "Intermediate" | "Intermediate → Advanced" | "Ages 5–10";

export type CourseDetails = {
  level: CourseLevel;
  badge?: "Job-oriented" | "For kids" | "Level 2";
  idealFor: string[];
  outcomes: string[];
  projects: string[];
  tools: string[];
  /** "Put it to use" box (student / professional courses only): a skills line to copy onto a resume, and one
   *  concrete way to use the course at work or in your own business. Written from the course's own modules. */
  useIt?: { resume: string; work: string };
};

export const courseDetails: Record<Course["slug"], CourseDetails> = {
  "generative-ai": {
    level: "Beginner → Intermediate",
    idealFor: ["Students", "Working professionals", "Anyone who wants to build with AI"],
    outcomes: [
      "Use generative AI productively in study and work",
      "Build a chatbot or AI tool using model APIs",
      "Explain how modern AI systems work and where they fail",
    ],
    projects: [
      "Assistant that answers from your own documents",
      "Customer-support chatbot with a web interface",
      "Research agent that writes a sourced report",
      "Enquiry workflow that drafts replies and logs them to a sheet",
    ],
    tools: ["ChatGPT", "Gemini", "Claude", "Python", "AI model APIs", "Image, audio & video AI tools"],
    useIt: {
      resume: "Generative AI: prompt engineering, ChatGPT, Gemini and Claude, AI chatbots and document Q&A (RAG) built with Python and model APIs",
      work: "Draft marketing content, answer customer enquiries automatically and build a chatbot that replies from your own documents.",
    },
  },
  "ai-ml-robotics": {
    level: "Intermediate → Advanced",
    idealFor: ["Students interested in engineering", "Learners who enjoy maths and logic", "Future AI & robotics builders"],
    outcomes: [
      "Train and test machine-learning models",
      "Program robots with sensors and motors",
      "Combine AI and robotics in a working project",
    ],
    projects: ["Line-follower robot", "Obstacle-avoiding robot", "AI-powered robot capstone"],
    tools: ["Python", "NumPy & Pandas", "scikit-learn", "TensorFlow / PyTorch", "OpenCV", "Arduino", "Raspberry Pi"],
    useIt: {
      resume: "Machine learning with scikit-learn and TensorFlow / PyTorch, computer vision with OpenCV, simulated robotics with Arduino and Raspberry Pi",
      work: "Build prediction models from your business data, and prototype automation or smart-device ideas in simulation before buying hardware.",
    },
  },
  "python-with-ai": {
    level: "Beginner → Intermediate",
    idealFor: ["Students", "Working professionals", "Anyone starting to code"],
    outcomes: [
      "Write clean Python programs using OOP",
      "Automate routine computer and office tasks",
      "Build a desktop application and work with APIs",
    ],
    projects: [
      "Live weather and currency dashboard",
      "REST API for a task manager with login",
      "Daily Excel report, generated and emailed automatically",
      "Billing or student-management desktop app",
    ],
    tools: ["Python", "requests", "Tkinter", "SQL database", "JSON & REST APIs", "AI coding tools"],
    useIt: {
      resume: "Python: OOP, REST APIs, automation of files, Excel, PDF and email, Tkinter desktop applications",
      work: "Automate daily reports, emails and file work, and build small in-house tools such as a billing or inventory app.",
    },
  },
  "full-stack-web-development": {
    level: "Beginner → Intermediate",
    badge: "Job-oriented",
    idealFor: ["Students", "Career changers", "Aspiring freelancers"],
    outcomes: [
      "Build responsive websites from scratch",
      "Develop a database-driven web app with login",
      "Add AI features to your apps and code faster with AI assistants",
      "Show a live project and GitHub portfolio to employers",
    ],
    projects: [
      "Responsive personal portfolio",
      "E-commerce storefront with a cart",
      "Full-stack app with login, uploads and an admin panel",
      "AI chat assistant or content generator inside your app",
      "Live capstone: online store, LMS, booking system or job portal",
      "Live deploy with a custom domain",
    ],
    tools: ["HTML", "CSS", "JavaScript", "SQL", "Git & GitHub", "VS Code", "GitHub Copilot", "ChatGPT & Claude", "AI model APIs"],
    useIt: {
      resume: "Full stack web development: responsive frontends, REST APIs, authentication, SQL databases, deployment and AI features (your track's stack)",
      work: "Build and launch a website or web app for your own business or for freelance clients — with login, an admin panel and an AI assistant.",
    },
  },
  "core-java": {
    level: "Beginner → Intermediate",
    idealFor: ["Diploma students", "Degree students", "Engineering students"],
    outcomes: [
      "Write object-oriented programs in Java",
      "Solve college practical and placement coding questions",
      "Move on to advanced Java, Spring Boot or Android",
    ],
    projects: ["Student or library management system (console app)"],
    tools: ["Java (JDK)", "Collections framework", "ChatGPT", "AI code assistants"],
    useIt: {
      resume: "Core Java: OOP, exception handling, Collections framework, file handling and console applications",
      work: "Answer college practicals and placement coding rounds with confidence, and move on to Spring Boot or Android development.",
    },
  },
  "advanced-excel-with-ai": {
    level: "Intermediate",
    badge: "Job-oriented",
    idealFor: ["Office staff", "Accountants", "Graduates"],
    outcomes: [
      "Prepare MIS reports from raw data",
      "Build an interactive dashboard for management",
      "Automate repeated work with pivots and macros",
      "Use Copilot and AI tools to finish Excel work faster",
    ],
    projects: [
      "Sales analysis of 5,000+ rows by region and product",
      "Monthly MIS pack for a trading company",
      "One-screen sales dashboard with slicers and KPI cards",
      "One-click macro that formats and exports a report",
    ],
    tools: ["Excel", "Pivot tables", "Power Query", "Macros & VBA", "Copilot", "ChatGPT"],
    useIt: {
      resume: "Advanced Excel: XLOOKUP, INDEX-MATCH, pivot tables, MIS reports, dashboards, macros / VBA and Copilot",
      work: "Turn sales, stock and attendance data into monthly MIS reports and a one-screen dashboard for faster decisions.",
    },
  },
  "tally-gst-payroll": {
    level: "Beginner → Intermediate",
    badge: "Job-oriented",
    idealFor: ["Commerce students", "Accountants", "Shop owners"],
    outcomes: [
      "Maintain the full books of a business in Tally Prime",
      "Prepare GST invoices and return reports",
      "Process salaries and generate payslips",
    ],
    projects: ["Sample company books, first voucher to balance sheet", "GST invoices and return reports", "Salary processing and payslips"],
    tools: ["Tally Prime", "GST", "Payroll", "TDS"],
    useIt: {
      resume: "Tally Prime: complete books of accounts, GST invoicing and returns, payroll, TDS basics and bank reconciliation",
      work: "Keep your own shop's or firm's books, raise GST invoices and run payroll yourself instead of outsourcing it.",
    },
  },
  "office-automation-with-ai": {
    level: "Beginner",
    idealFor: ["School students (age 9+)", "Homemakers", "Job seekers"],
    outcomes: [
      "Prepare letters, resumes and reports in Word",
      "Maintain simple records and calculations in Excel",
      "Create and deliver a presentation in PowerPoint",
    ],
    projects: [],
    tools: ["Windows", "MS Word", "MS Excel", "MS PowerPoint", "Email", "ChatGPT", "Canva", "Copilot"],
    useIt: {
      resume: "Computer skills: MS Word, Excel, PowerPoint, internet and email, AI tools (ChatGPT, Copilot)",
      work: "Make your own letters, bills, simple records and presentations for your shop, office or home.",
    },
  },
  "graphic-design-video-editing": {
    level: "Beginner",
    idealFor: ["Beginners", "Content creators", "Small-business owners"],
    outcomes: [
      "Design posters, banners and social media posts",
      "Edit short videos and reels with music and titles",
      "Start taking small design and editing jobs",
    ],
    projects: ["Posters", "Visiting cards", "Short promo video", "Reel"],
    tools: ["Canva", "Photoshop", "Video editor"],
    useIt: {
      resume: "Graphic design and video editing: Canva, Photoshop, reels, shorts and YouTube thumbnails — with a portfolio of your work",
      work: "Design your own posts, posters and visiting cards and edit reels for your business, or take small design and editing jobs.",
    },
  },
  "graphic-design-video-editing-advanced": {
    level: "Intermediate → Advanced",
    badge: "Level 2",
    idealFor: ["Students who know the basics", "Aspiring studio & agency designers", "Freelancers"],
    outcomes: [
      "Create a complete brand identity for a client",
      "Produce professional videos with motion graphics",
      "Present a portfolio and showreel to clients and employers",
    ],
    projects: ["Client brand identity", "Print-ready brochure and packaging", "Showreel", "Online portfolio"],
    tools: ["Photoshop", "Illustrator", "CorelDRAW", "Premiere Pro", "After Effects", "AI image & video tools"],
    useIt: {
      resume: "Photoshop, Illustrator / CorelDRAW, Premiere Pro, After Effects and motion graphics — showreel and online portfolio",
      work: "Offer brand identity, print design and video editing to clients as a freelancer or for a studio.",
    },
  },
  "kids-computer-course": {
    level: "Ages 5–10",
    badge: "For kids",
    idealFor: ["Children aged 5–10", "First-time young learners", "Parents who want screen time to count"],
    outcomes: [
      "Use the computer, mouse and keyboard confidently",
      "Type faster and create simple documents",
      "Make presentations, simple Excel tables and Canva posters",
      "Use the internet and AI tools safely for school work",
    ],
    projects: ["A short story in WordPad", "School project file with images", "“Myself” or “My School” slide show", "Marks table in Excel", "Birthday card or poster in Canva", "A story written with AI, plus a poster"],
    tools: ["Windows", "WordPad", "MS Word", "MS PowerPoint", "MS Excel", "Canva", "ChatGPT", "Google"],
  },
};
