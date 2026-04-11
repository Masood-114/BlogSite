// User object shape reference
// {
//   id: string,
//   name: string,
//   email: string,
//   avatar: string,
//   bio: string
// }

// BlogPost object shape reference
// {
//   id: string,
//   title: string,
//   slug: string,
//   excerpt: string,
//   content: string,
//   coverImage: string,
//   author: User,
//   category: string,
//   tags: string[],
//   createdAt: string,
//   updatedAt: string,
//   readTime: number,
//   likes: number,
//   bookmarked: boolean,
//   featured: boolean
// }

// AuthState
const AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// BlogState
const BlogState = {
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
  searchQuery: "",
  selectedCategory: "",
  page: 1,
  hasMore: true,
};

// UIState
const UIState = {
  theme: "light", // or "dark"
  sidebarOpen: false,
};

// PostFormData example structure
const PostFormData = {
  title: "",
  excerpt: "",
  content: "",
  category: "",
  tags: "",
  coverImage: "",
  featured: false,
};
