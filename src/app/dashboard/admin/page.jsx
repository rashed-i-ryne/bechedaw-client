"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { apiFetch } from "@/lib/api";
import { formatBDT } from "@/lib/format";

const PIE_COLORS = ["#C2410C", "#1E293B", "#D97706", "#059669", "#64748B"];

const AdminOverviewPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/api/stats/admin", { auth: true })
      .then((res) => setStats(res))
      .catch((err) => toast.error(err.message));
  }, []);

  if (!stats) return <div className="h-60 animate-pulse rounded-xl bg-neutral-bg" />;

  const totalListings = (stats.listingDistribution || []).reduce((acc, row) => acc + row.count, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ["Total Users", stats.totalUsers],
          ["Sellers (App/Pend)", `${stats.totalSellers} (${stats.approvedSellers}/${stats.pendingSellers})`],
          ["Total Listings", totalListings],
          ["Total Orders", stats.totalOrders],
          ["Total Revenue", formatBDT(stats.totalRevenue)],
        ].map(([label, val]) => (
          <div key={label} className="rounded-xl border border-border-subtle bg-surface p-5">
            <p className="text-xs font-semibold uppercase text-text-muted">{label}</p>
            <p className="mt-2 text-xl font-extrabold text-sidebar">{val}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h2 className="mb-4 font-bold text-sidebar">Monthly Listings & Orders</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={stats.monthlyTrends || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="listings" stroke="#C2410C" strokeWidth={2.5} />
              <Line type="monotone" dataKey="orders" stroke="#1E293B" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h2 className="mb-4 font-bold text-sidebar">Top Categories (Approved Listings)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats.topCategories || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="name" fontSize={11} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#D97706" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h2 className="mb-4 font-bold text-sidebar">Listing Status Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={stats.listingDistribution || []} dataKey="count" nameKey="status" outerRadius={90} label>
                {(stats.listingDistribution || []).map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h2 className="mb-4 font-bold text-sidebar">Seller Applications Breakdown</h2>
          {(stats.applicationBreakdown || []).length ? (
            <div className="space-y-2">
              {stats.applicationBreakdown.map((item) => (
                <div key={item.status} className="flex items-center justify-between rounded-lg border border-border-subtle p-3 text-sm">
                  <span className="font-semibold capitalize">{item.status}</span>
                  <span className="font-extrabold text-brand">{item.count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-muted">No seller applications submitted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;