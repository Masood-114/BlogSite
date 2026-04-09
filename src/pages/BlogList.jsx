import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { fetchPosts, loadMorePosts, setSearchQuery, setSelectedCategory } from "@/store/blogSlice";
import PostCard from "@/components/PostCard";
import PostCardSkeleton from "@/components/PostCardSkeleton";
import EmptyState from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

const categories = ["All", "Technology", "Design", "Development", "Productivity", "Career", "Open Source"];

const BlogList = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, hasMore, searchQuery, selectedCategory } = useAppSelector((s) => s.blog);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch, searchQuery, selectedCategory]);

  return (
    <div className="container py-10">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-6">Blog</h1>

        {/* Search */}
        <div className="relative mb-4 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="pl-10"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? "default" : "secondary"}
              className="cursor-pointer transition-colors"
              onClick={() => dispatch(setSelectedCategory(cat))}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </motion.div>

      {loading && posts.length === 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <PostCardSkeleton key={i} />)}
        </div>
      ) : posts.length === 0 ? (
        <EmptyState title="No posts found" description="Try adjusting your search or category filter." />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <PostCard post={post} />
              </motion.div>
            ))}
          </div>
          {hasMore && (
            <div className="mt-10 text-center">
              <Button variant="outline" onClick={() => dispatch(loadMorePosts())}>Load more</Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BlogList;
