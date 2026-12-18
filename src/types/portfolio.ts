export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  type: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export type ProjectCategory =
  | "Personal Project"
  | "University Group Project"
  | "Internship Project"
  | "Web Application Project";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  projectType: string;
  featured: boolean;
  technologies: string[];
  keyFeatures?: string[];
  academicYear?: string;
  myContribution?: string;
  status?: "In Progress";
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  secondaryLinks?: ProjectLink[];
  accentFrom: string;
  accentTo: string;
}

export interface EducationItem {
  institution: string;
  shortName: string;
  qualification: string;
  period: string;
  focus: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  logoText: string;
  title: string;
  availability: string;
  educationShort: string;
  intro: string;
  aboutParagraphs: string[];
  email: string;
  cvUrl: string;
  github: string;
  linkedin: string;
  existingPortfolio: string;
}
