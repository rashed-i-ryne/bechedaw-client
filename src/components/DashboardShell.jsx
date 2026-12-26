"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, LogOut, Home } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { FALLBACK_IMG } from "@/lib/format";
import StatusBadge from "./StatusBadge";

const DashboardShell = ({ title, links, darkSidebar = false, children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const user = session?.user;

  const sideClass = darkSidebar
    ? "bg-sidebar text-slate-200 border-slate-800"
    : "bg-surface text-text-primary border-border-subtle";

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
  };

  return (
    <div className="flex min-h-screen w-full bg-canvas">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r transition-transform lg:static lg:translate-x-0 ${sideClass} ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-inherit px-5">
          <Link href="/" className="text-lg font-extrabold">
            Beche<span className="text-brand">daw</span>.com
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand text-white"
                    : darkSidebar
                    ? "hover:bg-slate-800"
                    : "text-text-muted hover:bg-brand-soft hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-inherit p-3">
          <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm opacity-80 hover:opacity-100">
            <Home className="h-4 w-4" /> Back to Store
          </Link>
          <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border-subtle bg-surface px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} className="rounded-lg border border-border-subtle p-2 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-bold text-sidebar">{title}</h1>
          </div>
          {user && (
            <div className="flex items-center gap-3">
              <StatusBadge value={user.role === "seller" ? `seller: ${user.sellerStatus}` : user.role} />
              <Image
                src={user.profileImage || user.image || FALLBACK_IMG}
                alt={user.name || "Avatar"}
                width={34}
                height={34}
                className="h-8 w-8 rounded-full object-cover"
              />
            </div>
          )}
        </header>

        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardShell;