"use client";
import RoleGuard from "@/components/RoleGuard";
import DashboardShell from "@/components/DashboardShell";

const LINKS = [
  { href: "/dashboard/user", label: "Overview" },
  { href: "/dashboard/user/orders", label: "My Orders" },
  { href: "/dashboard/user/reviews", label: "My Reviews" },
  { href: "/dashboard/user/become-seller", label: "Become a Seller" },
  { href: "/dashboard/user/profile", label: "Profile Settings" },
];

const UserDashboardLayout = ({ children }) => (
  <RoleGuard allowedRoles={["user", "seller", "admin"]}>
    <DashboardShell title="Buyer Dashboard" links={LINKS}>
      {children}
    </DashboardShell>
  </RoleGuard>
);

export default UserDashboardLayout;