"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const UserOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    apiFetch("/api/orders/me", { auth: true })
      .then((res) => setOrders(res.orders || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const markDelivered = async (id) => {
    try {
      await apiFetch(`/api/orders/${id}/status`, { method: "PATCH", auth: true, body: { status: "delivered" } });
      toast.success("Order marked as delivered!");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <div className="h-40 animate-pulse rounded-xl bg-neutral-bg" />;

  return (
    <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">Listing</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {orders.length ? (
              orders.map((o) => (
                <tr key={o._id}>
                  <td className="p-3 font-mono text-xs">#{o._id.slice(-6)}</td>
                  <td className="p-3 font-semibold">{o.listingTitle}</td>
                  <td className="p-3 font-bold">{formatBDT(o.amount)}</td>
                  <td className="p-3"><StatusBadge value={o.paymentStatus} /></td>
                  <td className="p-3"><StatusBadge value={o.status} /></td>
                  <td className="p-3 text-xs text-text-muted">{formatDate(o.createdAt)}</td>
                  <td className="space-x-2 p-3 text-right">
                    <Link href={`/dashboard/user/orders/${o._id}`} className="font-semibold text-brand hover:underline">Details</Link>
                    {o.status === "shipped" && (
                      <button type="button" onClick={() => markDelivered(o._id)} className="rounded bg-success-bg px-2 py-1 text-xs font-semibold text-success-text">Mark Delivered</button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={7} className="p-8 text-center text-text-muted">You have not placed any orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserOrdersPage;