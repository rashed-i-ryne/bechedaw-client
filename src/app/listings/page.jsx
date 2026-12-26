"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import { apiFetch } from "@/lib/api";

const ListingsInner = () => {
  const sp = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [listings, setListings] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: sp.get("search") || "",
    category: sp.get("category") || "",
    condition: "",
    location: "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
    page: 1,
  });

  useEffect(() => {
    apiFetch("/api/categories")
      .then((r) => setCategories(r.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== "" && v !== null) qs.set(k, String(v));
    });
    qs.set("limit", "8");

    apiFetch(`/api/listings?${qs.toString()}`)
      .then((res) => {
        if (!active) return;
        setListings(res.listings || []);
        setPagination(res.pagination || { page: 1, totalPages: 1, total: 0 });
      })
      .catch(() => {
        if (!active) return;
        setListings([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filters]);

  const setField = (k) => (e) => {
    setLoading(true);
    setFilters((p) => ({ ...p, [k]: e.target.value, page: 1 }));
  };

  const goToPage = (nextPage) => {
    if (nextPage === filters.page || nextPage < 1 || nextPage > pagination.totalPages) return;
    setLoading(true);
    setFilters((p) => ({ ...p, page: nextPage }));
  };

  return (
    <main className="mx-auto max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-sidebar">Browse Pre-Owned Listings</h1>
      <p className="mt-1 text-sm text-text-muted">{pagination.total} verified listings found</p>

      <div className="mt-6 grid gap-3 rounded-xl border border-border-subtle bg-surface p-4 md:grid-cols-4 lg:grid-cols-7">
        <input
          value={filters.search}
          onChange={setField("search")}
          placeholder="Search keyword..."
          className="rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand lg:col-span-2"
        />
        <select
          value={filters.category}
          onChange={setField("category")}
          className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={filters.condition}
          onChange={setField("condition")}
          className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm"
        >
          <option value="">Any Condition</option>
          {["new", "like-new", "used", "refurbished"].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          value={filters.location}
          onChange={setField("location")}
          placeholder="Location"
          className="rounded-lg border border-border-subtle px-3 py-2 text-sm"
        />
        <div className="flex gap-1.5">
          <input
            type="number"
            value={filters.minPrice}
            onChange={setField("minPrice")}
            placeholder="Min ৳"
            className="w-1/2 rounded-lg border border-border-subtle px-2 py-2 text-sm"
          />
          <input
            type="number"
            value={filters.maxPrice}
            onChange={setField("maxPrice")}
            placeholder="Max ৳"
            className="w-1/2 rounded-lg border border-border-subtle px-2 py-2 text-sm"
          />
        </div>
        <select
          value={filters.sort}
          onChange={setField("sort")}
          className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-xl bg-neutral-bg" />
            ))}
          </div>
        ) : listings.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listings.map((item) => (
              <ListingCard key={item._id} listing={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border-subtle bg-surface p-12 text-center text-sm text-text-muted">
            No listings match your filters. Try adjusting price or keywords.
          </div>
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={filters.page <= 1}
            onClick={() => goToPage(filters.page - 1)}
            className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-semibold disabled:opacity-40"
          >
            Prev
          </button>
          {Array.from({ length: pagination.totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goToPage(i + 1)}
              className={`h-9 w-9 rounded-lg text-sm font-bold ${
                pagination.page === i + 1 ? "bg-brand text-white" : "border border-border-subtle bg-surface"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            disabled={filters.page >= pagination.totalPages}
            onClick={() => goToPage(filters.page + 1)}
            className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-semibold disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
};

const BrowseListingsPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <Suspense fallback={<div className="flex-1 p-12 text-center text-sm text-text-muted">Loading listings...</div>}>
      <ListingsInner />
    </Suspense>
    <Footer />
  </div>
);

export default BrowseListingsPage;