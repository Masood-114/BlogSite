import { Skeleton } from "@/components/ui/skeleton";

const PostCardSkeleton = () => (
  <div className="flex flex-col h-full">
    {/* Image Skeleton - Matches the new portrait aspect ratio */}
    <Skeleton className="aspect-[4/5] w-full rounded-2xl mb-5 bg-stone-200 dark:bg-stone-800" />

    <div className="flex flex-col flex-grow">
      {/* Category & Read Time Skeleton */}
      <div className="flex gap-2 mb-4">
        <Skeleton className="h-3 w-16 bg-stone-200 dark:bg-stone-800" />
        <Skeleton className="h-3 w-4 bg-stone-200 dark:bg-stone-800" />{" "}
        {/* Bullet */}
        <Skeleton className="h-3 w-20 bg-stone-200 dark:bg-stone-800" />
      </div>

      {/* Title Skeleton */}
      <div className="mb-4">
        <Skeleton className="h-7 w-full mb-2 bg-stone-200 dark:bg-stone-800" />
        <Skeleton className="h-7 w-4/5 bg-stone-200 dark:bg-stone-800" />
      </div>

      {/* Excerpt Skeleton */}
      <div className="mb-6 flex-grow">
        <Skeleton className="h-4 w-full mb-2 bg-stone-200 dark:bg-stone-800" />
        <Skeleton className="h-4 w-5/6 bg-stone-200 dark:bg-stone-800" />
      </div>

      {/* Footer (Author & Actions) Skeleton */}
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800/50">
        {/* Author */}
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-7 w-7 rounded-full bg-stone-200 dark:bg-stone-800" />
          <Skeleton className="h-4 w-24 bg-stone-200 dark:bg-stone-800" />
        </div>

        {/* Actions (Like & Bookmark buttons) */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 rounded-full bg-stone-200 dark:bg-stone-800" />
          <Skeleton className="h-8 w-8 rounded-full bg-stone-200 dark:bg-stone-800" />
        </div>
      </div>
    </div>
  </div>
);

export default PostCardSkeleton;
