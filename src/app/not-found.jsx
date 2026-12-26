import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-3 text-2xl font-extrabold text-sidebar">Page Not Found</h1>
      <p className="mt-2 text-sm text-text-muted">The page or listing you looked for does not exist.</p>
      <Link href="/" className="mt-6 rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover">Return Home</Link>
    </main>
    <Footer />
  </div>
);

export default NotFound;