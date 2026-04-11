import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { fetchPosts, deletePost } from "@/store/blogSlice";
import { useNavigate } from "react-router-dom";
import { PenSquare, Trash2, Plus, Eye, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import EmptyState from "@/components/EmptyState";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { posts, loading } = useAppSelector((s) => s.blog);
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    dispatch(fetchPosts());
  }, [dispatch, isAuthenticated, navigate]);

  const handleDelete = async (id) => {
    await dispatch(deletePost(id));
    toast.success("Post deleted successfully");
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 transition-colors duration-300 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-xs mb-4 border border-rose-100 dark:border-rose-500/20 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" /> Workspace
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-stone-900 dark:text-white tracking-tight">
                Your{" "}
                <span className="italic font-light text-rose-400 dark:text-rose-300">
                  Stories
                </span>
              </h1>
            </div>

            <button
              onClick={() => navigate("/dashboard/new")}
              className="px-6 py-3 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-lg flex items-center justify-center gap-2 w-full md:w-auto active:scale-95"
            >
              <Plus className="h-4 w-4" /> Draft New Post
            </button>
          </div>

          {/* Content Area */}
          {posts.length === 0 && !loading ? (
            <div className="py-20 text-center bg-white dark:bg-stone-900/50 rounded-3xl border border-stone-100 dark:border-stone-800/50">
              <EmptyState
                title="Your canvas is empty"
                description="Start writing your first editorial piece or product review today."
              />
            </div>
          ) : (
            <div className="grid gap-4">
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl bg-white dark:bg-stone-900 p-4 border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-md hover:border-rose-100 dark:hover:border-stone-700 transition-all duration-300"
                >
                  {/* Image Thumbnail */}
                  <div className="relative h-48 sm:h-24 sm:w-32 shrink-0 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Post Details */}
                  <div className="flex-1 min-w-0 py-1">
                    <span className="inline-block px-2.5 py-1 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-[10px] font-bold uppercase tracking-widest rounded-md mb-2">
                      {post.category}
                    </span>
                    <h3 className="font-display text-xl font-medium text-stone-900 dark:text-white truncate mb-1 group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      Published •{" "}
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pt-4 sm:pt-0 border-t sm:border-t-0 border-stone-100 dark:border-stone-800">
                    <button
                      onClick={() => navigate(`/blog/${post.slug}`)}
                      className="p-2.5 text-stone-400 hover:text-stone-900 dark:hover:text-white hover:bg-stone-50 dark:hover:bg-stone-800 rounded-full transition-colors tooltip-trigger"
                      title="View Post"
                    >
                      <Eye className="h-5 w-5" />
                    </button>

                    <button
                      onClick={() => navigate(`/dashboard/edit/${post.id}`)}
                      className="p-2.5 text-stone-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-full transition-colors"
                      title="Edit Post"
                    >
                      <PenSquare className="h-5 w-5" />
                    </button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          className="p-2.5 text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                          title="Delete Post"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 rounded-3xl">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="font-display text-2xl">
                            Delete this story?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-stone-500 dark:text-stone-400">
                            This action cannot be undone. This will permanently
                            delete your post from the archives.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter className="gap-3 sm:gap-0 mt-6">
                          <AlertDialogCancel className="rounded-full border-stone-200 dark:border-stone-700">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(post.id)}
                            className="rounded-full bg-red-500 text-white hover:bg-red-600 border-0"
                          >
                            Delete Permanently
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
