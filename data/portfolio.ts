export interface NavItem {
  number: string;
  label: string;
  href: string;
}

export interface ExpertiseArea {
  number: string;
  title: string;
  summary: string;
  detail: string;
  focusTags: string[];
}

export interface TechnicalSkill {
  name: string;
  level: string;
  category: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  statusOrScore: string;
  highlights: string[];
}

export interface RecognitionItem {
  id: string;
  type: "Achievement" | "Certification";
  badge: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  skillsOrContext: string[];
}

export const SITE_INFO = {
  brand: "KARTHIKEYAN®",
  fullName: "Karthikeyan R.",
  legalName: "Karthikeyan R",
  role: "Aspiring Data Engineer & Full Stack Developer",
  shortIntro:
    "Building my future through data, code and meaningful digital experiences.",
  location: "Coimbatore, Tamil Nadu, India",
  shortLocation: "Coimbatore, India",
  timezone: "Asia/Kolkata",
  email: "rkarthikeyan8822@gmail.com",
  phone: "+91 93630 11810",
  phoneHref: "tel:+919363011810",
  linkedin: "https://www.linkedin.com/in/rkarthikeyanramesh/",
  github: "https://github.com/Karthi8822-glitch",
  resumePath: "/documents/Karthikeyan-Resume.pdf",
  portraitPath: "/images/profile/portrait.webp",
  portfolioLabel: "PORTFOLIO",
  availability: "Open to internship opportunities",
  footerCopyright:
    "© KARTHIKEYAN® — Designed with purpose. Engineered for impact.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { number: "01", label: "Home", href: "/#home" },
  { number: "02", label: "About", href: "/#about" },
  { number: "03", label: "Expertise", href: "/#expertise" },
  { number: "04", label: "Projects", href: "/#projects" },
  { number: "05", label: "Education", href: "/#education" },
  { number: "06", label: "Achievements", href: "/#achievements" },
  { number: "07", label: "Contact", href: "/#contact" },
];

export const ABOUT_CONTENT = {
  sectionLabel: "01 / ABOUT ME",
  headlineLines: ["CURIOUS MIND.", "CREATIVE THINKER.", "FUTURE ENGINEER."],
  paragraphs: [
    "I'm Karthikeyan R., an Electronics and Communication Engineering student at SNS College of Technology, Coimbatore, with a growing passion for Data Engineering, Software Development and Full Stack Development.",
    "I have foundational knowledge of SQL, Python, C programming, Supabase and Git & GitHub. I enjoy exploring how technology can transform raw data into meaningful information and solve real-world problems.",
    "Through academic projects and continuous learning, I am developing my technical abilities while exploring databases, software systems and modern web experiences.",
    "I am looking for internship opportunities where I can contribute, learn from experienced professionals and grow as an engineer.",
  ],
  marqueeText: "LEARN — BUILD — INNOVATE — CREATE",
  languages: ["English (Fluent)", "Tamil (Fluent)", "Hindi"],
} as const;

export const EXPERTISE_CONTENT = {
  sectionLabel: "02 / EXPERTISE",
  headingLines: ["WHAT I'M", "BUILDING TOWARDS."],
  areas: [
    {
      number: "01",
      title: "Data Engineering",
      summary:
        "Exploring data processing, database systems, SQL and data engineering fundamentals.",
      detail:
        "Studying how structured data is modeled, stored, queried, and prepared for downstream analytics and real-world software applications.",
      focusTags: ["Data Engineering Fundamentals", "SQL Queries", "Relational Thinking"],
    },
    {
      number: "02",
      title: "Web Development",
      summary:
        "Building user-focused digital experiences and exploring modern web technologies.",
      detail:
        "Creating clean, responsive interfaces and structured project presentations with attention to clarity, accessibility, and practical usability.",
      focusTags: ["Responsive Interfaces", "User Flows", "Digital Product Design"],
    },
    {
      number: "03",
      title: "Software Development",
      summary:
        "Developing programming and problem-solving skills using Python and C.",
      detail:
        "Strengthening algorithmic reasoning, core data structures, and structured programming habits through academic coursework and hardware-software prototypes.",
      focusTags: ["Python", "C Programming", "Data Structures & Algorithms"],
    },
    {
      number: "04",
      title: "Database Systems",
      summary:
        "Learning relational databases, SQL queries and Supabase.",
      detail:
        "Practicing schema design, relational querying, and live telemetry data persistence using PostgreSQL-backed Supabase workflows.",
      focusTags: ["SQL", "Supabase", "Schema Design"],
    },
  ] satisfies ExpertiseArea[],
  confirmedSkills: [
    { name: "SQL", level: "Foundational Knowledge (Basic)", category: "Databases" },
    { name: "Python", level: "Foundational Knowledge (Basic)", category: "Programming" },
    { name: "C Programming", level: "Foundational Knowledge (Basic)", category: "Programming" },
    { name: "Supabase", level: "Foundational Knowledge (Basic)", category: "Backend / Data" },
    { name: "Git & GitHub", level: "Foundational Knowledge (Basic)", category: "Version Control" },
    {
      name: "Data Engineering Fundamentals",
      level: "Foundational Knowledge",
      category: "Core Focus",
    },
    {
      name: "Data Structures & Algorithms",
      level: "Foundational Knowledge (Basic)",
      category: "Problem Solving",
    },
  ] satisfies TechnicalSkill[],
} as const;

