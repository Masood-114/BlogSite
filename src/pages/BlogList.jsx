import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import {
  fetchPosts,
  loadMorePosts,
  setSearchQuery,
  setSelectedCategory,
} from "@/store/blogSlice";
import PostCard from "@/components/PostCard";
import PostCardSkeleton from "@/components/PostCardSkeleton";
import EmptyState from "@/components/EmptyState";
import { Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

// Updated categories to match the Beauty/Lifestyle niche
const categories = [
  "All",
  "Skincare",
  "Makeup",
  "Haircare",
  "Wellness",
  "Style",
  "Reviews",
];

const BlogList = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, hasMore, searchQuery, selectedCategory } =
    useAppSelector((s) => s.blog);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch, searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 font-sans text-stone-900 dark:text-stone-50 transition-colors duration-300 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-sm mb-6 border border-rose-100 dark:border-rose-500/20">
            <Sparkles className="w-4 h-4" /> The Archives
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-semibold tracking-tight leading-[1.1] mb-8">
            Curated{" "}
            <span className="italic font-light text-rose-400 dark:text-rose-300">
              edits
            </span>{" "}
            &<br />
            honest reviews.
          </h1>

          <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
            {/* Elegant Search Bar */}
            <div className="relative w-full max-w-md">
              <Search className="absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="w-full pl-12 pr-6 py-3.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all shadow-sm dark:text-white"
              />
            </div>

            {/* Pinterest-style Category Chips */}
            <div className="flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => dispatch(setSelectedCategory(cat))}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === cat
                      ? "bg-stone-900 dark:bg-rose-500 text-white shadow-md dark:shadow-rose-900/20 scale-105"
                      : "bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-rose-300 dark:hover:border-rose-500/50 hover:text-rose-500 dark:hover:text-rose-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content Grid */}
        {loading && posts.length === 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center bg-white dark:bg-stone-900 rounded-3xl border border-stone-100 dark:border-stone-800">
            <EmptyState
              title="No posts found"
              description="Try adjusting your search or category filter to find what you're looking for."
            />
          </div>
        ) : (
          <>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="mt-16 text-center">
                <button
                  onClick={() => dispatch(loadMorePosts())}
                  className="px-8 py-3.5 bg-white dark:bg-stone-900 text-stone-900 dark:text-white border border-stone-200 dark:border-stone-800 rounded-full font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-all hover:shadow-md"
                >
                  Load More Articles
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BlogList;
