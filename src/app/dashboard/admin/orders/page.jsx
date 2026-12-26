"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import ConfirmButton from "@/components/ConfirmButton";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const load = useCallback(() => {
    const qs = new URLSearchParams();
    if (search.trim()) qs.set("search", search.trim());
    if (status) qs.set("status", status);
    apiFetch(`/api/orders/admin/all?${qs.toString()}`, { auth: true })
      .then((res) => setOrders(res.orders || []))
      .catch((err) => toast.error(err.message));
  }, [search, status]);

  useEffect(() => {
    load();
  }, [load]);

  const refundOrder = async (id) => {
    try {
      await apiFetch(`/api/orders/${id}/status`, { method: "PATCH", auth: true, body: { status: "refunded" } });
      toast.success("Order refunded and listing re-opened.");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by ID or item title..." className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm">
          <option value="">All Statuses</option>
          {["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Buyer</th>
                <th className="p-3">Seller</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="p-3"><p className="font-semibold">{o.listingTitle}</p><p className="font-mono text-xs text-text-muted">#{o._id.slice(-6)}</p></td>
                  <td className="p-3 text-xs">{o.buyerName}</td>
                  <td className="p-3 text-xs">{o.sellerName}</td>
                  <td className="p-3 font-bold">{formatBDT(o.amount)}</td>
                  <td className="p-3"><StatusBadge value={o.paymentStatus} /></td>
                  <td className="p-3"><StatusBadge value={o.status} /></td>
                  <td className="p-3 text-xs text-text-muted">{formatDate(o.createdAt)}</td>
                  <td className="p-3 text-right">
                    {o.paymentStatus === "paid" && o.status !== "refunded" && (
                      <ConfirmButton label="Refund" title="Refund this order?" onConfirm={() => refundOrder(o._id)} className="rounded bg-neutral-bg px-2.5 py-1 text-xs font-semibold text-neutral-text" />
                    )}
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

export default AdminOrdersPage;