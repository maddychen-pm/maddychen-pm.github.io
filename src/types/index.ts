// Shared TypeScript type definitions

export interface NavItem {
  label: string;
  path: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  repoUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  slug: string;
}
