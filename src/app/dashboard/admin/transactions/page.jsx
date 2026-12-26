"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const AdminTransactionsPage = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    apiFetch("/api/payments/transactions", { auth: true })
      .then((res) => setPayments(res.payments || []))
      .catch((err) => toast.error(err.message));
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
            <tr>
              <th className="p-3">Transaction ID</th>
              <th className="p-3">Order ID</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Method</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {payments.length ? (
              payments.map((p) => (
                <tr key={p._id}>
                  <td className="p-3 font-mono text-xs">{p.transactionId}</td>
                  <td className="p-3 font-mono text-xs">#{String(p.orderId).slice(-6)}</td>
                  <td className="p-3 font-bold">{formatBDT(p.amount)}</td>
                  <td className="p-3 capitalize">{p.method}</td>
                  <td className="p-3"><StatusBadge value={p.status} /></td>
                  <td className="p-3 text-xs text-text-muted">{formatDate(p.createdAt)}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={6} className="p-8 text-center text-text-muted">No payment transactions recorded yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTransactionsPage;