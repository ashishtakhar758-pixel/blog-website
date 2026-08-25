export type SiteNavigationItem = {
  label: string;
  href: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  date: string;
  readingTime: string;
  tags: string[];
  featured: boolean;
};
