export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: User;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  readTime: number;
  likes: number;
  bookmarked: boolean;
  featured: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface BlogState {
  posts: BlogPost[];
  currentPost: BlogPost | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCategory: string;
  page: number;
  hasMore: boolean;
}

export interface UIState {
  theme: "light" | "dark";
  sidebarOpen: boolean;
}

export type PostFormData = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  coverImage: string;
  featured: boolean;
};
