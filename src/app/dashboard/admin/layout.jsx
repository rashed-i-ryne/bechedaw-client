"use client";
import RoleGuard from "@/components/RoleGuard";
import DashboardShell from "@/components/DashboardShell";

const LINKS = [
  { href: "/dashboard/admin", label: "Analytics Overview" },
  { href: "/dashboard/admin/users", label: "Manage Users" },
  { href: "/dashboard/admin/sellers", label: "Manage Sellers" },
  { href: "/dashboard/admin/listings", label: "Manage Listings" },
  { href: "/dashboard/admin/categories", label: "Manage Categories" },
  { href: "/dashboard/admin/orders", label: "Manage Orders" },
  { href: "/dashboard/admin/transactions", label: "Transactions" },
  { href: "/dashboard/admin/reviews", label: "Manage Reviews" },
];

const AdminDashboardLayout = ({ children }) => (
  <RoleGuard allowedRoles={["admin"]}>
    <DashboardShell title="Admin Control Panel" links={LINKS} darkSidebar>
      {children}
    </DashboardShell>
  </RoleGuard>
);

export default AdminDashboardLayout;