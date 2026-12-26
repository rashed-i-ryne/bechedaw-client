"use client";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import StatusBadge from "@/components/StatusBadge";
import ConfirmButton from "@/components/ConfirmButton";
import { apiFetch } from "@/lib/api";
import { formatBDT, formatDate, FALLBACK_IMG } from "@/lib/format";

const OrderDetailsPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch(`/api/orders/${id}`, { auth: true })
      .then((res) => setData(res))
      .catch((err) => toast.error(err.message));
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const handlePayNow = async () => {
    setBusy(true);
    try {
      const res = await apiFetch("/api/payments/create-checkout-session", { method: "POST", auth: true, body: { orderId: id } });
      window.location.href = res.url;
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };

  const updateStatus = async (status) => {
    try {
      await apiFetch(`/api/orders/${id}/status`, { method: "PATCH", auth: true, body: { status } });
      toast.success(`Order updated to ${status}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await apiFetch("/api/reviews", { method: "POST", auth: true, body: { orderId: id, rating: Number(rating), comment } });
      toast.success("Review submitted!");
      setComment("");
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const downloadReceipt = () => {
    const { order, payment } = data;
    const text = [
      "BECEDAW.COM — PAYMENT RECEIPT",
      "--------------------------------",
      `Order ID: ${order._id}`,
      `Item: ${order.listingTitle}`,
      `Seller: ${order.sellerName}`,
      `Buyer: ${order.buyerName} (${order.buyerEmail})`,
      `Amount Paid: ${order.amount} BDT`,
      `Payment Method: ${payment?.method || "stripe"}`,
      `Transaction ID: ${payment?.transactionId || "N/A"}`,
      `Status: ${order.paymentStatus} / ${order.status}`,
      `Date: ${formatDate(payment?.createdAt || order.createdAt)}`,
      `Shipping Address: ${order.shippingAddress}`,
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bechedaw-receipt-${order._id.slice(-6)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!data) return <div className="h-48 animate-pulse rounded-xl bg-neutral-bg" />;
  const { order, payment, review } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 rounded-xl border border-border-subtle bg-surface p-6 md:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-bg">
          <Image src={order.listingImage || FALLBACK_IMG} alt={order.listingTitle} fill className="object-cover" />
        </div>
        <div className="space-y-2 md:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge value={order.paymentStatus} />
            <StatusBadge value={order.status} />
          </div>
          <h2 className="text-2xl font-extrabold text-sidebar">{order.listingTitle}</h2>
          <p className="text-xl font-bold text-brand">{formatBDT(order.amount)}</p>
          <p className="text-sm text-text-muted">Seller: <strong className="text-text-primary">{order.sellerName}</strong></p>
          <p className="text-sm text-text-muted">Shipping: {order.shippingAddress}</p>
          {payment?.transactionId && <p className="font-mono text-xs text-text-muted">Transaction ID: {payment.transactionId}</p>}

          <div className="flex flex-wrap gap-2 pt-3">
            {order.paymentStatus !== "paid" && order.status === "pending" && (
              <>
                <button type="button" disabled={busy} onClick={handlePayNow} className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover">Pay Now</button>
                <ConfirmButton label="Cancel Order" title="Cancel this order?" onConfirm={() => updateStatus("cancelled")} className="rounded-lg border border-danger-text px-4 py-2 text-sm font-semibold text-danger-text" />
              </>
            )}
            {order.status === "shipped" && (
              <button type="button" onClick={() => updateStatus("delivered")} className="rounded-lg bg-success-text px-4 py-2 text-sm font-bold text-white">Mark as Delivered</button>
            )}
            {order.paymentStatus === "paid" && (
              <button type="button" onClick={downloadReceipt} className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-semibold hover:border-brand">Download Receipt</button>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-6">
        <h3 className="font-bold text-sidebar">Order Timeline</h3>
        <ol className="mt-3 space-y-2 border-l-2 border-brand/30 pl-4 text-sm">
          {(order.timeline || []).map((t, idx) => (
            <li key={idx}>
              <span className="font-semibold capitalize">{t.status}</span> — <span className="text-text-muted">{t.note} ({formatDate(t.at)})</span>
            </li>
          ))}
        </ol>
      </div>

      {order.status === "delivered" && (
        <div className="rounded-xl border border-border-subtle bg-surface p-6">
          <h3 className="font-bold text-sidebar">Your Review</h3>
          {review ? (
            <div className="mt-2">
              <p className="text-accent">{"★".repeat(review.rating)}</p>
              <p className="mt-1 text-sm">{review.comment}</p>
            </div>
          ) : (
            <form onSubmit={submitReview} className="mt-3 space-y-3">
              <select value={rating} onChange={(e) => setRating(e.target.value)} className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm">
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>)}
              </select>
              <textarea required rows={3} placeholder="Share your experience with this seller..." value={comment} onChange={(e) => setComment(e.target.value)} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
              <button type="submit" disabled={busy} className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-hover">Submit Review</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default OrderDetailsPage;