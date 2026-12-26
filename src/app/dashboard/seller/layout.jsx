"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import RoleGuard from "@/components/RoleGuard";
import DashboardShell from "@/components/DashboardShell";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

const LINKS = [
  { href: "/dashboard/seller", label: "Overview" },
  { href: "/dashboard/seller/listings", label: "My Listings" },
  { href: "/dashboard/seller/listings/create", label: "Create Listing" },
  { href: "/dashboard/seller/sales", label: "My Sales" },
  { href: "/dashboard/seller/purchases", label: "My Purchases" },
  { href: "/dashboard/seller/profile", label: "Seller Profile" },
];

const SellerGate = ({ children }) => {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true })
      .then((res) => setAccount(res.user))
      .catch(() => setAccount({ sellerStatus: "pending" }));
  }, []);

  if (!account) return <div className="h-40 animate-pulse rounded-xl bg-neutral-bg" />;

  if (account.role === "seller" && account.sellerStatus !== "approved") {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-border-subtle bg-surface p-8 text-center">
        <StatusBadge value={account.sellerStatus} />
        <h2 className="mt-4 text-2xl font-extrabold text-sidebar">Seller Account {account.sellerStatus}</h2>
        <p className="mt-2 text-sm text-text-muted">
          {account.sellerStatus === "rejected"
            ? "Your seller request was not approved. Please submit updated details to reapply."
            : "Your seller account is awaiting admin approval. Listing creation will unlock as soon as you are verified."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/dashboard/user/become-seller" className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white">Application Status</Link>
          <Link href="/" className="rounded-lg border border-border-subtle px-5 py-2 text-sm font-semibold">Back Home</Link>
        </div>
      </div>
    );
  }

  return children;
};

const SellerDashboardLayout = ({ children }) => (
  <RoleGuard allowedRoles={["seller", "admin"]}>
    <DashboardShell title="Seller Dashboard" links={LINKS}>
      <SellerGate>{children}</SellerGate>
    </DashboardShell>
  </RoleGuard>
);

export default SellerDashboardLayout;