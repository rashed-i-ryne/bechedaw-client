"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ShieldCheck, CheckCircle2, CreditCard, Star, Sparkles, ArrowRight, UserPlus, Search, PackageCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import { apiFetch } from "@/lib/api";
import { FALLBACK_IMG } from "@/lib/format";

const STEPS = [
  { icon: UserPlus, title: "1. Create Account", desc: "Register as a Buyer immediately or apply as a Verified Seller." },
  { icon: Search, title: "2. List or Discover", desc: "Post moderated listings or search using filters and Bechedaw Assistant." },
  { icon: CreditCard, title: "3. Secure Checkout", desc: "Pay online safely with backend-verified Stripe checkout." },
  { icon: PackageCheck, title: "4. Receive & Review", desc: "Mark delivery complete and rate your seller to build trust." },
];

const BENEFITS = [
  { icon: ShieldCheck, title: "Verified Sellers", desc: "Every seller is reviewed and approved by an admin before listing." },
  { icon: CheckCircle2, title: "Moderated Listings", desc: "Listings stay pending until checked for quality and authenticity." },
  { icon: CreditCard, title: "Secure Payments", desc: "Server-verified online payments prevent tampering and duplicates." },
  { icon: Star, title: "Community Reviews", desc: "Only verified buyers of delivered orders can leave seller ratings." },
  { icon: Sparkles, title: "AI Shopping Assistant", desc: "Find real products by budget, location, and condition in seconds." },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch("/api/listings?featured=true&limit=8"),
      apiFetch("/api/categories"),
      apiFetch("/api/reviews/public"),
    ])
      .then(([lRes, cRes, rRes]) => {
        setFeatured(lRes.listings || []);
        setCategories(cRes.categories || []);
        setReviews(rRes.reviews || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border-subtle bg-surface">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                Verified Community Re-Commerce
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-sidebar sm:text-5xl">
                Trusted Pre-Owned Goods, Right in Your Neighborhood
              </h1>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                Skip risky social-media groups. Bechedaw.com connects verified sellers and smart buyers with moderated listings, secure online checkout, and an AI shopping assistant.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/register?role=sell" className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover">
                  Start Selling <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/listings" className="rounded-lg border border-border-subtle bg-canvas px-6 py-3 text-sm font-bold text-text-primary hover:border-brand hover:text-brand">
                  Explore Listings
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80"
                alt="Bechedaw community marketplace"
                fill
                priority
                className="object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Featured Listings */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-sidebar">Featured Listings</h2>
              <p className="text-sm text-text-muted">Hand-picked, admin-approved pre-owned finds.</p>
            </div>
            <Link href="/listings" className="text-sm font-semibold text-brand hover:underline">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-xl border border-border-subtle bg-neutral-bg" />
              ))}
            </div>
          ) : featured.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((item) => (
                <ListingCard key={item._id} listing={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border-subtle bg-surface p-10 text-center text-sm text-text-muted">
              No featured listings available yet. Check back soon!
            </div>
          )}
        </section>

        {/* Popular Categories */}
        <section className="bg-surface py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-sidebar">Popular Categories</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/listings?category=${cat._id}`}
                  className="group overflow-hidden rounded-xl border border-border-subtle bg-canvas transition hover:border-brand"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image src={cat.image || FALLBACK_IMG} alt={cat.name} fill className="object-cover transition group-hover:scale-105" />
                  </div>
                  <div className="p-3 text-center">
                    <p className="truncate text-sm font-bold text-text-primary">{cat.name}</p>
                    <p className="text-xs text-text-muted">{cat.listingCount || 0} items</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-sidebar">How Bechedaw.com Works</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-border-subtle bg-surface p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-text-primary">{title}</h3>
                <p className="mt-1 text-sm text-text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="border-y border-border-subtle bg-surface py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold text-sidebar">Why Choose Bechedaw.com?</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {BENEFITS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-xl border border-border-subtle bg-canvas p-5">
                  <Icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-3 text-sm font-bold text-sidebar">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Testimonials */}
        {reviews.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-sidebar">Community Reviews</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {reviews.slice(0, 3).map((r) => (
                <div key={r._id} className="rounded-xl border border-border-subtle bg-surface p-5">
                  <p className="text-sm font-bold text-accent">{"★".repeat(r.rating)}</p>
                  <p className="mt-2 text-sm text-text-primary">“{r.comment || "Smooth verified transaction!"}”</p>
                  <p className="mt-3 text-xs font-semibold text-text-muted">— {r.reviewerName} • {r.listingTitle}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-sidebar p-8 text-white md:flex-row md:items-center lg:p-12">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Turn Unused Items Into Cash Safely</h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                Apply to become a verified Bechedaw.com seller today and reach real local buyers with zero scam risk.
              </p>
            </div>
            <Link href="/become-seller" className="shrink-0 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover">
              Become a Seller
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;