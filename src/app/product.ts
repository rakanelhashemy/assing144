
export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export type Category = | "إضاءة" | "بورتريه"| "مناظر طبيعية"| "تقنيات"| "معدات" |"الكل";

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export interface SocialLinks {
  twitter: string;
  github: string;
  linkedin: string;
  youtube: string;
}

export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  social: SocialLinks;
}