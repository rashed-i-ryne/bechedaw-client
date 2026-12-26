"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Menu, X, Search, ShoppingBag, LogOut, LayoutDashboard, Package, User, List } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { dashboardPathForRole, FALLBACK_IMG } from "@/lib/format";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [q, setQ] = useState("");

  const user = session?.user;
  const dashHref = dashboardPathForRole(user?.role);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/listings?search=${encodeURIComponent(query)}` : "/listings");
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    await authClient.signOut();
    setDropOpen(false);
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-sidebar">
            Beche<span className="text-brand">daw</span>.com
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-text-muted transition hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="hidden flex-1 max-w-xs items-center md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search pre-owned goods..."
              className="w-full rounded-lg border border-border-subtle bg-canvas py-2 pl-9 pr-3 text-sm outline-none focus:border-brand"
            />
          </div>
        </form>

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-neutral-bg" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-border-subtle p-1 pr-3 hover:border-brand"
              >
                <Image
                  src={user.profileImage || user.image || FALLBACK_IMG}
                  alt={user.name || "User"}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="max-w-28 truncate text-sm font-semibold text-text-primary">{user.name}</span>
              </button>

              {dropOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-xl border border-border-subtle bg-surface p-2 shadow-lg"
                  onMouseLeave={() => setDropOpen(false)}
                >
                  <Link href={dashHref} onClick={() => setDropOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-brand-soft hover:text-brand">
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  {user.role === "seller" && (
                    <Link href="/dashboard/seller/listings" onClick={() => setDropOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-brand-soft hover:text-brand">
                      <List className="h-4 w-4" /> My Listings
                    </Link>
                  )}
                  <Link
                    href={user.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders"}
                    onClick={() => setDropOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-brand-soft hover:text-brand"
                  >
                    <Package className="h-4 w-4" /> My Orders
                  </Link>
                  <Link
                    href={user.role === "admin" ? "/dashboard/admin" : `/dashboard/${user.role}/profile`}
                    onClick={() => setDropOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-brand-soft hover:text-brand"
                  >
                    <User className="h-4 w-4" /> Profile Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg border-t border-border-subtle px-3 py-2 text-sm text-danger-text hover:bg-danger-bg"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-semibold text-text-primary hover:border-brand hover:text-brand">
                Login
              </Link>
              <Link href="/register" className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-lg border border-border-subtle p-2 text-text-primary md:hidden"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-border-subtle bg-surface px-4 pb-4 pt-3 md:hidden">
          <form onSubmit={handleSearch} className="mb-3 flex gap-2">
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              className="flex-1 rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <button type="submit" className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
              Go
            </button>
          </form>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-brand-soft">
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link href={dashHref} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-brand">
                  Dashboard
                </Link>
                <button type="button" onClick={handleLogout} className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-danger-text">
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link href="/login" onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg border border-border-subtle py-2 text-center text-sm font-semibold">
                  Login
                </Link>
                <Link href="/register" onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg bg-brand py-2 text-center text-sm font-semibold text-white">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;