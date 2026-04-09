import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { api } from "@/services/api/client";
import { BlogState, PostFormData } from "@/types";

const initialState: BlogState = {
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
  searchQuery: "",
  selectedCategory: "All",
  page: 1,
  hasMore: true,
};

export const fetchPosts = createAsyncThunk("blog/fetchPosts", async (_, { getState }) => {
  const state = (getState() as { blog: BlogState }).blog;
  return api.posts.getAll(1, 6, state.selectedCategory, state.searchQuery);
});

export const loadMorePosts = createAsyncThunk("blog/loadMore", async (_, { getState }) => {
  const state = (getState() as { blog: BlogState }).blog;
  return api.posts.getAll(state.page + 1, 6, state.selectedCategory, state.searchQuery);
});

export const fetchPostBySlug = createAsyncThunk("blog/fetchBySlug", async (slug: string) => {
  return api.posts.getBySlug(slug);
});

export const createPost = createAsyncThunk("blog/create", async (data: PostFormData) => {
  return api.posts.create(data);
});

export const updatePost = createAsyncThunk("blog/update", async ({ id, data }: { id: string; data: Partial<PostFormData> }) => {
  return api.posts.update(id, data);
});

export const deletePost = createAsyncThunk("blog/delete", async (id: string) => {
  await api.posts.delete(id);
  return id;
});

export const toggleLike = createAsyncThunk("blog/toggleLike", async (id: string) => {
  return api.posts.toggleLike(id);
});

export const toggleBookmark = createAsyncThunk("blog/toggleBookmark", async (id: string) => {
  return api.posts.toggleBookmark(id);
});

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 1;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true; })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.posts;
        state.hasMore = action.payload.hasMore;
        state.page = 1;
      })
      .addCase(fetchPosts.rejected, (state, action) => { state.loading = false; state.error = action.error.message || "Failed to fetch posts"; })
      .addCase(loadMorePosts.fulfilled, (state, action) => {
        state.posts = [...state.posts, ...action.payload.posts];
        state.hasMore = action.payload.hasMore;
        state.page += 1;
      })
      .addCase(fetchPostBySlug.pending, (state) => { state.loading = true; })
      .addCase(fetchPostBySlug.fulfilled, (state, action) => { state.loading = false; state.currentPost = action.payload; })
      .addCase(fetchPostBySlug.rejected, (state) => { state.loading = false; })
      .addCase(createPost.fulfilled, (state, action) => { state.posts = [action.payload, ...state.posts]; })
      .addCase(updatePost.fulfilled, (state, action) => {
        const idx = state.posts.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.posts[idx] = action.payload;
      })
      .addCase(deletePost.fulfilled, (state, action) => { state.posts = state.posts.filter((p) => p.id !== action.payload); })
      .addCase(toggleLike.fulfilled, (state, action) => {
        const idx = state.posts.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.posts[idx] = action.payload;
        if (state.currentPost?.id === action.payload.id) state.currentPost = action.payload;
      })
      .addCase(toggleBookmark.fulfilled, (state, action) => {
        const idx = state.posts.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.posts[idx] = action.payload;
        if (state.currentPost?.id === action.payload.id) state.currentPost = action.payload;
      });
  },
});

export const { setSearchQuery, setSelectedCategory } = blogSlice.actions;
export default blogSlice.reducer;
