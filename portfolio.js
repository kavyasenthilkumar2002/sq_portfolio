import {
  Bug,
  ClipboardList,
  Database,
  FileCheck,
  FileText,
  FlaskConical,
  Globe,
  Network,
  ShieldCheck,
  TestTube2,
  Wrench,
} from "lucide-react";

export const personal = {
  name: "Kavya S",
  title: "Lead Software Quality",
  tagline: "Ensuring Software Quality Through Manual & Automation Testing",
  linkedin: "https://www.linkedin.com/in/kavyaa2002",
  github: "https://github.com/kavyasenthilkumar2002",
  email: "skavyasenthil2002@gmail.com",
  location: "Tamil Nadu, India",
  resumePath: "/Kavya_S%20resume.pdf",
  profileImage: "/profile.png",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "test-cases", label: "Test Cases" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const heroTechBadges = [
  "Selenium",
  "Java",
  "TestNG",
  "Postman",
  "SQL",
  "Jira",
  "GitHub",
];

export const typingRoles = [
  "Manual Testing",
  "Automation Testing",
  "API Testing",
  "Quality Assurance",
];

export const aboutContent = {
  summary:
    "Detail-oriented Lead Software Quality professional with hands-on experience across manual and automated testing. Skilled in designing test cases, executing regression suites, logging defects in JIRA, and validating applications using Selenium, Postman, and BrowserStack.",
  objective:
    "To contribute as a Lead Software Quality professional in a dynamic organization where I can apply testing expertise, automation skills, and an analytical mindset to improve product quality and deliver exceptional user experiences.",
  overview: [
    "Manual & functional testing across web applications",
    "Selenium + Java + TestNG automation frameworks",
    "Cross-browser testing with BrowserStack",
    "Defect tracking, test documentation & QA reporting",
  ],
  highlights: [
    { label: "MCA CGPA", value: "8.0" },
    { label: "B.Com CA CGPA", value: "8.3" },
    { label: "QA Experience", value: "Jan 2025 – July 2026" },
  ],
};

export const skillCategories = [
  {
    title: "Manual Testing",
    icon: TestTube2,
    skills: ["Functional Testing", "Regression Testing", "Smoke Testing", "Sanity Testing", "UAT"],
  },
  {
    title: "Automation Testing",
    icon: Globe,
    skills: ["Selenium", "TestNG", "Maven"],
  },
  {
    title: "Programming",
    icon: Database,
    skills: ["Java", "SQL"],
  },
  {
    title: "API Testing",
    icon: Network,
    skills: ["Postman", "REST API"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Jira", "GitHub", "Jenkins"],
  },
];

export const experience = [
  {
    company: "iCity Tech",
    role: "Lead Software Quality",
    timelineRole: "Lead Software Quality",
    duration: "Jan 2025 – July 2026",
    responsibilities: [
      "Executed manual and automated test cases for web application modules",
      "Logged and tracked defects in JIRA with clear reproduction steps",
      "Performed regression and smoke testing before release cycles",
      "Collaborated with developers to verify bug fixes and retest",
    ],
    technologies: ["Selenium", "Java", "TestNG", "JIRA", "BrowserStack"],
  },
  {
    company: "Velan Info Services Limited",
    role: "Software Development Intern",
    timelineRole: "QA Intern",
    duration: "Dec 2024 – Jan 2025",
    responsibilities: [
      "Supported SDLC activities with focus on code quality and validation",
      "Performed unit-level testing and SQL-based data verification",
      "Assisted in documentation and cross-functional team coordination",
      "Applied testing fundamentals during development workflows",
    ],
    technologies: ["Java", "SQL", "Manual Testing", "Git"],
  },
];

export const projects = [
  {
    title: "OrangeHRM – Manual Testing Project",
    description:
      "Comprehensive manual testing of OrangeHRM HR management modules including employee management, leave, and time tracking.",
    testingType: "Manual · Functional · Regression",
    tools: ["OrangeHRM", "JIRA", "Excel"],
    imageGradient: "from-orange-500/80 via-amber-500/60 to-yellow-600/40",
    github: "https://github.com/kavyasenthilkumar2002/orangehrm-manual-testing",
    demo: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    icon: TestTube2,
  },
  {
    title: "Selenium Automation Framework",
    description:
      "Complete Selenium automation framework with Java 17, TestNG, Maven, and POM for SauceDemo end-to-end scenarios.",
    testingType: "Automation · E2E · POM",
    tools: ["Java 17", "Selenium WebDriver", "TestNG", "Maven", "POM"],
    imageGradient: "from-violet-600/80 via-purple-500/60 to-fuchsia-500/40",
    github: "https://github.com/kavyasenthilkumar2002/selenium-java-automation-framework-saucedemo",
    demo: "https://www.saucedemo.com/",
    icon: Globe,
  },
  {
    title: "BrowserStack – Order Receipt Testing",
    description:
      "Cross-browser validation of order receipt flows ensuring consistent UI and functionality across devices and browsers.",
    testingType: "Cross-browser · UI Testing",
    tools: ["BrowserStack", "Chrome", "Safari", "Firefox"],
    imageGradient: "from-blue-600/80 via-indigo-500/60 to-violet-500/40",
    github: "https://github.com/kavyasenthilkumar2002/browserstack-cross-browser-testing",
    demo: "https://bstackdemo.com/signin?checkout=true",
    icon: FileCheck,
  },
  {
    title: "API Testing with Postman",
    description:
      "REST API testing for application endpoints covering status codes, response validation, and error scenarios.",
    testingType: "API · Integration",
    tools: ["Postman", "JSON", "JIRA"],
    imageGradient: "from-emerald-600/80 via-teal-500/60 to-cyan-500/40",
    github: personal.github,
    demo: null,
    icon: Network,
  },
  {
    title: "BrowserStack BugReport – Manual Testing",
    description:
      "Manual testing of BrowserStack bug report workflows with structured defect logging and environment verification.",
    testingType: "Manual · Exploratory",
    tools: ["BrowserStack", "JIRA", "Screenshot Tools"],
    imageGradient: "from-rose-600/80 via-red-500/60 to-orange-500/40",
    github: "https://github.com/kavyasenthilkumar2002/browserstack-cross-browser-testing",
    demo: "https://bstackdemo.com/",
    icon: Bug,
  },
  {
    title: "MyContactForm Automation Testing",
    description:
      "Automated the contact form functionality using Selenium, Java, TestNG, and Page Object Model.",
    testingType: "Automation · Functional · POM",
    tools: ["Selenium", "Java", "TestNG", "POM"],
    imageGradient: "from-sky-600/80 via-blue-500/60 to-indigo-500/40",
    github: "https://github.com/kavyasenthilkumar2002/contact-form-automation",
    demo: "https://www.mycontactform.com/samples.php",
    icon: FileCheck,
  },
  {
    title: "Guru99 Demo Site Testing",
    description:
      "Automated the Guru99 registration workflow using Selenium WebDriver with Java and TestNG.",
    testingType: "Automation · E2E · Regression",
    tools: ["Selenium WebDriver", "Java", "TestNG"],
    imageGradient: "from-pink-600/80 via-fuchsia-500/60 to-violet-500/40",
    github: "https://github.com/kavyasenthilkumar2002/guru-demo-site-testing",
    demo: "https://demo.guru99.com/test/newtours/register.php",
    icon: Globe,
  },
  {
    title: "Bus Onboarding System – Python",
    description:
      "Python-based bus onboarding system with passenger preference validation and operational data handling.",
    testingType: "Functional · Validation",
    tools: ["Python", "SQL", "Manual Testing"],
    imageGradient: "from-lime-600/80 via-green-500/60 to-emerald-500/40",
    github: personal.github,
    demo: null,
    icon: FlaskConical,
  },
];

export const certifications = [
  {
    title: "Software Testing",
    issuer: "Qtree Technology",
   
    url: "#",
    accent: "from-violet-500 to-purple-600",
  },
  {
    title: "Java Programming",
    issuer: "Great Learning",
    url: "#",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    title: "Introduction to SQL",
    issuer: "Certification Program",
    
    url: "#",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "Advanced Software Engineering",
    issuer: "CertifyTN",
    
    url: "#",
    accent: "from-amber-500 to-orange-600",
  },
  {
    title: "Microsoft AI Skill Challenge",
    issuer: "Microsoft",
    
    url: "#",
    accent: "from-sky-500 to-blue-600",
  },
  {
    title: "Python for Beginners",
    issuer: "Simplilearn",
    
    url: "#",
    accent: "from-pink-500 to-rose-600",
  },
];

export const testCaseShowcase = [
  {
    category: "Test Cases",
    title: "OrangeHRM Module Test Suite",
    description:
      "Detailed test cases covering login, employee CRUD, leave management, and admin workflows.",
    icon: ClipboardList,
    iconBg: "bg-[#8B5CF6]/15",
    iconColor: "text-[#A855F7]",
    categoryColor: "text-[#A855F7]",
  },
  {
    category: "Test Scenarios",
    title: "BrowserStack Cross-Browser Scenarios",
    description:
      "End-to-end scenarios for order receipt, bug report, and responsive UI validation across browsers.",
    icon: FileText,
    iconBg: "bg-sky-500/15",
    iconColor: "text-sky-400",
    categoryColor: "text-sky-400",
  },
  {
    category: "Bug Reports",
    title: "Defect Documentation",
    description:
      "Structured bug reports with steps to reproduce, screenshots, severity, priority, and environment details.",
    icon: Bug,
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    categoryColor: "text-rose-400",
  },
  {
    category: "QA Documentation",
    title: "Test Plans & RTM",
    description:
      "Test plans, traceability matrices, test summary reports, and release sign-off documentation.",
    icon: ShieldCheck,
    iconBg: "bg-indigo-500/15",
    iconColor: "text-indigo-400",
    categoryColor: "text-indigo-400",
  },
];

// Legacy exports for any remaining references
export const skills = skillCategories.flatMap((cat) =>
  cat.skills.map((name) => ({ name, icon: cat.icon }))
);
