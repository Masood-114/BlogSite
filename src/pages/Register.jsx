import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { registerUser, clearError } from "@/store/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Sparkles, ArrowRight } from "lucide-react";

const schema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const Register = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useAppSelector((s) => s.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (isAuthenticated) {
      toast.success("Welcome to the community!");
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const onSubmit = (data) => {
    dispatch(
      registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-stone-950 flex flex-row-reverse transition-colors duration-300">
      {/* Right Side: Form Container (Swapped sides for variety) */}
      <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-sm mx-auto"
        >
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-xs mb-6 border border-rose-100 dark:border-rose-500/20 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Join Us
            </div>
            <h1 className="font-display text-4xl font-semibold text-stone-900 dark:text-white tracking-tight leading-tight">
              Curate your <br />{" "}
              <span className="italic font-light text-rose-400 dark:text-rose-300">
                aesthetic.
              </span>
            </h1>
            <p className="mt-3 text-stone-500 dark:text-stone-400">
              Create an account to start saving and writing stories.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Full Name
              </Label>
              <input
                id="name"
                type="text"
                placeholder="Jane Doe"
                {...register("name")}
                className="w-full px-6 py-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white placeholder:text-stone-400"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Email address
              </Label>
              <input
                id="email"
                type="email"
                placeholder="hello@aesthetic.com"
                {...register("email")}
                className="w-full px-6 py-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white placeholder:text-stone-400"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Password
              </Label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className="w-full px-6 py-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white placeholder:text-stone-400"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="confirmPassword"
                className="text-stone-600 dark:text-stone-400 font-medium ml-2"
              >
                Confirm Password
              </Label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                {...register("confirmPassword")}
                className="w-full px-6 py-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-full focus:outline-none focus:border-rose-300 dark:focus:border-rose-600 focus:ring-2 focus:ring-rose-50 dark:focus:ring-rose-900/20 transition-all text-stone-900 dark:text-white placeholder:text-stone-400"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500 ml-4">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-sm text-red-600 dark:text-red-400 text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-4 mt-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-white transition-all hover:shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create Account{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-sm text-stone-500 dark:text-stone-400">
            Already a member?{" "}
            <Link
              to="/login"
              className="font-semibold text-rose-500 dark:text-rose-400 hover:text-rose-600 dark:hover:text-rose-300 transition-colors uppercase tracking-wider text-xs"
            >
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Left Side: Editorial Image Cover (Hidden on Mobile) */}
      <div className="hidden lg:block lg:w-[55%] xl:w-[60%] relative p-4">
        <div className="absolute inset-4 rounded-[2.5rem] overflow-hidden bg-stone-200 dark:bg-stone-800 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-transparent to-transparent z-10" />
          {/* Different image from the login page for variety */}
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop"
            alt="Skincare aesthetics"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Floating quote/badge on the image */}
          <div className="absolute bottom-12 right-12 z-20 max-w-md text-right">
            <div className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/30 inline-block mb-4">
              Join the Community
            </div>
            <p className="font-display text-3xl font-medium text-white leading-tight">
              "Your daily ritual, elevated."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
