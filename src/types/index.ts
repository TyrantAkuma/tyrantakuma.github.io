export interface ProjectMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  status: string;
  overview: string;
  architecture: {
    problem: string;
    solution: string;
    decisions: string[];
  };
  technologies: string[];
  metrics: ProjectMetric[];
  links: {
    github?: string;
    live?: string;
    patent?: string;
    paper?: string;
  };
  visual: {
    accentColor: string;
    blueprintDiagram: 'telecom-nonip' | 'network-log' | 'embedded-arduino' | 'risk-graph';
  };
}

export interface Experiment {
  id: string;
  index: string; // e.g., "EXP-01"
  name: string;
  domain: string;
  tagline: string;
  description: string;
  status: string;
  technologies: string[];
  telemetry: {
    metric: string;
    value: string;
    complexity?: string;
  };
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface CourseItem {
  name: string;
  issuer: string;
  category: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  title: string;
  headline: string;
  disciplines: string[];
  location: string;
  coordinates: string;
  statusMessage: string;
  academic: {
    institution: string;
    degree: string;
    focus: string;
    status: string;
  };
  manifesto: string[];
  skills: string[];
  courses: CourseItem[];
  socials: {
    label: string;
    url: string;
    handle: string;
  }[];
  contactEmail?: string;
  phone?: string;
}
