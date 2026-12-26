"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const SellerOverviewPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/api/stats/seller", { auth: true })
      .then((res) => setStats(res))
      .catch((err) => toast.error(err.message));
  }, []);

  if (!stats) return <div className="h-48 animate-pulse rounded-xl bg-neutral-bg" />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Total Listings", `${stats.totalListings} (${stats.activeListings} live / ${stats.pendingListings} pending / ${stats.soldListings} sold)`],
          ["Orders Received", stats.totalOrders],
          ["Sales Revenue", formatBDT(stats.totalRevenue)],
          ["Pending Shipments", stats.pendingShipments],
        ].map(([label, val]) => (
          <div key={label} className="rounded-xl border border-border-subtle bg-surface p-5">
            <p className="text-xs font-semibold uppercase text-text-muted">{label}</p>
            <p className="mt-2 text-lg font-extrabold text-sidebar">{val}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-5">
        <h2 className="mb-4 font-bold text-sidebar">Monthly Revenue (BDT)</h2>
        {stats.monthlyRevenue?.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats.monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#C2410C" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="py-12 text-center text-sm text-text-muted">No paid sales recorded yet.</p>
        )}
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-5">
        <h2 className="mb-3 font-bold text-sidebar">Recent Orders</h2>
        {stats.recentOrders?.length ? (
          <div className="space-y-2">
            {stats.recentOrders.map((o) => (
              <div key={o._id} className="flex items-center justify-between rounded-lg border border-border-subtle p-3 text-sm">
                <div>
                  <p className="font-semibold">{o.listingSnapshot?.title || "Item"}</p>
                  <p className="text-xs text-text-muted">{formatDate(o.createdAt)} • {formatBDT(o.amount)}</p>
                </div>
                <StatusBadge value={o.status} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-text-muted">No incoming orders yet.</p>
        )}
      </div>
    </div>
  );
};

export default SellerOverviewPage;