import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";

const NotFound = () => (
  <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#FAFAF9] dark:bg-stone-950 transition-colors duration-300 px-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center max-w-md mx-auto flex flex-col items-center"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-xs mb-6 border border-rose-100 dark:border-rose-500/20 uppercase tracking-widest">
        <Sparkles className="w-3.5 h-3.5" /> Missing Page
      </div>

      <h1 className="font-display text-8xl md:text-9xl font-semibold text-stone-900 dark:text-white tracking-tight mb-4">
        4
        <span className="italic font-light text-rose-400 dark:text-rose-300">
          0
        </span>
        4
      </h1>

      <p className="text-lg text-stone-500 dark:text-stone-400 mb-10 leading-relaxed font-light">
        It looks like this story has been archived, moved, or vanished into the
        aesthetic ether.
      </p>

      <Link
        to="/"
        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-lg active:scale-95 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Return to the Lookbook
      </Link>
    </motion.div>
  </div>
);

export default NotFound;
