"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { apiFetch } from "@/lib/api";
import { FALLBACK_IMG } from "@/lib/format";

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    apiFetch("/api/categories").then((r) => setCategories(r.categories || [])).catch(() => {});
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-sidebar">Browse by Category</h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link key={cat._id} href={`/listings?category=${cat._id}`} className="group overflow-hidden rounded-xl border border-border-subtle bg-surface transition hover:border-brand">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image src={cat.image || FALLBACK_IMG} alt={cat.name} fill className="object-cover transition group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-text-primary">{cat.name}</h2>
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
                    {cat.listingCount || 0} items
                  </span>
                </div>
                <p className="mt-1 text-sm text-text-muted">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoriesPage;