import { BlogPost, User } from "@/types";

export const mockUser: User = {
  id: "1",
  name: "Alexandra Chen",
  email: "alex@inkwell.dev",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  bio: "Writer, developer, and design enthusiast. I write about technology, creativity, and the intersection of both.",
};

const authors: User[] = [
  mockUser,
  {
    id: "2",
    name: "Marcus Rivera",
    email: "marcus@inkwell.dev",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    bio: "Full-stack developer passionate about open source.",
  },
  {
    id: "3",
    name: "Sofia Nakamura",
    email: "sofia@inkwell.dev",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    bio: "UX researcher and design systems advocate.",
  },
];

const categories = ["Technology", "Design", "Development", "Productivity", "Career", "Open Source"];

const coverImages = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop",
  "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=450&fit=crop",
];

const sampleContent = `## Introduction

Building modern web applications requires a deep understanding of both the technical landscape and user expectations. In this article, we'll explore the key principles that separate great software from merely functional code.

## The Architecture Question

Every project begins with architectural decisions that will echo throughout its lifecycle. Choosing the right patterns early saves countless hours of refactoring later.

> "The best code is the code you never have to debug." — A wise developer

### Key Principles

- **Separation of Concerns**: Keep your components focused and single-purpose
- **Composability**: Build small pieces that combine into powerful features
- **Type Safety**: Leverage TypeScript to catch errors before runtime
- **Performance**: Measure first, optimize second

## Implementation

Here's a practical example of how clean architecture looks in practice:

\`\`\`typescript
interface Repository<T> {
  findById(id: string): Promise<T | null>;
  findAll(filters?: Partial<T>): Promise<T[]>;
  create(data: Omit<T, 'id'>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}
\`\`\`

## Conclusion

The journey to writing great software is iterative. Start with solid foundations, measure your progress, and never stop learning. The tools and frameworks will change, but the principles of good design remain constant.`;

const titles = [
  "Building Scalable React Applications with Clean Architecture",
  "The Art of Design Systems: Creating Consistency at Scale",
  "Modern CSS Techniques Every Developer Should Know",
  "TypeScript Patterns for Production Applications",
  "Rethinking State Management in 2025",
  "The Developer's Guide to Accessible Web Design",
  "Performance Optimization: Beyond the Basics",
  "From Monolith to Microservices: A Practical Journey",
  "Building Real-Time Features with WebSockets",
  "The Future of Web Development: What's Coming Next",
  "Mastering Git Workflows for Team Collaboration",
  "Creating Beautiful Data Visualizations with D3.js",
];

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const mockPosts: BlogPost[] = titles.map((title, i) => ({
  id: String(i + 1),
  title,
  slug: slugify(title),
  excerpt: `Explore the key concepts and practical techniques behind ${title.toLowerCase()}. This comprehensive guide covers everything you need to know to level up your skills.`,
  content: sampleContent,
  coverImage: coverImages[i % coverImages.length],
  author: authors[i % authors.length],
  category: categories[i % categories.length],
  tags: [categories[i % categories.length].toLowerCase(), "web-dev", i % 2 === 0 ? "tutorial" : "opinion"],
  createdAt: new Date(2025, 0, 15 + i * 3).toISOString(),
  updatedAt: new Date(2025, 0, 15 + i * 3).toISOString(),
  readTime: 5 + (i % 8),
  likes: 20 + i * 7,
  bookmarked: i % 4 === 0,
  featured: i < 3,
}));
