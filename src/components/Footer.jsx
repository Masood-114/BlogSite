import { Link } from "react-router-dom";
import { Sparkles, Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 transition-colors duration-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand & Tagline */}
          <div className="md:col-span-2">
            <Link
              to="/"
              className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white flex items-center gap-2 mb-6"
            >
              Inkwell <Sparkles className="w-4 h-4 text-rose-400" />
            </Link>
            <p className="text-stone-500 dark:text-stone-400 max-w-sm leading-relaxed font-light text-lg">
              Curated aesthetics, honest reviews, and daily inspiration for your
              elevated lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-stone-900 dark:text-white uppercase tracking-widest text-xs mb-6">
              Explore
            </h4>
            <ul className="space-y-4 text-sm font-medium text-stone-500 dark:text-stone-400">
              <li>
                <Link to="/" className="hover:text-rose-500 transition-colors">
                  The Lookbook
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="hover:text-rose-500 transition-colors"
                >
                  Editorial Archives
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-rose-500 transition-colors"
                >
                  Creator Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials / Contact */}
          <div>
            <h4 className="font-semibold text-stone-900 dark:text-white uppercase tracking-widest text-xs mb-6">
              Connect
            </h4>
            <ul className="space-y-4 text-sm font-medium text-stone-500 dark:text-stone-400">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-rose-500 transition-colors"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-rose-500 transition-colors"
                >
                  <Twitter className="w-4 h-4" /> Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 hover:text-rose-500 transition-colors"
                >
                  <Mail className="w-4 h-4" /> Partnerships
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-stone-100 dark:border-stone-800/50 text-xs font-medium text-stone-400 dark:text-stone-500 uppercase tracking-widest">
          <p>© {currentYear} Inkwell Lookbook. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              Affiliate Disclosure
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
