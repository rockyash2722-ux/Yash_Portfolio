export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  problem?: string;
  technologies: string[];
  features?: string[];
  github?: string;
  liveDemo?: string;
  image?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  period: string;
  currentYear?: string;
  score?: string;
  description?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  description?: string;
  available: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  year: string;
  certificateUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization?: string;
  year?: string;
  description?: string;
}

export interface CodingProfile {
  platform: string;
  url?: string;
  username?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
}

export const portfolio = {
  name: "Yash Chaudhary",
  role: "B.Tech CSE AI-ML Student",
  tagline: "Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, building practical programming and database foundations while preparing for internships.",
  email: "yashchaudhary2726@gmail.com",
  location: "",
  phone: "",
  resumeUrl: "", // When a real resume file/URL is added, the download button will activate automatically
  about: {
    heading: "Building foundations in AI, Machine Learning & Modern Computing",
    bio: [
      "I am a 2nd-year B.Tech student in Computer Science & Engineering with a specialization in Artificial Intelligence and Machine Learning at GLA University.",
      "Currently, I am actively developing my technical capabilities across programming, web interfaces, and databases while learning core computer science and AI/ML principles.",
      "My immediate goal is to strengthen my practical problem-solving skills, build rigorous software projects, and prepare for competitive internships and future placement opportunities."
    ],
    highlights: [
      { label: "Degree Program", value: "B.Tech CSE (AI & ML)" },
      { label: "Current Status", value: "2nd Year Undergraduate" },
      { label: "Institution", value: "GLA University" },
      { label: "Academic Standing", value: "70% Current Aggregate" }
    ]
  },
  education: [
    {
      id: "edu-1",
      institution: "GLA University",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science & Engineering — Artificial Intelligence & Machine Learning",
      period: "2025 — 2029",
      currentYear: "2nd Year",
      score: "70%",
      description: "Undergraduate curriculum covering computer science fundamentals, object-oriented paradigms, data structures, database management systems, and introductory artificial intelligence & machine learning concepts."
    },
    {
      id: "edu-2",
      institution: "Vidya Sagar Academy, Raya",
      degree: "Senior Secondary (Class XII)",
      field: "Higher Secondary Education",
      period: "Completed",
      score: undefined, // Explicitly not provided
      description: "Completed higher secondary curriculum with focused coursework in science and mathematics."
    },
    {
      id: "edu-3",
      institution: "BLS International School, Hathras",
      degree: "Secondary School (Class X)",
      field: "Secondary Education",
      period: "Completed",
      score: undefined, // Explicitly not provided
      description: "Completed secondary education foundation in general sciences, mathematics, and computer literacy."
    }
  ] as EducationItem[],
  skills: {
    programming: ["Python"],
    frontend: ["HTML"],
    databases: ["MySQL"],
    aiMl: [] as string[],
    backend: [] as string[],
    tools: [] as string[],
    cloud: [] as string[],
  },
  // Future-ready sections: add items to render them dynamically
  projects: [] as ProjectItem[],
  experiences: [] as ExperienceItem[],
  certifications: [] as CertificationItem[],
  achievements: [] as AchievementItem[],
  codingProfiles: [
    { platform: "GitHub", url: "" },
    { platform: "LinkedIn", url: "" },
    { platform: "LeetCode", url: "" },
    { platform: "HackerRank", url: "" },
    { platform: "GeeksforGeeks", url: "" },
    { platform: "CodeChef", url: "" },
  ] as CodingProfile[],
};
