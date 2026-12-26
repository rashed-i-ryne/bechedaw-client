"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";

const UserReviewsPage = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    apiFetch("/api/reviews/me", { auth: true })
      .then((res) => setReviews(res.reviews || []))
      .catch((err) => toast.error(err.message));
  }, []);

  return (
    <div className="space-y-4">
      {reviews.length ? (
        reviews.map((r) => (
          <div key={r._id} className="rounded-xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sidebar">{r.listingTitle}</h3>
              <span className="text-sm font-bold text-accent">{"★".repeat(r.rating)}</span>
            </div>
            <p className="mt-2 text-sm text-text-primary">{r.comment}</p>
            <p className="mt-2 text-xs text-text-muted">{formatDate(r.createdAt)}</p>
          </div>
        ))
      ) : (
        <div className="rounded-xl border border-dashed border-border-subtle bg-surface p-10 text-center text-sm text-text-muted">
          No reviews submitted yet. Deliver an order to leave your first seller review.
        </div>
      )}
    </div>
  );
};

export default UserReviewsPage;