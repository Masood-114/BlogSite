import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { fetchPostBySlug, toggleLike, toggleBookmark } from "@/store/blogSlice";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, Bookmark, Clock, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { currentPost: post, loading } = useAppSelector((s) => s.blog);

  useEffect(() => {
    if (slug) dispatch(fetchPostBySlug(slug));
  }, [dispatch, slug]);

  if (loading || !post) {
    return (
      <div className="container max-w-3xl py-10 space-y-4">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="aspect-[2/1] w-full rounded-xl" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("## ")) return <h2 key={i}>{line.slice(3)}</h2>;
      if (line.startsWith("### ")) return <h3 key={i}>{line.slice(4)}</h3>;
      if (line.startsWith("> ")) return <blockquote key={i}>{line.slice(2)}</blockquote>;
      if (line.startsWith("- **")) {
        const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
        if (match) return <li key={i}><strong>{match[1]}</strong>: {match[2]}</li>;
        return <li key={i}>{line.slice(2)}</li>;
      }
      if (line.startsWith("- ")) return <li key={i}>{line.slice(2)}</li>;
      if (line.startsWith("```")) return null;
      if (line.trim() === "") return <br key={i} />;
      return <p key={i}>{line}</p>;
    });
  };

  return (
    <motion.article initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container max-w-3xl py-10">
      <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to blog
      </Link>

      <Badge variant="secondary" className="mb-3">{post.category}</Badge>
      <h1 className="font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">{post.title}</h1>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <img src={post.author.avatar} alt={post.author.name} className="h-8 w-8 rounded-full object-cover" />
          <span className="font-medium text-foreground">{post.author.name}</span>
        </div>
        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{new Date(post.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.readTime} min read</span>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl">
        <img src={post.coverImage} alt={post.title} className="w-full object-cover" />
      </div>

      <div className="prose-blog mt-8">{renderContent(post.content)}</div>

      <div className="mt-8 flex items-center gap-2 border-t border-border pt-6">
        <Button variant="outline" size="sm" onClick={() => dispatch(toggleLike(post.id))}>
          <Heart className="mr-1.5 h-4 w-4" /> {post.likes}
        </Button>
        <Button variant="outline" size="sm" onClick={() => dispatch(toggleBookmark(post.id))}>
          <Bookmark className="mr-1.5 h-4 w-4" fill={post.bookmarked ? "currentColor" : "none"} />
          {post.bookmarked ? "Bookmarked" : "Bookmark"}
        </Button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="text-xs">#{tag}</Badge>
        ))}
      </div>
    </motion.article>
  );
};

export default BlogDetail;
