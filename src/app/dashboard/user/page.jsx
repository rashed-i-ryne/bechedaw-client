"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate } from "@/lib/format";

const UserOverviewPage = () => {
  const [stats, setStats] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    Promise.all([apiFetch("/api/stats/user", { auth: true }), apiFetch("/api/users/me", { auth: true })])
      .then(([sRes, uRes]) => {
        setStats(sRes);
        setNotifications(uRes.notifications || []);
      })
      .catch((err) => toast.error(err.message));
  }, []);

  const markRead = async () => {
    await apiFetch("/api/users/notifications/read", { method: "PATCH", auth: true });
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  if (!stats) return <div className="h-40 animate-pulse rounded-xl bg-neutral-bg" />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Total Orders", stats.totalOrders],
          ["Total Amount Spent", formatBDT(stats.totalSpent)],
          ["Wishlist Count", stats.wishlistCount],
        ].map(([label, val]) => (
          <div key={label} className="rounded-xl border border-border-subtle bg-surface p-5">
            <p className="text-xs font-semibold uppercase text-text-muted">{label}</p>
            <p className="mt-2 text-2xl font-extrabold text-sidebar">{val}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold text-sidebar">Recent Orders</h2>
            <Link href="/dashboard/user/orders" className="text-xs font-semibold text-brand hover:underline">View All</Link>
          </div>
          {stats.recentOrders?.length ? (
            <div className="space-y-2">
              {stats.recentOrders.map((o) => (
                <Link key={o._id} href={`/dashboard/user/orders/${o._id}`} className="flex items-center justify-between rounded-lg border border-border-subtle p-3 hover:border-brand">
                  <div>
                    <p className="text-sm font-semibold">{o.listingSnapshot?.title || "Order"}</p>
                    <p className="text-xs text-text-muted">{formatDate(o.createdAt)} • {formatBDT(o.amount)}</p>
                  </div>
                  <StatusBadge value={o.status} />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-muted">No orders yet.</p>
          )}
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold text-sidebar">Notifications</h2>
            {notifications.some((n) => !n.isRead) && (
              <button type="button" onClick={markRead} className="text-xs font-semibold text-brand">Mark all read</button>
            )}
          </div>
          {notifications.length ? (
            <div className="space-y-2">
              {notifications.slice(0, 5).map((n) => (
                <div key={n._id} className={`rounded-lg border p-3 text-xs ${n.isRead ? "border-border-subtle opacity-70" : "border-brand/40 bg-brand-soft"}`}>
                  <p className="font-bold text-text-primary">{n.title}</p>
                  <p className="mt-0.5 text-text-muted">{n.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-muted">You are all caught up.</p>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-5">
        <h2 className="mb-3 font-bold text-sidebar">Recent Reviews</h2>
        {stats.recentReviews?.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {stats.recentReviews.map((r) => (
              <div key={r._id} className="rounded-lg border border-border-subtle p-3 text-sm">
                <p className="font-bold text-accent">{"★".repeat(r.rating)}</p>
                <p className="mt-1 text-text-primary">{r.comment}</p>
                <p className="mt-1 text-xs text-text-muted">{r.listingTitle}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-text-muted">No reviews submitted yet.</p>
        )}
      </div>
    </div>
  );
};

export default UserOverviewPage;