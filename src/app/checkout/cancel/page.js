"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CancelInner = () => {
  const orderId = useSearchParams().get("order_id");
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 items-center px-4 py-16">
      <div className="w-full rounded-2xl border border-border-subtle bg-surface p-8 text-center">
        <XCircle className="mx-auto h-12 w-12 text-danger-text" />
        <h1 className="mt-4 text-2xl font-extrabold text-sidebar">Payment Cancelled</h1>
        <p className="mt-2 text-sm text-text-muted">No charge was made. You can retry payment from your orders page.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href={orderId ? `/dashboard/user/orders/${orderId}` : "/dashboard/user/orders"} className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-hover">My Orders</Link>
          <Link href="/listings" className="rounded-lg border border-border-subtle px-5 py-2 text-sm font-semibold">Browse Listings</Link>
        </div>
      </div>
    </main>
  );
};

const CheckoutCancelPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <Suspense fallback={<div className="flex-1 p-12 text-center text-sm text-text-muted">Loading...</div>}>
      <CancelInner />
    </Suspense>
    <Footer />
  </div>
);

export default CheckoutCancelPage;