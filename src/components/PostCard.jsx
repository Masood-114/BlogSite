import { Link } from "react-router-dom";
import { Heart, Bookmark, Clock } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { toggleLike, toggleBookmark } from "@/store/blogSlice";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const PostCard = ({ post, featured }) => {
  const dispatch = useAppDispatch();

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="group relative overflow-hidden rounded-xl bg-card shadow-card transition-shadow hover:shadow-card-hover"
      >
        <Link to={`/blog/${post.slug}`} className="grid gap-0 md:grid-cols-2">
          <div className="aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col justify-center p-6 md:p-8">
            <Badge variant="secondary" className="mb-3 w-fit">
              {post.category}
            </Badge>

            <h2 className="font-display text-2xl font-semibold leading-tight text-foreground md:text-3xl">
              {post.title}
            </h2>

            <p className="mt-3 line-clamp-3 text-muted-foreground">
              {post.excerpt}
            </p>

            <div className="mt-4 flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-8 w-8 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-medium text-foreground">
                  {post.author.name}
                </p>
                <p className="text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {post.readTime} min read
                </p>
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group overflow-hidden rounded-xl bg-card shadow-card transition-shadow hover:shadow-card-hover"
    >
      <Link to={`/blog/${post.slug}`}>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {post.category}
          </Badge>

          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" /> {post.readTime} min
          </span>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="font-display text-lg font-semibold leading-snug text-foreground line-clamp-2 hover:text-primary transition-colors">
            {post.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="text-xs font-medium text-foreground">
              {post.author.name}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.preventDefault();
                dispatch(toggleLike(post.id));
              }}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-destructive"
            >
              <Heart
                className="h-4 w-4"
                fill={post.likes > 25 ? "currentColor" : "none"}
              />
            </button>

            <span className="text-xs text-muted-foreground">{post.likes}</span>

            <button
              onClick={(e) => {
                e.preventDefault();
                dispatch(toggleBookmark(post.id));
              }}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-primary"
            >
              <Bookmark
                className="h-4 w-4"
                fill={post.bookmarked ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default PostCard;
