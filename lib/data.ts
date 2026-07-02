/**
 * Central content source for the portfolio.
 * Keeping content here makes the site easy to update without touching UI code.
 */

export const profile = {
  name: "Reetika Yadav",
  fullName: "Reetika Akhilesh Yadav",
  firstName: "Reetika",
  role: "Computer Engineering Student",
  tagline: "Aspiring Data Analyst | Business Intelligence Enthusiast | Power BI Developer",
  intro:
    "I turn raw data into clear, decision-ready stories. Currently pursuing Computer Engineering at Thakur College of Engineering & Technology while building hands-on expertise in analytics, dashboards, and business intelligence.",
  location: "Mumbai, Maharashtra",
  email: "reetikawork1@gmail.com",
  phone: "+91 74003 35601",
  college: "Thakur College of Engineering & Technology",
  degree: "B.E. Computer Engineering",
  cgpa: "9.4 / 10",
  graduation: "Expected 2027",
  languages: ["English", "Hindi", "Marathi"],
  resumeUrl: "/resume.pdf",
  // Replace with a real photo at /public/profile.jpg and update this path.
  photo: "/profile.svg",
  socials: {
    github: "https://github.com/reetika0104",
    linkedin: "https://www.linkedin.com/in/reetika-yadav-a38979327",
    pinterest: "https://www.pinterest.com/reetikay101/_created",
  },
};

export const education = [
  {
    degree: "B.E. Computer Engineering",
    institution: "Thakur College of Engineering & Technology",
    location: "Mumbai, India",
    period: "2023 - 2027",
    score: "CGPA 9.4 / 10",
  },
  {
    degree: "Higher Secondary Certificate (H.S.C)",
    institution: "Thakur College of Science & Commerce",
    location: "Mumbai, India",
    period: "2023",
    score: "",
  },
  {
    degree: "Secondary School Certificate (S.S.C)",
    institution: "St. John's High School",
    location: "Mumbai, India",
    period: "2021",
    score: "",
  },
];

export const about = {
  summary: [
    "I'm a Computer Engineering student at Thakur College of Engineering & Technology with a strong focus on data analytics and business intelligence. I enjoy the full journey of data, from extracting and cleaning it with SQL and Python, to modeling and visualizing insights in Power BI.",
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
    "EDA",
    "KPI Reporting",
    "Problem Solving",
  ],
};

export const stats = [
  { label: "CGPA", value: "9.4" },
  { label: "Projects Built", value: "3+" },
  { label: "Certifications", value: "5+" },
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
    skills: ["Python", "SQL"],
  },
  {
    title: "Data Analytics & BI",
    icon: "BarChart3",
    skills: ["Power BI", "Tableau", "Excel", "Power Query", "DAX", "KPI Reporting", "EDA", "Statistical Analysis"],
  },
  {
    title: "Python Libraries",
    icon: "LineChart",
    skills: ["Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "Databases",
    icon: "Database",
    skills: ["MySQL", "PostgreSQL", "Microsoft SQL Server"],
  },
  {
    title: "Tools & Platforms",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "MS Office", "Linux"],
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
  image: string;
};

