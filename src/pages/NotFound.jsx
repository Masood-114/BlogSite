import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const NotFound = () => (
  <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
      <h1 className="font-display text-7xl font-bold text-primary">404</h1>
      <p className="mt-2 text-lg text-muted-foreground">Page not found</p>
      <Button asChild className="mt-6">
        <Link to="/">Go home</Link>
      </Button>
    </motion.div>
  </div>
);

export default NotFound;
