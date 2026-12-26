import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const UnauthorizedPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <ShieldAlert className="h-14 w-14 text-danger-text" />
      <h1 className="mt-4 text-3xl font-extrabold text-sidebar">Access Denied</h1>
      <p className="mt-2 text-sm text-text-muted">You do not have permission to view this page with your current role.</p>
      <Link href="/" className="mt-6 rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover">Back to Homepage</Link>
    </main>
    <Footer />
  </div>
);

export default UnauthorizedPage;