"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

const SellerSalesPage = () => {
  const [orders, setOrders] = useState([]);

  const load = () =>
    apiFetch("/api/orders/seller/sales", { auth: true })
      .then((res) => setOrders(res.orders || []))
      .catch((err) => toast.error(err.message));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/api/orders/${id}/status`, { method: "PATCH", auth: true, body: { status } });
      toast.success(`Marked as ${status}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
            <tr>
              <th className="p-3">Item</th>
              <th className="p-3">Buyer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Fulfillment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {orders.length ? (
              orders.map((o) => (
                <tr key={o._id}>
                  <td className="p-3 font-semibold">{o.listingTitle}</td>
                  <td className="p-3 text-xs">{o.buyerName}<br /><span className="text-text-muted">{o.buyerEmail}</span></td>
                  <td className="p-3 font-bold">{formatBDT(o.amount)}</td>
                  <td className="p-3"><StatusBadge value={o.paymentStatus} /></td>
                  <td className="p-3"><StatusBadge value={o.status} /></td>
                  <td className="space-x-2 p-3 text-right">
                    {o.paymentStatus === "paid" && o.status === "confirmed" && (
                      <button type="button" onClick={() => updateStatus(o._id, "shipped")} className="rounded bg-info-bg px-2.5 py-1 text-xs font-semibold text-info-text">Mark Shipped</button>
                    )}
                    {o.status === "shipped" && (
                      <button type="button" onClick={() => updateStatus(o._id, "delivered")} className="rounded bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-text">Mark Delivered</button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={6} className="p-8 text-center text-text-muted">No sales yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SellerSalesPage;