// Content interfaces — one per Markdown content type.
// Generated data lives in content.json (do not edit by hand).

export interface Job {
  title: string;
  company: string;
  range: string;
  url: string;
  date: string;
  html: string;
}

export interface FeaturedProject {
  order: number;
  title: string;
  cover: string;
  tech: string[];
  github: string;
  external: string;
  cta: string;
  html: string;
}

export interface Project {
  date: string;
  title: string;
  tech: string[];
  github: string;
  external: string;
  company: string;
  ios: string;
  android: string;
  showInProjects: boolean;
  html: string;
}

export interface Post {
  title: string;
  description: string;
  date: string;
  slug: string;
  tags: string[];
  html: string;
}

export interface Tag {
  name: string;
  slug: string;
  count: number;
}

export interface ContentData {
  jobs: Job[];
  featured: FeaturedProject[];
  projects: Project[];
  posts: Post[];
  tags: Tag[];
}
