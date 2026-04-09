import { Skeleton } from "@/components/ui/skeleton";

const PostCardSkeleton = () => (
  <div className="overflow-hidden rounded-xl bg-card shadow-card">
    <Skeleton className="aspect-[16/10] w-full" />
    <div className="p-5 space-y-3">
      <div className="flex justify-between">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="flex justify-between pt-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-6 w-16" />
      </div>
    </div>
  </div>
);

export default PostCardSkeleton;