export const EDUCATION_CONTENT = {
  sectionLabel: "04 / EDUCATION",
  headingLines: ["THE LEARNING", "JOURNEY."],
  items: [
    {
      period: "2024 – 2028",
      degree: "Bachelor of Engineering",
      field: "Electronics and Communication Engineering",
      institution: "SNS College of Technology",
      location: "Coimbatore, Tamil Nadu",
      statusOrScore: "Status: Pursuing (Third-year student)",
      highlights: [
        "Building strong fundamentals in engineering, embedded systems, and structured problem-solving.",
        "Completed academic mini project work spanning assistive IoT hardware and telemetry systems (NEXUS).",
      ],
    },
    {
      period: "2024",
      degree: "Higher Secondary Certificate (XII) — Science",
      field: "Higher Secondary Education",
      institution: "Cambridge Matriculation Higher Secondary School",
      location: "Avinashi, Tamil Nadu",
      statusOrScore: "Percentage: 70%",
      highlights: [
        "Completed higher secondary studies with a focus on science and mathematics.",
      ],
    },
  ] satisfies EducationItem[],
} as const;

export const ACHIEVEMENTS_CONTENT = {
  sectionLabel: "05 / RECOGNITION",
  headingLines: ["MILESTONES", "ALONG THE WAY."],
  items: [
    {
      id: "techno-egenza-26",
      type: "Achievement",
      badge: "FIRST PLACE",
      title: "Paper Presentation Competition — Techno Egenza ’26",
      issuer: "CIET College",
      year: "3rd Year",
      description:
        "Secured First Place in the Paper Presentation Competition at Techno Egenza ’26, demonstrating strong research, technical knowledge, presentation, and communication skills.",
      skillsOrContext: ["Technical Research", "Public Speaking", "Structured Communication"],
    },
    {
      id: "azure-ai-fundamentals",
      type: "Certification",
      badge: "CERTIFIED",
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      year: "2025",
      description:
        "Completed foundational certification covering core Artificial Intelligence concepts, machine learning workloads, computer vision, and responsible AI principles on Microsoft Azure.",
      skillsOrContext: ["AI Concepts", "Machine Learning Workloads", "Cloud AI Fundamentals"],
    },
    {
      id: "ibm-enterprise-design-thinking",
      type: "Certification",
      badge: "CERTIFIED",
      title: "IBM: Enterprise Design Thinking",
      issuer: "IBM",
      year: "2024",
      description:
        "Learned human-centered design thinking methodologies focused on user empathy, problem framing, rapid ideation, and collaborative solution design.",
      skillsOrContext: ["User Empathy", "Problem Framing", "Iterative Prototyping"],
    },
  ] satisfies RecognitionItem[],
} as const;

export const CONTACT_CONTENT = {
  sectionLabel: "06 / CONTACT",
  headingLines: ["LET'S ENGINEER", "THE DIGITAL FUTURE."],
  paragraphs: [
    "Passionate about building scalable data systems, developing impactful web applications, and collaborating on innovative technology projects.",
    "Let's turn ideas into intelligent solutions and create meaningful digital experiences together.",
  ],
  ctaLabel: "GET IN TOUCH",
} as const;
