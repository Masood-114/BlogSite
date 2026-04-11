import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const EmptyState = ({
  title = "The archives are empty.",
  description = "Check back soon for new editorial pieces, curated guides, and reviews.",
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="flex flex-col items-center justify-center py-20 px-6 text-center"
  >
    {/* Elegant Icon Container */}
    <div className="relative mb-6">
      <div className="absolute inset-0 bg-rose-100 dark:bg-rose-900/20 rounded-full blur-xl opacity-60"></div>
      <div className="relative h-20 w-20 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-full flex items-center justify-center shadow-sm">
        <Sparkles className="h-8 w-8 text-rose-300 dark:text-rose-500/70" />
      </div>
    </div>

    <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-white tracking-tight mb-2">
      {title}
    </h3>

    <p className="text-stone-500 dark:text-stone-400 max-w-sm leading-relaxed font-light">
      {description}
    </p>
  </motion.div>
);

export default EmptyState;
