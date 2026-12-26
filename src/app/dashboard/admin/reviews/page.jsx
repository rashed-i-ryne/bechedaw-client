"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ConfirmButton from "@/components/ConfirmButton";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";

const AdminReviewsPage = () => {
  const [reviews, setReviews] = useState([]);

  const load = () =>
    apiFetch("/api/reviews/admin/all", { auth: true })
      .then((res) => setReviews(res.reviews || []))
      .catch((err) => toast.error(err.message));

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    try {
      await apiFetch(`/api/reviews/${id}`, { method: "DELETE", auth: true });
      toast.success("Review removed");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-3">
      {reviews.length ? (
        reviews.map((r) => (
          <div key={r._id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface p-5">
            <div>
              <p className="font-bold text-sidebar">{r.listingTitle} <span className="ml-2 text-accent">{"★".repeat(r.rating)}</span></p>
              <p className="mt-1 text-sm">{r.comment}</p>
              <p className="mt-1 text-xs text-text-muted">By {r.reviewerName} • {formatDate(r.createdAt)}</p>
            </div>
            <ConfirmButton label="Remove" title="Delete abusive review?" onConfirm={() => remove(r._id)} className="rounded bg-danger-bg px-3 py-1.5 text-xs font-semibold text-danger-text" />
          </div>
        ))
      ) : (
        <div className="rounded-xl border border-dashed border-border-subtle bg-surface p-10 text-center text-sm text-text-muted">No reviews found.</div>
      )}
    </div>
  );
};

export default AdminReviewsPage;