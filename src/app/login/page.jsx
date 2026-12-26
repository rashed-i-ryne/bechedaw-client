"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleAuthButton from "@/components/GoogleAuthButton";
import { authClient } from "@/lib/auth-client";
import { dashboardPathForRole } from "@/lib/format";

const OAUTH_ERRORS = {
  account_not_linked: "This email already has a password account. Please sign in with your email and password.",
  state_mismatch: "Your sign-in session expired or cookies were blocked. Please try again.",
  access_denied: "Google sign-in was cancelled.",
};

const LoginInner = () => {
  const router = useRouter();
  const sp = useSearchParams();
  const oauthError = sp.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await authClient.signIn.email({ email, password });
      if (error) return toast.error(error.message || "Invalid email or password.");
      toast.success("Welcome back!");
      router.push(dashboardPathForRole(data?.user?.role));
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-border-subtle bg-surface p-8 shadow-sm">
      <h1 className="text-2xl font-extrabold text-sidebar">Sign in to Bechedaw.com</h1>
      <p className="mt-1 text-sm text-text-muted">Access your orders, listings, or admin panel.</p>

      {oauthError && (
        <p className="mt-4 rounded-lg bg-danger-bg p-3 text-xs font-medium text-danger-text">
          {OAUTH_ERRORS[oauthError] || `Sign-in failed (${oauthError}). Please try again.`}
        </p>
      )}

      <form onSubmit={handleLogin} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-semibold">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Password</label>
          <div className="relative mt-1">
            <input
              type={showPwd ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border-subtle px-3 py-2 pr-14 text-sm outline-none focus:border-brand"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-brand"
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-border-subtle" />
        <span className="text-xs font-medium uppercase text-text-muted">or</span>
        <div className="h-px flex-1 bg-border-subtle" />
      </div>

      <GoogleAuthButton label="Sign in with Google" redirectPath="/auth/redirect" />

      <p className="mt-5 text-center text-sm text-text-muted">
        New here?{" "}
        <Link href="/register" className="font-semibold text-brand hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
};

const LoginPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-14">
      <Suspense fallback={<div className="w-full text-center text-sm text-text-muted">Loading...</div>}>
        <LoginInner />
      </Suspense>
    </main>
    <Footer />
  </div>
);

export default LoginPage;