"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import ConfirmButton from "@/components/ConfirmButton";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const SellerListingsPage = () => {
  const [listings, setListings] = useState([]);

  const load = () =>
    apiFetch("/api/listings/seller/me", { auth: true })
      .then((res) => setListings(res.listings || []))
      .catch((err) => toast.error(err.message));

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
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
      <div className="flex justify-end">
        <Link href="/dashboard/seller/listings/create" className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover">+ New Listing</Link>
      </div>
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
                <th className="p-3">Views</th>
                <th className="p-3">Created</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {listings.length ? (
                listings.map((l) => (
                  <tr key={l._id}>
                    <td className="p-3 font-semibold">{l.title}</td>
                    <td className="p-3 font-bold">{formatBDT(l.price)}</td>
                    <td className="p-3"><StatusBadge value={l.status} /></td>
                    <td className="p-3">{l.views}</td>
                    <td className="p-3 text-xs text-text-muted">{formatDate(l.createdAt)}</td>
                    <td className="space-x-3 p-3 text-right">
                      <Link href={`/dashboard/seller/listings/${l._id}/edit`} className="font-semibold text-brand hover:underline">Edit</Link>
                      <ConfirmButton label="Delete" title="Delete listing?" message="Listings with existing orders are archived automatically to preserve order history." onConfirm={() => handleDelete(l._id)} className="font-semibold text-danger-text hover:underline" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={6} className="p-8 text-center text-text-muted">No listings created yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerListingsPage;