/**
 * Central content source for the portfolio.
 * Keeping content here makes the site easy to update without touching UI code.
 */

export const profile = {
  name: "Reetika Yadav",
  firstName: "Reetika",
  role: "Computer Engineering Student",
  tagline: "Aspiring Data Analyst | Business Intelligence Enthusiast | Power BI Developer",
  intro:
    "I turn raw data into clear, decision-ready stories. Currently studying Computer Engineering while building hands-on expertise in analytics, dashboards, and business intelligence.",
  location: "India",
  email: "reetika.yadav@example.com",
  cgpa: "8.6 / 10",
  graduation: "Expected 2026",
  languages: ["English", "Hindi"],
  resumeUrl: "/resume.pdf",
  photo: "/profile.jpg",
  socials: {
    github: "https://github.com/reetikayadav",
    linkedin: "https://linkedin.com/in/reetikayadav",
  },
};

export const about = {
  summary: [
    "I'm a Computer Engineering student with a strong focus on data analytics and business intelligence. I enjoy the full journey of data, from extracting and cleaning it with SQL and Python, to modeling and visualizing insights in Power BI.",
    "My approach blends engineering rigor with a problem-solving mindset. I care about clean data, readable dashboards, and insights that people can actually act on. I'm continually learning, whether that's a new DAX pattern, a statistical method, or a better way to communicate results.",
  ],
  highlights: [
    "Computer Engineering",
    "Data Analytics",
    "Power BI",
    "Python",
    "SQL",
    "Business Intelligence",
    "Data Visualization",
    "Problem Solving",
  ],
};

export const stats = [
  { label: "Projects Built", value: "3+" },
  { label: "Certifications", value: "4" },
  { label: "Training Hours", value: "570+" },
  { label: "Hackathon Wins", value: "2" },
];

