import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { createPost, updatePost } from "@/store/blogSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Sparkles, PenTool } from "lucide-react";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  category: z.string().min(1, "Select a category"),
  tags: z.string().min(1, "Add at least one tag"),
  coverImage: z.string().url("Must be a valid URL").or(z.literal("")),
  featured: z.boolean(),
});

// Updated categories to match the Beauty/Lifestyle niche
const categories = [
  "Skincare",
  "Makeup",
  "Haircare",
  "Wellness",
  "Style",
  "Reviews",
];

const PostEditor = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { posts } = useAppSelector((s) => s.blog);
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  const isEdit = Boolean(id);
  const existingPost = posts.find((p) => p.id === id);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
      coverImage:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=450&fit=crop",
      featured: false,
    },
  });

  useEffect(() => {
    if (!isAuthenticated) navigate("/login");
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (isEdit && existingPost) {
      setValue("title", existingPost.title);
      setValue("excerpt", existingPost.excerpt);
      setValue("content", existingPost.content);
      setValue("category", existingPost.category);
      setValue("tags", existingPost.tags.join(", "));
      setValue("coverImage", existingPost.coverImage);
      setValue("featured", existingPost.featured);
    }
  }, [isEdit, existingPost, setValue]);

  const onSubmit = async (data) => {
    if (isEdit && id) {
      await dispatch(updatePost({ id, data }));
      toast.success("Story updated successfully!");
    } else {
      await dispatch(createPost(data));
      toast.success("Story published successfully!");
    }
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 transition-colors duration-300 pt-24 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-stone-900 rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-stone-200/50 dark:shadow-none border border-stone-100 dark:border-stone-800"
        >
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-xs mb-4 border border-rose-100 dark:border-rose-500/20 uppercase tracking-widest">
              <PenTool className="w-3.5 h-3.5" /> Editor
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-stone-900 dark:text-white tracking-tight">
              {isEdit ? "Refine your " : "Draft a new "}
              <span className="italic font-light text-rose-400 dark:text-rose-300">
                story
              </span>
            </h1>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Title Input */}
            <div className="space-y-2">
              <Label
                htmlFor="title"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Headline
              </Label>
              <input
                id="title"
                placeholder="The Ultimate Guide to..."
                {...register("title")}
                className="w-full px-6 py-4 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all font-display text-lg text-stone-900 dark:text-white"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Excerpt Input */}
            <div className="space-y-2">
              <Label
                htmlFor="excerpt"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Short Excerpt
              </Label>
              <textarea
                id="excerpt"
                placeholder="A brief hook to draw readers in..."
                rows={2}
                {...register("excerpt")}
                className="w-full px-6 py-4 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-3xl focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all resize-none text-stone-900 dark:text-white"
              />
              {errors.excerpt && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.excerpt.message}
                </p>
              )}
            </div>

            {/* Content Input */}
            <div className="space-y-2">
              <Label
                htmlFor="content"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Body Content (Markdown Supported)
              </Label>
              <textarea
                id="content"
                placeholder="Write your story here..."
                rows={12}
                {...register("content")}
                className="w-full px-6 py-6 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-3xl focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white leading-relaxed"
              />
              {errors.content && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.content.message}
                </p>
              )}
            </div>

            {/* Grid for Category & Tags */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-stone-600 dark:text-stone-400 font-medium ml-2">
                  Category
                </Label>
                <Select
                  value={watch("category")}
                  onValueChange={(v) => setValue("category", v)}
                >
                  <SelectTrigger className="w-full px-6 py-6 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-full focus:ring-rose-50 dark:focus:ring-rose-900/20 text-stone-900 dark:text-white">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
                    {categories.map((c) => (
                      <SelectItem
                        key={c}
                        value={c}
                        className="focus:bg-rose-50 dark:focus:bg-rose-900/20 rounded-xl cursor-pointer"
                      >
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="mt-1 text-xs text-red-500 ml-4">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="tags"
                  className="text-stone-600 dark:text-stone-400 font-medium ml-2"
                >
                  Tags (Comma separated)
                </Label>
                <input
                  id="tags"
                  placeholder="skincare, routine, aesthetic"
                  {...register("tags")}
                  className="w-full px-6 py-3.5 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white"
                />
                {errors.tags && (
                  <p className="mt-1 text-xs text-red-500 ml-4">
                    {errors.tags.message}
                  </p>
                )}
              </div>
            </div>

            {/* Cover Image Input */}
            <div className="space-y-2">
              <Label
                htmlFor="coverImage"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Cover Image URL
              </Label>
              <input
                id="coverImage"
                placeholder="https://images.unsplash.com/..."
                {...register("coverImage")}
                className="w-full px-6 py-3.5 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white"
              />
              {errors.coverImage && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.coverImage.message}
                </p>
              )}
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center gap-3 bg-stone-50 dark:bg-stone-950 p-4 rounded-2xl border border-stone-200 dark:border-stone-800">
              <Checkbox
                id="featured"
                checked={watch("featured")}
                onCheckedChange={(v) => setValue("featured", Boolean(v))}
                className="border-stone-400 data-[state=checked]:bg-rose-500 data-[state=checked]:border-rose-500"
              />
              <Label
                htmlFor="featured"
                className="text-stone-700 dark:text-stone-300 font-medium cursor-pointer flex items-center gap-2"
              >
                Mark as Featured Edit{" "}
                <Sparkles className="w-4 h-4 text-rose-400" />
              </Label>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-100 dark:border-stone-800">
              <button
                type="submit"
                className="flex-1 px-8 py-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-lg active:scale-95"
              >
                {isEdit ? "Update Story" : "Publish to Blog"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="flex-1 px-8 py-4 bg-white dark:bg-stone-900 text-stone-900 dark:text-white border border-stone-200 dark:border-stone-700 rounded-full font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-all active:scale-95"
              >
                Cancel Draft
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default PostEditor;
