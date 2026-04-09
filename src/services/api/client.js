import { mockPosts, mockUser } from "./mockData";
import { BlogPost, User, PostFormData } from "@/types";

// Simulate network delay
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

let posts = [...mockPosts];

export const api = {
  auth: {
    login: async (email: string, _password: string): Promise<User> => {
      await delay(600);
      if (email === "demo@inkwell.dev" || email) {
        return mockUser;
      }
      throw new Error("Invalid credentials");
    },
    register: async (name: string, email: string, _password: string): Promise<User> => {
      await delay(600);
      return { ...mockUser, name, email, id: crypto.randomUUID() };
    },
  },
  posts: {
    getAll: async (page = 1, limit = 6, category?: string, search?: string): Promise<{ posts: BlogPost[]; hasMore: boolean }> => {
      await delay();
      let filtered = [...posts];
      if (category && category !== "All") filtered = filtered.filter((p) => p.category === category);
      if (search) filtered = filtered.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()));
      const start = (page - 1) * limit;
      return { posts: filtered.slice(start, start + limit), hasMore: start + limit < filtered.length };
    },
    getBySlug: async (slug: string): Promise<BlogPost | null> => {
      await delay(300);
      return posts.find((p) => p.slug === slug) || null;
    },
    create: async (data: PostFormData): Promise<BlogPost> => {
      await delay(500);
      const newPost: BlogPost = {
        id: crypto.randomUUID(),
        ...data,
        slug: data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        tags: data.tags.split(",").map((t) => t.trim()),
        author: mockUser,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        readTime: Math.ceil(data.content.length / 1000),
        likes: 0,
        bookmarked: false,
        featured: data.featured,
      };
      posts = [newPost, ...posts];
      return newPost;
    },
    update: async (id: string, data: Partial<PostFormData>): Promise<BlogPost> => {
      await delay(500);
      const idx = posts.findIndex((p) => p.id === id);
      if (idx === -1) throw new Error("Post not found");
      posts[idx] = {
        ...posts[idx],
        ...data,
        tags: data.tags ? data.tags.split(",").map((t) => t.trim()) : posts[idx].tags,
        updatedAt: new Date().toISOString(),
      };
      return posts[idx];
    },
    delete: async (id: string): Promise<void> => {
      await delay(300);
      posts = posts.filter((p) => p.id !== id);
    },
    toggleLike: async (id: string): Promise<BlogPost> => {
      await delay(200);
      const idx = posts.findIndex((p) => p.id === id);
      if (idx === -1) throw new Error("Post not found");
      posts[idx] = { ...posts[idx], likes: posts[idx].likes + 1 };
      return posts[idx];
    },
    toggleBookmark: async (id: string): Promise<BlogPost> => {
      await delay(200);
      const idx = posts.findIndex((p) => p.id === id);
      if (idx === -1) throw new Error("Post not found");
      posts[idx] = { ...posts[idx], bookmarked: !posts[idx].bookmarked };
      return posts[idx];
    },
  },
};
