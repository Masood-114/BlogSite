import { FileX } from "lucide-react";

const EmptyState = ({
  title = "Nothing here yet",
  description = "Check back soon for new content.",
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <FileX className="h-12 w-12 text-muted-foreground/40 mb-4" />
    <h3 className="font-display text-lg font-semibold text-foreground">
      {title}
    </h3>
    <p className="mt-1 text-sm text-muted-foreground">
      {description}
    </p>
  </div>
);

export default EmptyState;