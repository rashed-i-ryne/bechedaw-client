"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { apiFetch } from "@/lib/api";

const SuccessInner = () => {
  const sp = useSearchParams();
  const sessionId = sp.get("session_id");
  const orderId = sp.get("order_id");
  const [state, setState] = useState({ status: "loading", message: "Verifying your payment securely...", tx: "" });

  useEffect(() => {
    if (!sessionId) {
      setState({ status: "error", message: "Missing payment session reference.", tx: "" });
      return;
    }
    apiFetch("/api/payments/verify-session", { method: "POST", auth: true, body: { sessionId } })
      .then((res) => setState({ status: "ok", message: res.message, tx: res.transactionId }))
      .catch((err) => setState({ status: "error", message: err.message, tx: "" }));
  }, [sessionId]);

  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 items-center px-4 py-16">
      <div className="w-full rounded-2xl border border-border-subtle bg-surface p-8 text-center">
        {state.status === "loading" && <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-border-subtle border-t-brand" />}
        {state.status === "ok" && <CheckCircle2 className="mx-auto h-12 w-12 text-success-text" />}
        <h1 className="mt-4 text-2xl font-extrabold text-sidebar">
          {state.status === "ok" ? "Payment Confirmed!" : state.status === "error" ? "Verification Issue" : "Verifying Payment..."}
        </h1>
        <p className="mt-2 text-sm text-text-muted">{state.message}</p>
        {state.tx && <p className="mt-2 text-xs font-mono text-text-muted">Transaction: {state.tx}</p>}
        <div className="mt-6 flex justify-center gap-3">
          {orderId && <Link href={`/dashboard/user/orders/${orderId}`} className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-hover">View Order</Link>}
          <Link href="/listings" className="rounded-lg border border-border-subtle px-5 py-2 text-sm font-semibold">Continue Browsing</Link>
        </div>
      </div>
    </main>
  );
};

const CheckoutSuccessPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <Suspense fallback={<div className="flex-1 p-12 text-center text-sm text-text-muted">Loading...</div>}>
      <SuccessInner />
    </Suspense>
    <Footer />
  </div>
);

export default CheckoutSuccessPage;