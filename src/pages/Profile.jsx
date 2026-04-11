import { useAppSelector } from "@/hooks/useAppDispatch";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, PenSquare, Sparkles, Heart } from "lucide-react";

const Profile = () => {
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const { posts } = useAppSelector((s) => s.blog);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate("/login");
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const userPosts = posts.filter((p) => p.author.id === user.id);
  const totalLikes = userPosts.reduce((a, p) => a + p.likes, 0);

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 transition-colors duration-300 pt-24 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-[3rem] bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 shadow-xl shadow-stone-200/50 dark:shadow-none overflow-hidden"
        >
          {/* Decorative Header Banner */}
          <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-br from-rose-100 via-stone-100 to-amber-50 dark:from-rose-950/40 dark:via-stone-900 dark:to-stone-800" />

          <div className="relative pt-24 pb-16 px-8 md:px-16 flex flex-col items-center text-center">
            {/* Avatar with luxury ring */}
            <div className="relative mb-6">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-32 w-32 rounded-full object-cover ring-8 ring-white dark:ring-stone-900 shadow-lg"
              />
              <div className="absolute bottom-0 right-0 bg-white dark:bg-stone-900 rounded-full p-1.5 shadow-sm">
                <div className="bg-rose-100 dark:bg-rose-900/50 rounded-full p-2 text-rose-500">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-stone-900 dark:text-white tracking-tight mb-2">
              {user.name}
            </h1>

            <a
              href={`mailto:${user.email}`}
              className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-rose-400 hover:text-rose-500 transition-colors mb-6"
            >
              <Mail className="h-3.5 w-3.5" /> {user.email}
            </a>

            <p className="max-w-md text-stone-500 dark:text-stone-400 text-lg leading-relaxed font-light mb-10">
              {user.bio ||
                "A creative writer and aesthetics enthusiast sharing daily inspiration and honest thoughts."}
            </p>

            {/* Stats Row */}
            <div className="flex items-center justify-center gap-12 w-full py-8 border-y border-stone-100 dark:border-stone-800/50 mb-10">
              <div className="text-center group cursor-pointer">
                <p className="font-display text-3xl font-medium text-stone-900 dark:text-white group-hover:text-rose-500 transition-colors">
                  {userPosts.length}
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mt-1">
                  Stories
                </p>
              </div>
              <div className="h-12 w-px bg-stone-100 dark:bg-stone-800/50" />
              <div className="text-center group cursor-pointer">
                <p className="font-display text-3xl font-medium text-stone-900 dark:text-white flex items-center justify-center gap-2 group-hover:text-rose-500 transition-colors">
                  {totalLikes}{" "}
                  <Heart className="w-5 h-5 text-rose-200 fill-rose-100 dark:text-rose-900 dark:fill-rose-950" />
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mt-1">
                  Appreciations
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <button
              onClick={() => navigate("/dashboard/new")}
              className="px-8 py-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-lg active:scale-95 flex items-center gap-2"
            >
              <PenSquare className="h-4 w-4" /> Draft a New Story
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
