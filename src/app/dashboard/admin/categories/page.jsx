"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ConfirmButton from "@/components/ConfirmButton";
import { apiFetch } from "@/lib/api";

const EMPTY = { name: "", description: "", image: "", isActive: true };

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);

  const load = () =>
    apiFetch("/api/categories?all=true")
      .then((res) => setCategories(res.categories || []))
      .catch((err) => toast.error(err.message));

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(editingId ? `/api/categories/${editingId}` : "/api/categories", {
        method: editingId ? "PATCH" : "POST",
        auth: true,
        body: form,
      });
      toast.success(editingId ? "Category updated!" : "Category created!");
      setForm(EMPTY);
      setEditingId(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiFetch(`/api/categories/${id}`, { method: "DELETE", auth: true });
      toast.success("Category deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border border-border-subtle bg-surface p-5 md:grid-cols-4">
        <input required placeholder="Category Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="rounded-lg border border-border-subtle px-3 py-2 text-sm" />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="rounded-lg border border-border-subtle px-3 py-2 text-sm" />
        <input placeholder="Image URL" value={form.image} onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))} className="rounded-lg border border-border-subtle px-3 py-2 text-sm" />
        <button type="submit" className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover">
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </form>

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] text-left text-sm">
            <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Listings</th>
                <th className="p-3">Active</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {categories.map((c) => (
                <tr key={c._id}>
                  <td className="p-3 font-semibold">{c.name}</td>
                  <td className="p-3">{c.listingCount || 0}</td>
                  <td className="p-3">{c.isActive ? "Yes" : "No"}</td>
                  <td className="space-x-3 p-3 text-right">
                    <button type="button" onClick={() => { setEditingId(c._id); setForm({ name: c.name, description: c.description || "", image: c.image || "", isActive: Boolean(c.isActive) }); }} className="font-semibold text-brand">Edit</button>
                    <ConfirmButton label="Delete" title="Delete category?" message="Categories with attached listings cannot be deleted." onConfirm={() => handleDelete(c._id)} className="font-semibold text-danger-text" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCategoriesPage;