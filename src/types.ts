export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  date: string;
  overview: string;
  approach: string;
  stylesOrKeyFeatures: string[];
  isKeyFeatures: boolean; // if true, label is "Key Features", otherwise "Design Styles"
  outcome: string;
  primaryImage: string;
  additionalImages: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
}
