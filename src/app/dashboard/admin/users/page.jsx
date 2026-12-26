"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const load = useCallback(() => {
    const qs = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
    apiFetch(`/api/users/admin/all${qs}`, { auth: true })
      .then((res) => setUsers(res.users || []))
      .catch((err) => toast.error(err.message));
  }, [search]);

  useEffect(() => {
    load();
  }, [load]);

  const updateUser = async (id, body, msg) => {
    try {
      await apiFetch(`/api/users/admin/${id}`, { method: "PATCH", auth: true, body });
      toast.success(msg);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-4">
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users by name or email..." className="w-full max-w-sm rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm outline-none focus:border-brand" />
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-text-muted">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-3 font-semibold">{u.name}</td>
                  <td className="p-3 text-xs text-text-muted">{u.email}</td>
                  <td className="p-3 capitalize">{u.role}</td>
                  <td className="p-3"><StatusBadge value={u.isBanned ? "banned" : "active"} /></td>
                  <td className="space-x-2 p-3 text-right">
                    {u.role === "user" && (
                      <button type="button" onClick={() => updateUser(u.id, { role: "seller", sellerStatus: "approved" }, "Promoted to approved seller!")} className="rounded bg-info-bg px-2.5 py-1 text-xs font-semibold text-info-text">Promote Seller</button>
                    )}
                    {u.role !== "admin" && (
                      <button type="button" onClick={() => updateUser(u.id, { isBanned: !u.isBanned }, u.isBanned ? "User unbanned" : "User banned")} className="rounded bg-danger-bg px-2.5 py-1 text-xs font-semibold text-danger-text">
                        {u.isBanned ? "Unban" : "Ban"}
                      </button>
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

export default AdminUsersPage;