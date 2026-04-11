import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { fetchPosts } from "@/store/blogSlice";
import PostCard from "@/components/PostCard";
import PostCardSkeleton from "@/components/PostCardSkeleton";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { posts, loading } = useAppSelector((s) => s.blog);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const featured = posts.filter((p) => p.featured);
  const latest = posts.filter((p) => !p.featured).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-card/30">
        <div className="container py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="font-display text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Stories, ideas &<br />
              <span className="text-primary">perspectives.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              A curated space for developers, designers, and creative thinkers to share knowledge and inspire.
            </p>
            <div className="mt-6 flex gap-3">
              <Button size="lg" onClick={() => navigate("/blog")}>
                Start reading <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/register")}>
                Start writing
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="container py-12">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Featured</h2>
          <div className="space-y-6">
            {loading
              ? Array.from({ length: 1 }).map((_, i) => <PostCardSkeleton key={i} />)
              : featured.map((post) => <PostCard key={post.id} post={post} featured />)}
          </div>
        </section>
      )}

      {/* Latest */}
      <section className="container py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold text-foreground">Latest</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/blog")}>
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <PostCardSkeleton key={i} />)
            : latest.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      </section>
    </>
  );
};

export default Home;
