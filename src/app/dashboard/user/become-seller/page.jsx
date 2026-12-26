"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

const UserBecomeSellerPage = () => {
  const router = useRouter();
  const [state, setState] = useState(null);
  const [form, setForm] = useState({ businessName: "", businessDescription: "", nidOrDocument: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    apiFetch("/api/seller-applications/me", { auth: true })
      .then((res) => {
        setState(res);
        if (res.role === "seller" && res.sellerStatus === "approved") router.replace("/dashboard/seller");
      })
      .catch(() => {});
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await apiFetch("/api/seller-applications", { method: "POST", auth: true, body: form });
      setState({ application: res.application, sellerStatus: "pending" });
      toast.success("Application submitted!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (state?.application?.status === "pending") {
    return (
      <div className="max-w-xl rounded-xl border border-border-subtle bg-surface p-6">
        <StatusBadge value="pending" />
        <h2 className="mt-3 text-xl font-bold text-sidebar">{state.application.businessName}</h2>
        <p className="mt-1 text-sm text-text-muted">Your seller application is currently under admin review.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-bold text-sidebar">Apply for a Seller Account</h2>
      {state?.application?.status === "rejected" && (
        <p className="rounded-lg bg-danger-bg p-3 text-xs text-danger-text">Previous application rejected. You may submit an updated application.</p>
      )}
      <input required placeholder="Business / Shop Name" value={form.businessName} onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <textarea required rows={3} placeholder="Business description" value={form.businessDescription} onChange={(e) => setForm((p) => ({ ...p, businessDescription: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <input required placeholder="NID or Document URL (HTTPS)" value={form.nidOrDocument} onChange={(e) => setForm((p) => ({ ...p, nidOrDocument: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
      <button type="submit" disabled={busy} className="rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60">
        {busy ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
};

export default UserBecomeSellerPage;