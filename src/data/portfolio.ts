import type {
  Certification,
  Education,
  Experience,
  NavItem,
  Profile,
  ProfileFact,
  Project,
  SkillGroup,
  Stat,
  Summary,
} from "@/types/portfolio";

export const profile: Profile = {
  name: "Sapan Shah",
  firstName: "Sapan",
  lastName: "Shah",
  initials: "SS",
  title: "Senior Frontend Developer",
  specialization: ["UI/UX", "Angular", "React.js", "Next.js", "TypeScript", "HTML/CSS"],
  yearsExperience: "13+",
  email: "sapangshah@gmail.com",
  phone: "+91 9904167154",
  phoneHref: "tel:+919904167154",
  whatsappHref: "https://wa.me/919904167154",
  location: "Ahmedabad, Gujarat, India",
  locationShort: "Ahmedabad, India",
  relocation: "Ready to Relocate",
  linkedinUrl: "https://www.linkedin.com/in/sapangshah/",
  resumeUrl: "/Sapan_Shah_Resume_FE.pdf",
  resumeFileName: "Sapan_Shah_Resume_FE.pdf",
  intro:
    "13+ years of crafting polished UI/UX and building scalable, responsive, high-performance web applications with Angular, React.js and Next.js — from enterprise platforms to AI-powered dashboards.",
  siteDescription:
    "Sapan Shah is a Senior Frontend Developer and UI/UX specialist with 13+ years of experience building scalable, high-performance web applications with Angular, React.js, Next.js, TypeScript and pixel-perfect HTML/CSS. Based in Ahmedabad, India and ready to relocate.",
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const summary: Summary = {
  lead: "Senior Frontend Developer with 13+ years of experience building scalable, responsive, and high-performance web applications.",
  paragraphs: [
    "UI development is my core skill: I turn designs into clean, accessible, pixel-perfect interfaces and care about the UI/UX details that make products feel effortless to use.",
    "Strong experience in frontend architecture, reusable components, responsive UI development, performance optimization, and maintainable frontend solutions.",
    "Experienced in developing enterprise applications, SaaS platforms, admin dashboards, AI-powered dashboards, and data visualization interfaces.",
    "Hands-on experience with Angular, React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, and modern frontend technologies.",
  ],
  aiNote:
    "Experienced in using AI-assisted development tools such as Cursor, GitHub Copilot, Antigravity, and Claude to improve development productivity, code quality, debugging, and optimization.",
};

export const stats: Stat[] = [
  { value: "13+", label: "Years of Experience" },
  { value: "25+", label: "Products & Enterprise Solutions" },
  { value: "200+", label: "Projects Delivered" },
  { value: "6", label: "Unique Companies" },
];

export const profileFacts: ProfileFact[] = [
  { label: "Location", value: "Ahmedabad, India" },
  { label: "Relocation", value: "Ready to Relocate" },
  { label: "Experience", value: "13+ Years" },
  { label: "Stack", value: "Angular / React / Next.js / TypeScript" },
  { label: "Focus", value: "UI/UX, Frontend Architecture & CI/CD" },
];

export const experiences: Experience[] = [
  {
    id: "nailbiter-2022",
    company: "Nailbiter Research Private Limited",
    role: "Senior Frontend Developer",
    start: "Jul 2022",
    end: "Present",
    location: "Ahmedabad, India",
    current: true,
    highlight: "20+ products and enterprise solutions",
    responsibilities: [
      "Worked across 20+ products and enterprise solutions.",
      "Developed frontend applications using Angular, React.js, Next.js, and TypeScript.",
      "Worked on frontend architecture and reusable component development.",
      "Participated in code reviews and maintained UI development standards.",
      "Developed admin dashboards, AI dashboards, and data visualization interfaces.",
      "Built responsive, pixel-perfect UI/UX using Tailwind CSS, Bootstrap, SCSS, HTML, and CSS.",
      "Integrated REST APIs.",
      "Worked with CI/CD pipelines for build and deployment workflows.",
      "Focused on responsive design, accessibility, and performance.",
      "Used AI-assisted development tools to improve productivity and code quality.",
    ],
    tech: ["Angular", "React.js", "Next.js", "TypeScript", "Tailwind CSS", "Bootstrap", "SCSS", "REST APIs"],
  },
  {
    id: "investis",
    company: "Investis Digital India Private Limited",
    domain: "idx.inc",
    role: "Sr Web Producer",
    start: "Mar 2020",
    end: "Jul 2022",
    location: "Vadodara, India",
    highlight: "100+ projects for international clients",
    responsibilities: [
      "Worked on 100+ projects for international clients.",
      "Coordinated frontend/UI development activities.",
      "Converted PSD and Figma designs into pixel-perfect responsive interfaces.",
      "Worked with Drupal and semantic HTML.",
      "Focused on accessibility, including ARIA practices.",
    ],
    tech: ["Drupal", "Semantic HTML", "Figma", "PSD", "ARIA"],
  },
  {
    id: "global-gene",
    company: "Global Gene Corp Private Limited",
    domain: "anuva.bio",
    role: "Frontend Developer",
    start: "Feb 2018",
    end: "Mar 2020",
    location: "Ahmedabad, India",
    highlight: "Healthcare analytics applications",
    responsibilities: [
      "Developed Angular and React-based healthcare analytics applications.",
      "Worked on admin dashboards and data visualization.",
      "Developed charts, maps, tables, and notification interfaces.",
      "Used TypeScript and SCSS.",
      "Worked in an Agile development environment.",
    ],
    tech: ["Angular", "React", "TypeScript", "SCSS", "Agile"],
  },
  {
    id: "zestsp",
    company: "ZestSP Solutions Private Limited",
    role: "Senior Frontend Developer",
    start: "Apr 2017",
    end: "Feb 2018",
    location: "Ahmedabad, India",
    highlight: "Stylizer SharePoint product",
    responsibilities: [
      "Worked on the Stylizer SharePoint product.",
      "Developed reusable SharePoint Web Parts using React and TypeScript.",
      "Worked with Node.js.",
      "Used Webpack, Office Fabric UI, SASS, and LESS.",
    ],
    tech: ["React", "TypeScript", "SharePoint", "Node.js", "Webpack", "Office Fabric UI", "SASS", "LESS"],
  },
  {
    id: "nailbiter-2015",
    company: "Nailbiter Research Private Limited",
    role: "Senior Web Designer and Team Leader",
    start: "Aug 2015",
    end: "Apr 2017",
    location: "Ahmedabad, India",
    highlight: "GTmetrix score improved from 65 to 97",
    responsibilities: [
      "Converted PSD designs into responsive HTML interfaces.",
      "Developed dashboards and web application interfaces.",
      "Worked with Angular, React, Bootstrap, and jQuery.",
      "Improved website performance, including a GTmetrix score improvement from 65 to 97.",
      "Coordinated a small frontend team.",
    ],
    tech: ["Angular", "React", "Bootstrap", "jQuery", "GTmetrix"],
  },
  {
    id: "elegant-microweb",
    company: "Elegant Microweb Technologies Private Limited",
    role: "Web Designer",
    start: "Aug 2013",
    end: "Aug 2015",
    location: "Ahmedabad, India",
    highlight: "50+ e-commerce projects",
    responsibilities: [
      "Worked on 50+ e-commerce projects.",
      "Developed product pages, category pages, and business dashboards.",
      "Created responsive interfaces using HTML and CSS.",
      "Worked on charts and data visualization interfaces.",
    ],
    tech: ["HTML", "CSS", "E-commerce", "Data Visualization"],
  },
  {
    id: "iflair",
    company: "iFlair Web Technologies Private Limited",
    role: "Web Designer",
    start: "Jan 2012",
    end: "Jul 2013",
    location: "Ahmedabad, India",
    highlight: "100+ responsive websites",
    responsibilities: [
      "Developed 100+ responsive websites.",
      "Worked on 50+ custom WordPress websites.",
      "Worked on e-commerce websites.",
      "Used HTML, CSS, JavaScript, and jQuery.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "jQuery", "WordPress"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "code",
    span: 7,
    featured: true,
    description: "The core stack I build production interfaces with.",
    skills: ["Angular", "React.js", "Next.js", "TypeScript", "JavaScript ES6+", "RxJS"],
  },
  {
    id: "architecture",
    title: "Frontend Architecture",
    icon: "layers",
    span: 5,
    skills: ["Reusable Components", "Component Architecture", "Design Systems", "Component Libraries", "Code Reviews"],
  },
  {
    id: "design",
    title: "UI Development and UI/UX",
    icon: "pen",
    span: 4,
    skills: ["UI Development", "UI/UX Development", "User-Centered Design", "Wireframes", "PSD/Figma to HTML", "Pixel-Perfect Development"],
  },
  {
    id: "dashboards",
    title: "Dashboards and Data Visualization",
    icon: "chart",
    span: 4,
    skills: ["Admin Dashboards", "Charts and Graphs", "Maps", "Data Tables", "Data Visualization"],
  },
  {
    id: "platforms",
    title: "Frameworks and Platforms",
    icon: "box",
    span: 4,
    skills: ["React Native", "Ionic", "Drupal", "WordPress", "Shopify", "SharePoint"],
  },
  {
    id: "styling",
    title: "Styling and Responsive Development",
    icon: "palette",
    span: 6,
    skills: [
      "HTML5",
      "CSS3",
      "SCSS / SASS",
      "LESS",
      "Bootstrap",
      "Tailwind CSS",
      "Flexbox",
      "CSS Grid",
      "Responsive Design",
    ],
  },
  {
    id: "performance",
    title: "Performance and Quality",
    icon: "gauge",
    span: 6,
    skills: [
      "GTmetrix",
      "Google PageSpeed",
      "WCAG",
      "Cross-Browser Compatibility",
      "SEO Fundamentals",
      "Performance Optimization",
    ],
  },
  {
    id: "tools",
    title: "Tools and Workflow",
    icon: "wrench",
    span: 5,
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "SourceTree",
      "SVN",
      "Jira",
      "TargetProcess",
      "Agile Methodology",
      "CI/CD Pipelines",
      "Vercel Deployments",
    ],
  },
  {
    id: "ai",
    title: "AI-Assisted Development",
    icon: "sparkles",
    span: 7,
    featured: true,
    description: "Using AI tooling to move faster without lowering the quality bar.",
    skills: [
      "Cursor",
      "GitHub Copilot",
      "Antigravity",
      "Claude",
      "Prompt Engineering",
      "AI-Assisted Code Generation",
      "Debugging and Refactoring",
    ],
  },
];

export const projectDisclaimer =
  "These are self-directed demo concepts built to showcase UI design, frontend architecture and dashboard development. They are not client projects, and all data shown is illustrative sample content.";

export const projects: Project[] = [
  {
    id: "analytics",
    index: "01",
    title: "AI-Powered Analytics Dashboard",
    tagline: "Insights dashboard concept",
    description:
      "A modern analytics workspace with key metrics, trend charts, a traffic breakdown and an AI insight panel, driven by REST API data.",
    preview: "analytics",
    tech: ["React.js", "Next.js", "TypeScript", "REST APIs"],
    demonstrates: [
      "Data visualization with SVG charts",
      "Metric cards with inline trend sparklines",
      "API-driven dashboard architecture",
    ],
  },
  {
    id: "admin",
    index: "02",
    title: "Enterprise Admin Dashboard",
    tagline: "Admin console concept",
    description:
      "A structured enterprise console with sidebar navigation, summary cards, a data table and charting — built for dense, scannable information.",
    preview: "admin",
    tech: ["Angular", "TypeScript", "Bootstrap", "SCSS"],
    demonstrates: [
      "Sidebar and dashboard navigation patterns",
      "Summary cards, tables and charts in one layout",
      "SCSS-driven theming and spacing system",
    ],
  },
  {
    id: "storefront",
    index: "03",
    title: "Modern E-commerce Experience",
    tagline: "Storefront UI concept",
    description:
      "A clean, conversion-minded storefront with category navigation, a responsive product grid and clear price hierarchy.",
    preview: "store",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    demonstrates: [
      "Responsive product grid and category navigation",
      "Reusable product card components",
      "Clear visual hierarchy for pricing and actions",
    ],
  },
];

export const education: Education = {
  degree: "Bachelor's Degree",
  institution: "Gujarat University",
  start: "Jun 2004",
  end: "Jun 2007",
  location: "Ahmedabad, India",
};

export const certifications: Certification[] = [
  {
    id: "prompt-engineering",
    title: "Learn Prompt Engineering Course",
    provider: "Codecademy",
    icon: "prompt",
    topics: ["Prompt Engineering", "AI"],
  },
  {
    id: "angular-ai",
    title: "Angular Development with AI",
    provider: "Codecademy",
    icon: "angular",
    topics: ["Angular", "AI"],
  },
  {
    id: "advanced-react",
    title: "Learn Advanced React Course",
    provider: "Codecademy",
    icon: "react",
    topics: ["React.js", "Advanced"],
  },
];
