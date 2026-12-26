"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

const BecomeSellerPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [appState, setAppState] = useState(null);
  const [form, setForm] = useState({ businessName: "", businessDescription: "", nidOrDocument: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    apiFetch("/api/seller-applications/me", { auth: true })
      .then((res) => {
        setAppState(res);
        if (res.role === "seller" && res.sellerStatus === "approved") router.replace("/dashboard/seller");
      })
      .catch(() => {});
  }, [session, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await apiFetch("/api/seller-applications", { method: "POST", auth: true, body: form });
      setAppState({ application: res.application, sellerStatus: "pending", role: session.user.role });
      toast.success("Seller application submitted for admin review!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-14">
        <h1 className="text-3xl font-extrabold text-sidebar">Become a Verified Seller</h1>
        <p className="mt-2 text-sm text-text-muted">Submit your shop details and NID/document link for admin verification.</p>

        {isPending ? (
          <div className="mt-6 h-40 animate-pulse rounded-xl bg-neutral-bg" />
        ) : !session?.user ? (
          <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-6 text-center">
            <p className="text-sm text-text-muted">Log in or register first to apply as a seller.</p>
            <div className="mt-4 flex justify-center gap-3">
              <Link href="/login" className="rounded-lg border border-border-subtle px-5 py-2 text-sm font-semibold">Login</Link>
              <Link href="/register?role=sell" className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white">Register to Sell</Link>
            </div>
          </div>
        ) : appState?.application?.status === "pending" ? (
          <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-6">
            <StatusBadge value="pending" />
            <h2 className="mt-3 text-lg font-bold text-sidebar">{appState.application.businessName}</h2>
            <p className="mt-1 text-sm text-text-muted">Your application is awaiting admin review. We will notify you once approved.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-xl border border-border-subtle bg-surface p-6">
            {appState?.application?.status === "rejected" && (
              <p className="rounded-lg bg-danger-bg p-3 text-xs font-medium text-danger-text">Your previous application was rejected. Update your details and reapply.</p>
            )}
            <input required placeholder="Business / Shop Name" value={form.businessName} onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
            <textarea required rows={3} placeholder="What do you plan to sell?" value={form.businessDescription} onChange={(e) => setForm((p) => ({ ...p, businessDescription: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
            <input required placeholder="NID / Verification Document URL (HTTPS)" value={form.nidOrDocument} onChange={(e) => setForm((p) => ({ ...p, nidOrDocument: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
            <button type="submit" disabled={busy} className="w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60">
              {busy ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BecomeSellerPage;