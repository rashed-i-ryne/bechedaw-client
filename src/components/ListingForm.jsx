"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

const CONDITIONS = ["new", "like-new", "used", "refurbished"];

const ListingForm = ({ initialData = {}, onSubmit, submitLabel = "Submit Listing", busy = false }) => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    categoryId: initialData.categoryId || "",
    condition: initialData.condition || "used",
    price: initialData.price || "",
    location: initialData.location || "",
    imagesText: Array.isArray(initialData.images) ? initialData.images.join("\n") : "",
  });

  useEffect(() => {
    apiFetch("/api/categories")
      .then((res) => setCategories(res.categories || []))
      .catch(() => {});
  }, []);

  const handleChange = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const images = form.imagesText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    onSubmit({
      title: form.title,
      description: form.description,
      categoryId: form.categoryId,
      condition: form.condition,
      price: Number(form.price),
      location: form.location,
      images,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border-subtle bg-surface p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Title</label>
          <input required value={form.title} onChange={handleChange("title")} className="mt-1 w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="text-sm font-semibold">Category</label>
          <select required value={form.categoryId} onChange={handleChange("categoryId")} className="mt-1 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm outline-none focus:border-brand">
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Price (BDT, min 60)</label>
          <input required type="number" min="60" value={form.price} onChange={handleChange("price")} className="mt-1 w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="text-sm font-semibold">Condition</label>
          <select value={form.condition} onChange={handleChange("condition")} className="mt-1 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm outline-none focus:border-brand">
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Location (City / Area)</label>
          <input required value={form.location} onChange={handleChange("location")} placeholder="e.g., Dhanmondi, Dhaka" className="mt-1 w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Description</label>
          <textarea required rows={4} value={form.description} onChange={handleChange("description")} className="mt-1 w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Image URLs (one per line, HTTPS)</label>
          <textarea required rows={3} value={form.imagesText} onChange={handleChange("imagesText")} placeholder="https://images.unsplash.com/..." className="mt-1 w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        </div>
      </div>
      <button type="submit" disabled={busy} className="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-60">
        {busy ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default ListingForm;