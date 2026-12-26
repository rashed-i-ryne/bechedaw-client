"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

const AdminSellersPage = () => {
  const [sellers, setSellers] = useState([]);
  const [apps, setApps] = useState([]);
  const [filter, setFilter] = useState("");

  const load = useCallback(() => {
    const qs = filter ? `&sellerStatus=${filter}` : "";
    Promise.all([
      apiFetch(`/api/users/admin/all?role=seller${qs}`, { auth: true }),
      apiFetch("/api/seller-applications/admin/all", { auth: true }),
    ])
      .then(([sRes, aRes]) => {
        setSellers(sRes.users || []);
        setApps(aRes.applications || []);
      })
      .catch((err) => toast.error(err.message));
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const setSellerStatus = async (id, body, msg) => {
    try {
      await apiFetch(`/api/users/admin/${id}`, { method: "PATCH", auth: true, body });
      toast.success(msg);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const reviewApp = async (id, decision) => {
    try {
      await apiFetch(`/api/seller-applications/${id}/review`, { method: "PATCH", auth: true, body: { decision } });
      toast.success(`Application ${decision}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="font-bold text-sidebar">Seller Upgrade Applications</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {apps.length ? apps.map((a) => (
            <div key={a._id} className="rounded-xl border border-border-subtle bg-surface p-4 text-sm">
              <div className="flex items-center justify-between">
                <p className="font-bold">{a.businessName}</p>
                <StatusBadge value={a.status} />
              </div>
              <p className="text-xs text-text-muted">{a.applicantName} ({a.applicantEmail})</p>
              <p className="mt-1 text-xs">{a.businessDescription}</p>
              {a.status === "pending" && (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => reviewApp(a._id, "approved")} className="rounded bg-success-bg px-3 py-1 text-xs font-semibold text-success-text">Approve</button>
                  <button type="button" onClick={() => reviewApp(a._id, "rejected")} className="rounded bg-danger-bg px-3 py-1 text-xs font-semibold text-danger-text">Reject</button>
                </div>
              )}
            </div>
          )) : <p className="text-sm text-text-muted">No applications submitted yet.</p>}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sidebar">All Seller Accounts</h2>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-sm">
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
                <tr>
                  <th className="p-3">Seller</th>
                  <th className="p-3">Business</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {sellers.map((s) => (
                  <tr key={s.id}>
                    <td className="p-3"><p className="font-semibold">{s.name}</p><p className="text-xs text-text-muted">{s.email}</p></td>
                    <td className="p-3">{s.businessName || "-"}</td>
                    <td className="p-3"><StatusBadge value={s.isBanned ? "banned" : s.sellerStatus} /></td>
                    <td className="space-x-2 p-3 text-right">
                      {s.sellerStatus !== "approved" && (
                        <button type="button" onClick={() => setSellerStatus(s.id, { sellerStatus: "approved" }, "Seller approved!")} className="rounded bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-text">Approve</button>
                      )}
                      {s.sellerStatus === "pending" && (
                        <button type="button" onClick={() => setSellerStatus(s.id, { sellerStatus: "rejected" }, "Seller rejected")} className="rounded bg-warning-bg px-2.5 py-1 text-xs font-semibold text-warning-text">Reject</button>
                      )}
                      <button type="button" onClick={() => setSellerStatus(s.id, { isBanned: !s.isBanned }, s.isBanned ? "Seller restored" : "Seller suspended")} className="rounded bg-danger-bg px-2.5 py-1 text-xs font-semibold text-danger-text">
                        {s.isBanned ? "Restore" : "Suspend"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSellersPage;