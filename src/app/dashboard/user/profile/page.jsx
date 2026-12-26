"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";

const UserProfilePage = () => {
  const [form, setForm] = useState({ name: "", phone: "", address: "", profileImage: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true })
      .then(({ user }) => setForm({ name: user.name || "", phone: user.phone || "", address: user.address || "", profileImage: user.profileImage || "" }))
      .catch((err) => toast.error(err.message));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await apiFetch("/api/users/me", { method: "PATCH", auth: true, body: form });
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-xl space-y-4 rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-bold text-sidebar">Profile Settings</h2>
      <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <input placeholder="Phone Number" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <input placeholder="Shipping Address" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <input placeholder="Profile Image URL" value={form.profileImage} onChange={(e) => setForm((p) => ({ ...p, profileImage: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <button type="submit" disabled={busy} className="rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60">
        {busy ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
};

export default UserProfilePage;