export const projects: Project[] = [
  {
    id: "blockchain-etl",
    title: "Blockchain Enabled ETL Based Inventory Analytics System",
    timeline: "Mar 2026 - Present",
    tech: ["Python", "SQL", "Pandas", "Power BI", "Blockchain", "ETL"],
    problem:
      "Traditional inventory systems suffer from data tampering, poor traceability, and fragmented reporting across warehouses, making analytics unreliable.",
    solution:
      "Developing a blockchain-enabled inventory analytics system for transparent, tamper-proof tracking. Built ETL pipelines with Python, Pandas, and SQL to extract, clean, transform, and load inventory data for reporting.",
    features: [
      "Automated ETL extraction, cleaning, and transformation of inventory records",
      "Tamper-proof storage using a blockchain ledger",
      "Power BI dashboards for stock levels, transaction trends, and low-stock alerts",
      "Inventory movement and supply chain KPI monitoring",
    ],
    impact:
      "Delivers a single, verified source of truth for inventory analytics, improving data trustworthiness and reducing reconciliation effort.",
    github: "https://github.com/reetika0104",
    accent: "lavender",
    icon: "Boxes",
    image: "/projects/blockchain-etl.svg",
  },
  {
    id: "credit-risk",
    title: "Credit Risk Assessment Dashboard",
    timeline: "Aug 2025 - Nov 2025",
    tech: ["Python", "SQL", "Power BI", "Pandas", "Statistics"],
    problem:
      "Lenders needed a fast, visual way to evaluate loan applicants and identify high-risk customer segments instead of digging through static spreadsheets.",
    solution:
      "Built a credit risk analytics dashboard using Python, Pandas, and SQL for data cleaning, EDA, and risk segmentation across income, credit score, loan amount, repayment history, and debt-to-income ratio.",
    features: [
      "Risk segmentation across income, credit score, and debt-to-income ratio",
      "Approval trend and default risk indicator tracking",
      "Interactive Power BI dashboards for applicant profiles and lending KPIs",
      "Drill-through analysis of high-risk customer segments",
    ],
    impact:
      "Enabled quicker, data-backed lending decisions and clearer visibility into high-risk segments across the portfolio.",
    github: "https://github.com/reetika0104",
    accent: "rose",
    icon: "ShieldCheck",
    image: "/projects/credit-risk.svg",
  },
  {
    id: "churn-analytics",
    title: "Banking Customer Churn Analytics",
    timeline: "Jan 2025 - Jun 2025",
    tech: ["Python", "SQL", "Power BI", "Pandas", "Statistics"],
    problem:
      "A bank was losing customers without understanding which segments were leaving or why, limiting proactive retention efforts.",
    solution:
      "Analyzed 10,000+ banking customer records with Python, Pandas, and SQL to identify churn patterns, high-risk segments, and key retention factors, then visualized insights in Power BI.",
    features: [
      "EDA and customer segmentation on 10,000+ records",
      "Churn rate tracking by demographics and account activity",
      "Cohort and retention opportunity analysis",
      "Power BI dashboards highlighting at-risk segments",
    ],
    impact:
      "Surfaced the top churn drivers and at-risk segments, providing a foundation for targeted retention campaigns.",
    github: "https://github.com/reetika0104",
    accent: "violet",
    icon: "TrendingUp",
    image: "/projects/churn-analytics.svg",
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
    role: "Graphic Design & Event Management Intern",
    org: "Happy Events",
    duration: "Dec 2025 - Jan 2026",
    responsibilities: [
      "Collaborated with clients to understand requirements and deliver structured visual concepts",
      "Designed event graphics and promotional assets",
      "Improved communication and project coordination skills through hands-on delivery",
    ],
    skills: ["Graphic Design", "Event Management", "Communication", "Teamwork"],
  },
  {
    role: "PMKVY Internship (Power BI / Business Intelligence)",
    org: "Pradhan Mantri Kaushal Vikas Yojana",
    duration: "Jan 2025 - Apr 2025",
    responsibilities: [
      "Worked on real-time data analysis projects using Microsoft Power BI under a government upskilling initiative",
      "Cleaned, transformed, and visualized datasets to identify trends and generate actionable insights",
      "Built interactive dashboards with charts, slicers, filters, and KPI cards to support reporting and decision-making",
    ],
    skills: ["Power BI", "SQL", "Data Analysis", "Business Intelligence", "Statistics"],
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
    title: "AI Business Intelligence Analyst",
    issuer: "PMKVY - Skill India",
    date: "2025",
    credentialUrl: "/certificates/pmkvy-bi.pdf",
    icon: "Brain",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    date: "2024",
    credentialUrl: "/certificates/java-nptel.jpeg",
    icon: "Coffee",
  },
  {
    title: "Web Design & Development",
    issuer: "NSDC - Skill India",
    date: "2023",
    credentialUrl: "/certificates/web-design-nsdc.jpeg",
    icon: "Globe",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "2024",
    credentialUrl: "/certificates/hackerrank-sql.jpeg",
    icon: "Terminal",
  },
  {
    title: "Business Communication",
    issuer: "HP LIFE",
    date: "2024",
    credentialUrl: "/certificates/hp-life-comm.jpeg",
    icon: "MessagesSquare",
  },
  {
    title: "GenAI Hackathon",
    issuer: "GenAI",
    date: "2024",
    credentialUrl: "/certificates/genai-hackathon.jpeg",
    icon: "Sparkles",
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
    org: "Thakur College of Engineering & Technology",
    description:
      "Act as a bridge between students and the T&P Cell by sharing placement updates, coordinating drives, and supporting peers in resume building, aptitude preparation, and career opportunities. (2023 - 2027)",
  },
  {
    role: "Joint Outreach Secretary",
    org: "TSDW - TCET",
    description:
      "Managed outreach activities, coordinated with student committees, and promoted intercollegiate collaboration, enhancing leadership, communication, and organizational skills. (2025 - 2026)",
  },
  {
    role: "Event Manager",
    org: "TCET's Green Club",
    description:
      "Organized and led sustainability-driven events and campaigns including beach clean-up drives, documentary screenings, school visits, and plantation activities, promoting teamwork and environmental awareness. (2024 - 2025)",
  },
];

export type Achievement = {
  title: string;
  event: string;
  rank: string;
  icon: string;
  credentialUrl?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Winner - KnowCode 3.0",
    event: "KJ Somaiya Hackathon",
    rank: "1st Place",
    icon: "Trophy",
    credentialUrl: "/certificates/knowcode.jpeg",
  },
  {
    title: "Finalist - CodeRush 3.0",
    event: "YCCE",
    rank: "Finalist",
    icon: "Medal",
    credentialUrl: "/certificates/coderush.jpeg",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Guestbook", href: "#guestbook" },
  { label: "Contact", href: "#contact" },
];
