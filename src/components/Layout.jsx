import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Layout = ({ children }) => (
  // We apply the global background, text colors, and custom highlight selection here
  <div className="flex min-h-screen flex-col bg-[#FAFAF9] dark:bg-stone-950 font-sans text-stone-900 dark:text-stone-50 transition-colors duration-300 selection:bg-rose-200 dark:selection:bg-rose-900/50 selection:text-stone-900 dark:selection:text-white">
    <Navbar />

    <main className="flex-1 flex flex-col">{children}</main>

    <Footer />
  </div>
);

export default Layout;
