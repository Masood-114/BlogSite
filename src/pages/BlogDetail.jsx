import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { fetchPostBySlug, toggleLike, toggleBookmark } from "@/store/blogSlice";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  Clock,
  Calendar,
  ChevronLeft,
} from "lucide-react";
import { motion } from "framer-motion";

const BlogDetail = () => {
  const { slug } = useParams();
  const dispatch = useAppDispatch();
  const { currentPost: post, loading } = useAppSelector((s) => s.blog);

  useEffect(() => {
    if (slug) dispatch(fetchPostBySlug(slug));
  }, [dispatch, slug]);

  if (loading || !post) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 pt-24 pb-20">
        <div className="container max-w-3xl space-y-6">
          <Skeleton className="h-8 w-32 bg-stone-200 dark:bg-stone-800 rounded-full" />
          <Skeleton className="h-12 w-full bg-stone-200 dark:bg-stone-800 rounded-2xl" />
          <Skeleton className="aspect-[2/1] w-full rounded-3xl bg-stone-200 dark:bg-stone-800 mt-8" />
          <div className="space-y-4 mt-8">
            <Skeleton className="h-4 w-full bg-stone-200 dark:bg-stone-800" />
            <Skeleton className="h-4 w-5/6 bg-stone-200 dark:bg-stone-800" />
            <Skeleton className="h-4 w-4/6 bg-stone-200 dark:bg-stone-800" />
          </div>
        </div>
      </div>
    );
  }

  // Beautifully styled markdown-like rendering
  const renderContent = (content) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("## ")) {
        return (
          <h2
            key={i}
            className="text-3xl font-display font-semibold mt-12 mb-6 text-stone-900 dark:text-white tracking-tight"
          >
            {line.slice(3)}
          </h2>
        );
      }
      if (line.startsWith("### ")) {
        return (
          <h3
            key={i}
            className="text-xl font-display font-medium mt-8 mb-4 text-stone-800 dark:text-stone-200"
          >
            {line.slice(4)}
          </h3>
        );
      }
      if (line.startsWith("> ")) {
        return (
          <blockquote
            key={i}
            className="border-l-4 border-rose-300 dark:border-rose-500/50 pl-6 py-2 my-10 italic text-stone-600 dark:text-stone-400 text-xl font-display bg-rose-50/50 dark:bg-rose-900/10 rounded-r-2xl"
          >
            "{line.slice(2)}"
          </blockquote>
        );
      }
      if (line.startsWith("- **")) {
        const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
        if (match) {
          return (
            <li
              key={i}
              className="text-lg text-stone-600 dark:text-stone-300 mb-3 ml-6 list-none relative before:content-[''] before:absolute before:-left-5 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-rose-400 before:rounded-full"
            >
              <strong className="text-stone-900 dark:text-white font-medium">
                {match[1]}
              </strong>
              : {match[2]}
            </li>
          );
        }
      }
      if (line.startsWith("- ")) {
        return (
          <li
            key={i}
            className="text-lg text-stone-600 dark:text-stone-300 mb-2 ml-6 list-none relative before:content-[''] before:absolute before:-left-5 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-rose-400 before:rounded-full"
          >
            {line.slice(2)}
          </li>
        );
      }
      if (line.startsWith("```")) return null;
      if (line.trim() === "") return <div key={i} className="h-6" />; // Spacing instead of <br>

      return (
        <p
          key={i}
          className="text-[1.1rem] leading-relaxed text-stone-600 dark:text-stone-300 mb-6 font-light"
        >
          {line}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 transition-colors duration-300 pt-24 pb-24">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-6"
      >
        {/* Top Navigation */}
        <div className="max-w-3xl mx-auto mb-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors uppercase tracking-wider"
          >
            <ChevronLeft className="h-4 w-4" /> Back to entries
          </Link>
        </div>

        {/* Article Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-xs uppercase tracking-widest mb-6">
            {post.category}
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] text-stone-900 dark:text-white tracking-tight mb-8">
            {post.title}
          </h1>

          {/* Metadata Grid */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-stone-500 dark:text-stone-400 border-y border-stone-200 dark:border-stone-800 py-4">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white dark:ring-stone-900 shadow-sm"
              />
              <span className="font-medium text-stone-900 dark:text-white">
                {post.author.name}
              </span>
            </div>
            <span className="hidden sm:inline text-stone-300 dark:text-stone-700">
              •
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-stone-400" />
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="hidden sm:inline text-stone-300 dark:text-stone-700">
              •
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-stone-400" />
              {post.readTime} min read
            </span>
          </div>
        </div>

        {/* Hero Image - Wider than content for editorial feel */}
        <div className="max-w-5xl mx-auto mt-10 mb-16 overflow-hidden rounded-[2rem] shadow-xl shadow-stone-200/50 dark:shadow-none">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full aspect-[21/9] md:aspect-[2/1] object-cover hover:scale-105 transition-transform duration-1000 ease-out"
          />
        </div>

        {/* Article Body */}
        <div className="max-w-2xl mx-auto">
          <div className="prose-blog">{renderContent(post.content)}</div>

          {/* Tags */}
          <div className="mt-12 mb-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 rounded-lg text-xs font-medium tracking-wide"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Bar */}
          <div className="mt-12 flex items-center justify-center gap-4 border-t border-stone-200 dark:border-stone-800 pt-8">
            <button
              onClick={() => dispatch(toggleLike(post.id))}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-medium hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-500 hover:border-rose-200 dark:hover:border-rose-800 transition-all active:scale-95"
            >
              <Heart
                className="h-5 w-5"
                fill={post.likes > 0 ? "currentColor" : "none"}
              />
              {post.likes} {post.likes === 1 ? "Like" : "Likes"}
            </button>

            <button
              onClick={() => dispatch(toggleBookmark(post.id))}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border font-medium transition-all active:scale-95 ${
                post.bookmarked
                  ? "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-stone-900 dark:border-stone-100"
                  : "border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
              }`}
            >
              <Bookmark
                className="h-5 w-5"
                fill={post.bookmarked ? "currentColor" : "none"}
              />
              {post.bookmarked ? "Saved to Collection" : "Save for Later"}
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export default BlogDetail;
