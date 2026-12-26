"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import ConfirmButton from "@/components/ConfirmButton";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

const AdminListingsPage = () => {
  const [listings, setListings] = useState([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const load = useCallback(() => {
    const qs = new URLSearchParams();
    if (status) qs.set("status", status);
    if (search.trim()) qs.set("search", search.trim());
    apiFetch(`/api/listings/admin/all?${qs.toString()}`, { auth: true })
      .then((res) => setListings(res.listings || []))
      .catch((err) => toast.error(err.message));
  }, [status, search]);

  useEffect(() => {
    load();
  }, [load]);

  const moderate = async (id, body, msg) => {
    try {
      await apiFetch(`/api/listings/${id}/moderate`, { method: "PATCH", auth: true, body });
      toast.success(msg);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    try {
      const res = await apiFetch(`/api/listings/${id}`, { method: "DELETE", auth: true });
      toast.success(res.message);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search listings..." className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm outline-none focus:border-brand" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm">
          <option value="">All Statuses</option>
          {["pending", "approved", "rejected", "sold"].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
                <th className="p-3">Featured</th>
                <th className="p-3 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {listings.map((l) => (
                <tr key={l._id}>
                  <td className="p-3 font-semibold">{l.title}</td>
                  <td className="p-3 text-xs">{l.categoryName}</td>
                  <td className="p-3 font-bold">{formatBDT(l.price)}</td>
                  <td className="p-3"><StatusBadge value={l.status} /></td>
                  <td className="p-3">
                    <button type="button" onClick={() => moderate(l._id, { isFeatured: !l.isFeatured }, l.isFeatured ? "Unfeatured" : "Featured!")} className={`rounded px-2 py-0.5 text-xs font-semibold ${l.isFeatured ? "bg-violet-bg text-violet-text" : "bg-neutral-bg text-neutral-text"}`}>
                      {l.isFeatured ? "Featured" : "Set Featured"}
                    </button>
                  </td>
                  <td className="space-x-2 p-3 text-right">
                    {l.status !== "approved" && (
                      <button type="button" onClick={() => moderate(l._id, { status: "approved" }, "Listing approved")} className="rounded bg-success-bg px-2 py-1 text-xs font-semibold text-success-text">Approve</button>
                    )}
                    {l.status !== "rejected" && (
                      <button type="button" onClick={() => moderate(l._id, { status: "rejected" }, "Listing rejected")} className="rounded bg-warning-bg px-2 py-1 text-xs font-semibold text-warning-text">Reject</button>
                    )}
                    <ConfirmButton label="Remove" title="Remove listing?" onConfirm={() => remove(l._id)} className="text-xs font-semibold text-danger-text hover:underline" />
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

export default AdminListingsPage;