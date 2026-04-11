import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, ShoppingBag } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 font-sans text-stone-900 dark:text-stone-50 transition-colors duration-300">
      {/* 1. HERO: Editorial Lookbook */}
      <section className="relative w-full overflow-hidden bg-white dark:bg-stone-950 pt-24 pb-16 border-b border-stone-200 dark:border-stone-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-sm mb-6 border border-rose-100 dark:border-rose-500/20">
              <Sparkles className="w-4 h-4" /> Trending This Spring
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[1.05] mb-6">
              The effortless <br />
              <span className="italic font-light text-rose-400 dark:text-rose-300">
                glow-up
              </span>{" "}
              guide.
            </h1>
            <p className="text-lg text-stone-500 dark:text-stone-400 mb-8 max-w-md leading-relaxed">
              Curated beauty routines, honest product reviews, and aesthetic
              inspiration for your daily ritual.
            </p>
            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                to="/blog"
                className="px-8 py-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto inline-flex items-center justify-center"
              >
                Read the Blog
              </Link>
              <button className="px-8 py-4 bg-white dark:bg-stone-900 text-stone-900 dark:text-white border border-stone-200 dark:border-stone-700 rounded-full font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                Shop my Favorites <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Hero Image Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] w-full hidden md:block"
          >
            {/* Main Image Placeholder */}
            <div className="absolute right-0 top-0 w-3/4 h-full bg-stone-200 dark:bg-stone-800 rounded-3xl overflow-hidden shadow-2xl dark:shadow-rose-900/5">
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-100 to-amber-50 dark:from-rose-900/30 dark:to-stone-800"></div>
              <img
                src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1000&auto=format&fit=crop"
                alt="Aesthetic setup"
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 dark:opacity-30"
              />
              <span className="absolute bottom-4 right-4 bg-white/80 dark:bg-black/60 backdrop-blur px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider dark:text-white">
                Skincare
              </span>
            </div>
            {/* Accent Image Placeholder */}
            <div className="absolute left-0 bottom-10 w-1/2 h-2/3 bg-stone-300 dark:bg-stone-700 rounded-2xl overflow-hidden border-4 border-white dark:border-stone-950 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-bl from-pink-100 to-stone-200 dark:from-pink-900/20 dark:to-stone-800"></div>
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop"
                alt="Beauty products"
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 dark:opacity-40"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HOT RIGHT NOW (Quick Affiliate Links) */}
      <section className="py-12 bg-white dark:bg-stone-950 border-b border-stone-100 dark:border-stone-800/50 overflow-hidden transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-semibold tracking-widest text-stone-400 dark:text-stone-500 uppercase mb-6">
            Currently Loving (Tap to Shop)
          </p>
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {[1, 2, 3, 4, 5].map((item) => (
              <a
                key={item}
                href="#"
                className="snap-start shrink-0 group flex flex-col items-center gap-3 w-28"
              >
                <div className="w-24 h-24 rounded-full bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 group-hover:border-rose-300 dark:group-hover:border-rose-500 group-hover:shadow-lg transition-all p-1">
                  <div className="w-full h-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden relative">
                    <div className="absolute inset-0 bg-rose-50 dark:bg-rose-900/10"></div>
                  </div>
                </div>
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400 text-center leading-tight group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                  Glass Skin Serum
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LATEST GUIDES (Editorial Grid) */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-display font-semibold">
            Latest{" "}
            <span className="italic text-rose-400 dark:text-rose-300">
              Edits
            </span>
          </h2>
          <Link
            to="/blog"
            className="text-sm font-medium uppercase tracking-wider hover:text-rose-500 dark:hover:text-rose-400 transition-colors flex items-center gap-1"
          >
            View All <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Post Card 1 */}
          <Link to="/blog" className="group cursor-pointer block">
            <div className="relative aspect-[4/5] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-5">
              <div className="absolute inset-0 bg-stone-300 dark:bg-stone-700 group-hover:scale-105 transition-transform duration-700"></div>
              {/* Affiliate Badge */}
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/70 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                Includes Links
              </div>
            </div>
            <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-rose-400 dark:text-rose-300 mb-3">
              <span>Makeup</span> • <span>5 Min Read</span>
            </div>
            <h3 className="text-2xl font-display font-medium leading-snug group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors mb-3">
              The "No-Makeup" Makeup Look Using Only 5 Products
            </h3>
            <p className="text-stone-500 dark:text-stone-400 line-clamp-2">
              My exact everyday routine for that dewy, fresh-faced aesthetic
              without looking heavy.
            </p>
          </Link>

          {/* Post Card 2 */}
          <Link to="/blog" className="group cursor-pointer block">
            <div className="relative aspect-[4/5] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-5">
              <div className="absolute inset-0 bg-stone-400 dark:bg-stone-600 group-hover:scale-105 transition-transform duration-700"></div>
            </div>
            <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-rose-400 dark:text-rose-300 mb-3">
              <span>Haircare</span> • <span>3 Min Read</span>
            </div>
            <h3 className="text-2xl font-display font-medium leading-snug group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors mb-3">
              How to Save Damaged Hair Without Cutting It All Off
            </h3>
            <p className="text-stone-500 dark:text-stone-400 line-clamp-2">
              The masks and bonding treatments that actually work, according to
              science (and my bleached hair).
            </p>
          </Link>

          {/* Post Card 3 (Featured/Tall) */}
          <Link
            to="/blog"
            className="group cursor-pointer lg:col-span-1 md:col-span-2 block"
          >
            <div className="relative md:aspect-[2/1] lg:aspect-[4/5] bg-stone-200 dark:bg-stone-800 rounded-2xl overflow-hidden mb-5">
              <div className="absolute inset-0 bg-rose-200 dark:bg-rose-900/20 group-hover:scale-105 transition-transform duration-700"></div>
            </div>
            <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-rose-400 dark:text-rose-300 mb-3">
              <span>Skincare</span> • <span>10 Min Read</span>
            </div>
            <h3 className="text-2xl font-display font-medium leading-snug group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors mb-3">
              The Ultimate Guide to Chemical Exfoliants (AHA vs BHA)
            </h3>
            <p className="text-stone-500 dark:text-stone-400 line-clamp-2">
              Stop burning your skin barrier. Here is exactly which acids you
              should be using for your skin type.
            </p>
          </Link>
        </div>
      </section>

      {/* 4. NEWSLETTER / LEAD MAGNET (Crucial for affiliates) */}
      <section className="py-24 bg-rose-50 dark:bg-rose-950/10 border-y border-rose-100 dark:border-rose-900/20 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6">
            Want my free{" "}
            <span className="italic text-rose-400 dark:text-rose-300">
              Glass Skin
            </span>{" "}
            routine?
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-lg mb-10 max-w-xl mx-auto">
            Join the newsletter and get my exact AM/PM routine, plus weekly
            product recommendations and exclusive discount codes.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email..."
              className="flex-1 bg-white dark:bg-stone-900 border border-rose-200 dark:border-stone-800 rounded-full px-6 py-4 focus:outline-none focus:border-rose-400 dark:focus:border-rose-500 focus:ring-2 focus:ring-rose-100 dark:focus:ring-rose-900/30 transition-all dark:text-white"
              required
            />
            <button
              type="submit"
              className="px-8 py-4 bg-stone-900 dark:bg-rose-500 text-white font-medium rounded-full hover:bg-stone-800 dark:hover:bg-rose-600 transition-colors whitespace-nowrap"
            >
              Send it to me
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Index;
