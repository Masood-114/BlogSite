import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { createPost, updatePost } from "@/store/blogSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  category: z.string().min(1, "Select a category"),
  tags: z.string().min(1, "Add at least one tag"),
  coverImage: z.string().url("Must be a valid URL").or(z.literal("")),
  featured: z.boolean(),
});

const categories = [
  "Technology",
  "Design",
  "Development",
  "Productivity",
  "Career",
  "Open Source",
];

const PostEditor = () => {
  const { id } = useParams(); // ✅ fixed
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
    // ✅ fixed
    if (isEdit && id) {
      await dispatch(updatePost({ id, data }));
      toast.success("Post updated!");
    } else {
      await dispatch(createPost(data));
      toast.success("Post created!");
    }
    navigate("/dashboard");
  };

  return (
    <div className="container max-w-2xl py-10">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-3xl font-bold text-foreground mb-8">
          {isEdit ? "Edit post" : "New post"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Your post title"
              {...register("title")}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-destructive">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea
              id="excerpt"
              placeholder="Brief description..."
              rows={2}
              {...register("excerpt")}
            />
            {errors.excerpt && (
              <p className="mt-1 text-xs text-destructive">
                {errors.excerpt.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              placeholder="Write your post content..."
              rows={12}
              className="font-mono text-sm"
              {...register("content")}
            />
            {errors.content && (
              <p className="mt-1 text-xs text-destructive">
                {errors.content.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Category</Label>
              <Select
                value={watch("category")}
                onValueChange={(v) => setValue("category", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                placeholder="react, web-dev"
                {...register("tags")}
              />
              {errors.tags && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.tags.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="coverImage">Cover image URL</Label>
            <Input
              id="coverImage"
              placeholder="https://..."
              {...register("coverImage")}
            />
            {errors.coverImage && (
              <p className="mt-1 text-xs text-destructive">
                {errors.coverImage.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="featured"
              checked={watch("featured")}
              onCheckedChange={(v) => setValue("featured", Boolean(v))}
            />
            <Label htmlFor="featured" className="text-sm font-normal">
              Mark as featured
            </Label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit">{isEdit ? "Update" : "Publish"}</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PostEditor;
