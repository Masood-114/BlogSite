import { Link } from "react-router-dom";
import { Heart, Bookmark } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { toggleLike, toggleBookmark } from "@/store/blogSlice";
import { motion } from "framer-motion";

const PostCard = ({ post, featured }) => {
  const dispatch = useAppDispatch();

  // If the post is featured, we make it look a bit grander (wider on tablet)
  if (featured) {
    return (
      <article className="group cursor-pointer flex flex-col h-full">
        <Link to={`/blog/${post.slug}`}>
          <div className="relative aspect-[4/5] md:aspect-[2/1] lg:aspect-[4/5] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-5">
            {/* Dark gradient overlay on hover for a premium feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img
              src={post.coverImage}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            {/* Affiliate / Featured Badge */}
            <div className="absolute top-4 left-4 z-20 bg-white/90 dark:bg-black/70 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100 shadow-sm">
              Featured Edit
            </div>
          </div>
        </Link>

        <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-rose-400 dark:text-rose-300 mb-3">
          <span>{post.category}</span> • <span>{post.readTime} Min Read</span>
        </div>
        
        <Link to={`/blog/${post.slug}`}>
          <h3 className="text-2xl md:text-3xl font-display font-medium leading-snug group-hover:text-stone-600 dark:group-hover:text-stone-400 transition-colors mb-3 text-stone-900 dark:text-white">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-stone-500 dark:text-stone-400 line-clamp-2 mb-6">
          {post.excerpt}
        </p>

        {/* Author & Interactions Row */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-200 dark:border-stone-800/50">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-8 w-8 rounded-full object-cover ring-2 ring-white dark:ring-stone-950"
            />
            <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
              {post.author.name}
            </span>
          </div>
        </div>
      </article>
    );
  }

  // --- STANDARD POST CARD ---
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group flex flex-col h-full"
    >
      <Link to={`/blog/${post.slug}`}>
        <div className="relative aspect-[4/5] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-5 shadow-sm group-hover:shadow-xl group-hover:shadow-rose-900/5 transition-all duration-500">
           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <img
            src={post.coverImage}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          {/* Mock logic for affiliate links - you can map this to real data later */}
          <div className="absolute top-4 left-4 z-20 bg-white/90 dark:bg-black/70 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100 shadow-sm">
            Includes Links
          </div>
        </div>
      </Link>

      <div className="flex flex-col flex-grow">
        <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-rose-400 dark:text-rose-300 mb-3">
          <span>{post.category}</span> • <span>{post.readTime} Min Read</span>
        </div>

        <Link to={`/blog/${post.slug}`} className="block">
          <h3 className="font-display text-xl md:text-2xl font-medium leading-snug text-stone-900 dark:text-white line-clamp-2 group-hover:text-stone-500 dark:group-hover:text-stone-400 transition-colors duration-300">
            {post.title}
          </h3>
        </Link>

        <p className="mt-3 text-sm text-stone-500 dark:text-stone-400 line-clamp-2 flex-grow leading-relaxed mb-6">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800/50">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-7 w-7 rounded-full object-cover ring-2 ring-white dark:ring-stone-950"
            />
            <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
              {post.author.name}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={(e) => {
                e.preventDefault();
                dispatch(toggleLike(post.id));
              }}
              className="rounded-full p-2 text-stone-400 dark:text-stone-500 transition-colors hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-500 dark:hover:text-rose-400"
            >
              <Heart
                className="h-4 w-4"
                fill={post.likes > 25 ? "currentColor" : "none"}
              />
            </motion.button>

            <span className="text-xs font-medium text-stone-500 dark:text-stone-400 w-4 text-center">
              {post.likes > 0 ? post.likes : ""}
            </span>

            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={(e) => {
                e.preventDefault();
                dispatch(toggleBookmark(post.id));
              }}
              className="rounded-full p-2 ml-1 text-stone-400 dark:text-stone-500 transition-colors hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-white"
            >
              <Bookmark
                className="h-4 w-4"
                fill={post.bookmarked ? "currentColor" : "none"}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default PostCard;