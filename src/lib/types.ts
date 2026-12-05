export type LinkItem = { kind: string; label: string; url: string };
export type Highlight = { value: string; label?: string };
export type Feature = { title?: string; text?: string };

export type Status = 'released' | 'beta' | 'in_development' | 'archived' | (string & {});

export type Company = {
  name: string;
  tagline?: string;
  about?: string[];
  email?: string;
  links: LinkItem[];
};

export type Project = {
  id: string;
  name: string;
  status: Status;
  tagline?: string;
  summary?: string;
  description?: string[];
  audience?: string;
  statusNote?: string;
  category?: string;
  tags: string[];
  license?: string;
  install?: string;
  links: LinkItem[];
  highlights: Highlight[];
  features: Feature[];
  image?: string;
  parent?: string;
  featured: boolean;
  updated?: string;
};

export type Site = { company: Company; projects: Project[] };
