import { Link, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks/useAppDispatch";
import { toggleTheme } from "@/store/uiSlice";
import { logout } from "@/store/authSlice";
import { Sun, Moon, PenSquare, LogOut, Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const { theme } = useAppSelector((s) => s.ui);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const navLinks = [
    { to: "/", label: "The Lookbook" },
    { to: "/blog", label: "Editorial" },
    ...(isAuthenticated ? [{ to: "/dashboard", label: "Studio" }] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-stone-950/80 backdrop-blur-xl border-b border-stone-100 dark:border-stone-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex h-20 items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-white flex items-center gap-2"
        >
          Inkwell <Sparkles className="w-4 h-4 text-rose-400" />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium uppercase tracking-widest text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors rounded-full hover:bg-stone-100 dark:hover:bg-stone-800"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3 border-l border-stone-200 dark:border-stone-800 pl-4">
              <button
                onClick={() => navigate("/dashboard/new")}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white transition-colors rounded-full hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <PenSquare className="h-4 w-4" /> Draft
              </button>

              <Link
                to="/profile"
                className="block hover:opacity-80 transition-opacity"
              >
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-stone-100 dark:ring-stone-800"
                />
              </Link>

              <button
                onClick={handleLogout}
                className="p-2 text-stone-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors rounded-full"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-l border-stone-200 dark:border-stone-800 pl-4">
              <button
                onClick={() => navigate("/login")}
                className="text-sm font-medium text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white transition-colors px-4 py-2"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate("/register")}
                className="px-6 py-2.5 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full text-sm font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-md active:scale-95"
              >
                Join the Club
              </button>
            </div>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden p-2 text-stone-600 dark:text-stone-300"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-stone-100 dark:border-stone-800 md:hidden bg-white dark:bg-stone-950"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg font-display text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-4 pt-6 border-t border-stone-100 dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-stone-500 uppercase tracking-widest">
                    Theme
                  </span>
                  <button
                    onClick={() => dispatch(toggleTheme())}
                    className="p-2 bg-stone-100 dark:bg-stone-800 rounded-full"
                  >
                    {theme === "light" ? (
                      <Moon className="h-4 w-4" />
                    ) : (
                      <Sun className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {isAuthenticated ? (
                  <>
                    <button
                      onClick={() => {
                        navigate("/dashboard/new");
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-2 text-stone-600 dark:text-stone-300 py-2"
                    >
                      <PenSquare className="h-4 w-4" /> Draft New Post
                    </button>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-2 text-rose-500 py-2"
                    >
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-3 mt-2">
                    <button
                      onClick={() => {
                        navigate("/login");
                        setMobileOpen(false);
                      }}
                      className="w-full py-3 border border-stone-200 dark:border-stone-700 rounded-full font-medium text-stone-700 dark:text-stone-300"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        navigate("/register");
                        setMobileOpen(false);
                      }}
                      className="w-full py-3 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium"
                    >
                      Join the Club
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