export type SkillCategory = {
  title: string;
  icon: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    skills: ["Python", "SQL", "MySQL", "PostgreSQL"],
  },
  {
    title: "Data Analytics",
    icon: "BarChart3",
    skills: ["Power BI", "Excel", "Power Query", "DAX", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "Database",
    icon: "Database",
    skills: ["SQL Server", "MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "MS Office"],
  },
  {
    title: "Soft Skills",
    icon: "Users",
    skills: ["Communication", "Leadership", "Presentation", "Critical Thinking", "Problem Solving", "Teamwork"],
  },
];

export type Project = {
  id: string;
  title: string;
  timeline: string;
  tech: string[];
  problem: string;
  solution: string;
  features: string[];
  impact: string;
  github: string;
  accent: "lavender" | "rose" | "violet";
  icon: string;
};

export const projects: Project[] = [
  {
    id: "blockchain-etl",
    title: "Blockchain Enabled ETL Based Inventory Analytics System",
    timeline: "2024",
    tech: ["Python", "SQL", "Power BI", "Blockchain", "ETL"],
    problem:
      "Traditional inventory systems suffer from data tampering, poor traceability, and fragmented reporting across warehouses, making analytics unreliable.",
    solution:
      "Designed an ETL pipeline that ingests inventory events, anchors immutable records on a blockchain ledger, and surfaces verified data in a Power BI analytics layer.",
    features: [
      "Automated ETL extraction and transformation of inventory records",
      "Tamper-evident storage using a blockchain ledger",
      "Real-time inventory KPIs and stock-movement dashboards",
      "Audit trail for every inventory transaction",
    ],
    impact:
      "Improved data trustworthiness and reduced reconciliation effort, giving stakeholders a single verified source of truth for inventory analytics.",
    github: "https://github.com/reetikayadav/blockchain-etl-inventory",
    accent: "lavender",
    icon: "Boxes",
  },
  {
    id: "credit-risk",
    title: "Credit Risk Assessment Dashboard",
    timeline: "2024",
    tech: ["Power BI", "SQL", "DAX", "Python"],
    problem:
      "Lenders needed a fast, visual way to assess borrower risk and monitor portfolio health instead of digging through static spreadsheets.",
    solution:
      "Built an interactive Power BI dashboard driven by a cleaned SQL dataset and DAX measures that score and segment borrowers by risk band.",
    features: [
      "Risk scoring and segmentation by demographic and financial factors",
      "Portfolio-level default probability and exposure metrics",
      "Drill-through pages for individual applicant analysis",
      "Dynamic DAX measures with what-if risk parameters",
    ],
    impact:
      "Enabled quicker, data-backed lending decisions and clearer visibility into high-risk segments across the portfolio.",
    github: "https://github.com/reetikayadav/credit-risk-dashboard",
    accent: "rose",
    icon: "ShieldCheck",
  },
  {
    id: "churn-analytics",
    title: "Banking Customer Churn Analytics",
    timeline: "2023",
    tech: ["Python", "Pandas", "Power BI", "SQL"],
    problem:
      "A bank was losing customers without understanding which segments were leaving or why, limiting proactive retention efforts.",
    solution:
      "Analyzed customer data with Python and Pandas to identify churn drivers, then visualized retention insights and cohort behavior in Power BI.",
    features: [
      "Exploratory data analysis of churn drivers",
      "Customer segmentation and cohort retention views",
      "Churn rate KPIs by product, tenure, and geography",
      "Actionable retention recommendations",
    ],
    impact:
      "Highlighted the top churn drivers and at-risk segments, providing a foundation for targeted retention campaigns.",
    github: "https://github.com/reetikayadav/banking-churn-analytics",
    accent: "violet",
    icon: "TrendingUp",
  },
];

export type Experience = {
  role: string;
  org: string;
  duration: string;
  responsibilities: string[];
  skills: string[];
};

export const experiences: Experience[] = [
  {
    role: "AI Business Intelligence Analyst",
    org: "PMKVY",
    duration: "570 Hour Program",
    responsibilities: [
      "Completed an intensive program focused on AI-driven business intelligence",
      "Built dashboards and reports translating data into business insights",
      "Applied statistical methods to analyze and interpret datasets",
    ],
    skills: ["Power BI", "SQL", "Python", "Business Intelligence", "Statistics"],
  },
  {
    role: "Graphic Design & Event Management Intern",
    org: "Happy Events",
    duration: "Internship",
    responsibilities: [
      "Designed event graphics and promotional assets",
      "Coordinated event logistics and on-ground management",
      "Collaborated with teams to deliver events on schedule",
    ],
    skills: ["Graphic Design", "Event Management", "Communication", "Teamwork"],
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  icon: string;
};

export const certifications: Certification[] = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    date: "2024",
    credentialUrl: "#",
    icon: "Coffee",
  },
  {
    title: "AI Business Intelligence Analyst",
    issuer: "PMKVY",
    date: "2024",
    credentialUrl: "#",
    icon: "Brain",
  },
  {
    title: "Web Design & Development",
    issuer: "NSDC",
    date: "2023",
    credentialUrl: "#",
    icon: "Globe",
  },
  {
    title: "Data Analytics Foundations",
    issuer: "Self-paced",
    date: "2023",
    credentialUrl: "#",
    icon: "BarChart3",
  },
];

export type Leadership = {
  role: string;
  org: string;
  description: string;
};

export const leadership: Leadership[] = [
  {
    role: "Training & Placement Coordinator",
    org: "College",
    description:
      "Coordinated placement activities, liaised with recruiters, and supported peers through the hiring process.",
  },
  {
    role: "Joint Outreach Secretary",
    org: "Student Body",
    description:
      "Led outreach initiatives, managed communications, and organized collaborative events.",
  },
  {
    role: "Green Club Event Manager",
    org: "Green Club",
    description:
      "Organized sustainability events, managed volunteers, and drove awareness campaigns.",
  },
];

export type Achievement = {
  title: string;
  event: string;
  rank: string;
  icon: string;
};

export const achievements: Achievement[] = [
  {
    title: "Winner",
    event: "KnowCode 3.0",
    rank: "1st Place",
    icon: "Trophy",
  },
  {
    title: "Finalist",
    event: "CodeRush 3.0",
    rank: "Finalist",
    icon: "Medal",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
