export type NavItem = {
  id: string;
  label: string;
};

export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  specialization: string[];
  yearsExperience: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsappHref: string;
  location: string;
  locationShort: string;
  relocation: string;
  linkedinUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  intro: string;
  siteDescription: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type ProfileFact = {
  label: string;
  value: string;
};

export type Summary = {
  lead: string;
  paragraphs: string[];
  aiNote: string;
};

export type Experience = {
  id: string;
  company: string;
  domain?: string;
  role: string;
  start: string;
  end: string;
  location: string;
  current?: boolean;
  /** Short, scannable headline taken directly from the responsibilities. */
  highlight: string;
  responsibilities: string[];
  tech: string[];
};

export type SkillIconName =
  | "code"
  | "layers"
  | "pen"
  | "palette"
  | "chart"
  | "box"
  | "gauge"
  | "wrench"
  | "sparkles";

export type SkillGroup = {
  id: string;
  title: string;
  icon: SkillIconName;
  /** Layout size in the 12-column bento grid. */
  span: 4 | 5 | 6 | 7 | 8 | 12;
  featured?: boolean;
  description?: string;
  skills: string[];
};

export type ProjectPreviewKind = "store" | "admin" | "analytics";

export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  preview: ProjectPreviewKind;
  tech: string[];
  demonstrates: string[];
};

export type Education = {
  degree: string;
  institution: string;
  start: string;
  end: string;
  location: string;
};

export type Certification = {
  id: string;
  title: string;
  provider: string;
  icon: "prompt" | "angular" | "react";
  /** Keywords taken from the course title. */
  topics: string[];
};
